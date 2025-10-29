import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Get current time
    const now = new Date()
    const currentTime = now.toTimeString().slice(0, 5) // HH:MM format

    console.log('Running AI monitoring checks at:', now.toISOString())

    // Get all active vendor technicians (clocked in)
    const { data: activeEntries, error: entriesError } = await supabaseClient
      .from('vendor_time_entries')
      .select(`
        vendor_tech_id,
        entry_type,
        timestamp,
        shift_date,
        profiles!inner(name, email)
      `)
      .eq('shift_date', now.toISOString().split('T')[0])
      .order('timestamp', { ascending: false })

    if (entriesError) {
      console.error('Error fetching time entries:', entriesError)
      throw entriesError
    }

    // Get company configuration
    const { data: companyConfig } = await supabaseClient
      .from('vendor_company_config')
      .select('*')
      .limit(1)
      .single()

    const config = companyConfig || {
      break_reminder_interval_minutes: 240, // 4 hours
      lunch_reminder_interval_minutes: 360, // 6 hours
      auto_clock_out_time: '18:00:00',
      overtime_warning_hours: 35,
      standard_work_hours_per_week: 40
    }

    // Group entries by technician
    const technicianMap = new Map()
    activeEntries?.forEach(entry => {
      const techId = entry.vendor_tech_id
      if (!technicianMap.has(techId)) {
        technicianMap.set(techId, {
          entries: [],
          profile: entry.profiles
        })
      }
      technicianMap.get(techId).entries.push(entry)
    })

    const alertsToCreate = []

    // Process each technician
    for (const [techId, data] of technicianMap) {
      const entries = data.entries
      const profile = data.profile

      // Check if currently clocked in
      const clockInEntries = entries.filter(e => e.entry_type === 'clock_in')
      const clockOutEntries = entries.filter(e => e.entry_type === 'clock_out')
      const isCurrentlyClocked = clockInEntries.length > clockOutEntries.length

      if (!isCurrentlyClocked) continue

      const lastClockIn = clockInEntries[0] // Most recent
      const clockInTime = new Date(lastClockIn.timestamp)
      const hoursWorked = (now.getTime() - clockInTime.getTime()) / (1000 * 60 * 60)

      // Check for break reminders
      const breakEntries = entries.filter(e => e.entry_type === 'break_start' || e.entry_type === 'break_end')
      const lunchEntries = entries.filter(e => e.entry_type === 'lunch_start' || e.entry_type === 'lunch_end')

      // Break reminder logic
      if (hoursWorked >= config.break_reminder_interval_minutes / 60) {
        const lastBreak = breakEntries.find(e => e.entry_type === 'break_start')
        if (!lastBreak || (now.getTime() - new Date(lastBreak.timestamp).getTime()) / (1000 * 60 * 60) >= 4) {
          alertsToCreate.push({
            vendor_tech_id: techId,
            alert_type: 'break_reminder',
            alert_message: `Hi ${profile.name}! You've been working for ${hoursWorked.toFixed(1)} hours. Time for a break! 🧘‍♂️`,
            severity: 'medium',
            metadata: { hours_worked: hoursWorked }
          })
        }
      }

      // Lunch reminder logic
      if (hoursWorked >= config.lunch_reminder_interval_minutes / 60) {
        const lastLunch = lunchEntries.find(e => e.entry_type === 'lunch_start')
        if (!lastLunch || (now.getTime() - new Date(lastLunch.timestamp).getTime()) / (1000 * 60 * 60) >= 6) {
          alertsToCreate.push({
            vendor_tech_id: techId,
            alert_type: 'lunch_reminder',
            alert_message: `${profile.name}, you've been working for ${hoursWorked.toFixed(1)} hours without lunch. Take care of yourself! 🍽️`,
            severity: 'high',
            metadata: { hours_worked: hoursWorked }
          })
        }
      }

      // Clock out reminder
      if (currentTime >= config.auto_clock_out_time) {
        alertsToCreate.push({
          vendor_tech_id: techId,
          alert_type: 'clock_out_reminder',
          alert_message: `End of shift reminder! Don't forget to clock out, ${profile.name}. Great work today! 👏`,
          severity: 'medium',
          metadata: { shift_end_time: config.auto_clock_out_time }
        })
      }

      // Get weekly overtime data
      const { data: overtimeData } = await supabaseClient
        .from('overtime_tracking')
        .select('*')
        .eq('vendor_tech_id', techId)
        .gte('week_start_date', new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
        .single()

      if (overtimeData && overtimeData.total_hours >= config.overtime_warning_hours) {
        const remainingHours = config.standard_work_hours_per_week - overtimeData.total_hours
        
        if (remainingHours <= 5 && remainingHours > 0) {
          alertsToCreate.push({
            vendor_tech_id: techId,
            alert_type: 'overtime_warning',
            alert_message: `Hey ${profile.name}! You have ${remainingHours.toFixed(1)} hours left before overtime this week. Plan accordingly! ⏰`,
            severity: 'high',
            metadata: { 
              weekly_hours: overtimeData.total_hours,
              remaining_hours: remainingHours
            }
          })
        } else if (remainingHours <= 0) {
          alertsToCreate.push({
            vendor_tech_id: techId,
            alert_type: 'overtime_warning',
            alert_message: `${profile.name}, you're now in overtime! You've worked ${overtimeData.total_hours.toFixed(1)} hours this week. 💰`,
            severity: 'critical',
            metadata: { 
              weekly_hours: overtimeData.total_hours,
              overtime_hours: Math.abs(remainingHours)
            }
          })
        }
      }
    }

    // Create alerts (but check for duplicates first)
    let createdAlerts = 0
    for (const alert of alertsToCreate) {
      // Check if similar alert was created in the last hour
      const { data: existingAlert } = await supabaseClient
        .from('time_tracking_ai_alerts')
        .select('id')
        .eq('vendor_tech_id', alert.vendor_tech_id)
        .eq('alert_type', alert.alert_type)
        .eq('is_acknowledged', false)
        .gte('created_at', new Date(now.getTime() - 60 * 60 * 1000).toISOString()) // Last hour
        .limit(1)

      if (!existingAlert || existingAlert.length === 0) {
        const { error: createError } = await supabaseClient
          .from('time_tracking_ai_alerts')
          .insert(alert)

        if (createError) {
          console.error('Error creating alert:', createError)
        } else {
          createdAlerts++
        }
      }
    }

    console.log(`AI monitoring complete. Created ${createdAlerts} new alerts.`)

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `AI monitoring complete. Created ${createdAlerts} new alerts.`,
        alerts_created: createdAlerts,
        technicians_checked: technicianMap.size
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    console.error('AI monitoring error:', error)
    return new Response(
      JSON.stringify({ 
        error: error.message,
        success: false 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})