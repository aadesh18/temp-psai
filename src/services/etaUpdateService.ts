import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Stakeholder {
  id: string;
  name: string;
  role: 'tenant' | 'property_manager' | 'dispatch' | 'next_customer' | 'vendor_coordinator';
  email?: string;
  phone?: string;
  preferredChannel: 'sms' | 'email' | 'push' | 'phone';
  impactLevel: 'high' | 'medium' | 'low';
}

interface ScheduleImpact {
  affectedJobs: number;
  totalDelayMinutes: number;
  suggestedActions: string[];
  canAutoReschedule: boolean;
}

interface MessageParams {
  jobTitle: string;
  propertyName: string;
  delayReason: string;
  newETA: string;
  delayMinutes: number;
  includeApology: boolean;
  offerCompensation: boolean;
  customerName: string;
}

interface ETAUpdateData {
  jobId: string;
  technicianId: string;
  delayReason: string;
  delayMinutes: number;
  newETA: string;
  message: string;
  stakeholders: any[];
  scheduleImpact: ScheduleImpact | null;
  metadata: any;
}

class ETAUpdateService {
  
  // Get stakeholders for a job
  async getStakeholders(jobId: string): Promise<Stakeholder[]> {
    try {
      const { data: job, error: jobError } = await supabase
        .from('maintenance_requests')
        .select(`
          *,
          properties (
            *,
            property_assignments (
              user_id,
              profiles (name, email, phone)
            )
          )
        `)
        .eq('id', jobId)
        .single();

      if (jobError) throw jobError;

      const stakeholders: Stakeholder[] = [];

      // Add tenant/customer
      if (job.requested_by) {
        const { data: requester } = await supabase
          .from('profiles')
          .select('name, email, phone')
          .eq('id', job.requested_by)
          .single();

        if (requester) {
          stakeholders.push({
            id: job.requested_by,
            name: requester.name || 'Tenant',
            role: 'tenant',
            email: requester.email,
            phone: requester.phone,
            preferredChannel: 'sms',
            impactLevel: 'high'
          });
        }
      }

      // Add property managers
      if (job.properties?.property_assignments) {
        for (const assignment of job.properties.property_assignments) {
          if (assignment.profiles && assignment.user_id !== job.requested_by) {
            stakeholders.push({
              id: assignment.user_id,
              name: assignment.profiles.name || 'Property Manager',
              role: 'property_manager',
              email: assignment.profiles.email,
              phone: assignment.profiles.phone,
              preferredChannel: 'email',
              impactLevel: 'medium'
            });
          }
        }
      }

      // Add dispatch (mock for now)
      stakeholders.push({
        id: 'dispatch',
        name: 'Dispatch Team',
        role: 'dispatch',
        email: 'dispatch@company.com',
        phone: '+1234567890',
        preferredChannel: 'push',
        impactLevel: 'low'
      });

      return stakeholders;
    } catch (error) {
      console.error('Error fetching stakeholders:', error);
      return [];
    }
  }

  // Analyze schedule impact
  async analyzeScheduleImpact(technicianId: string, delayMinutes: number): Promise<ScheduleImpact> {
    try {
      // Get upcoming jobs for the technician
      const { data: upcomingJobs, error } = await supabase
        .from('maintenance_requests')
        .select('*')
        .eq('assigned_to', technicianId)
        .eq('status', 'scheduled')
        .gte('scheduled_date', new Date().toISOString())
        .order('scheduled_date', { ascending: true })
        .limit(10);

      if (error) throw error;

      const affectedJobs = upcomingJobs?.length || 0;
      const totalDelayMinutes = delayMinutes * Math.min(affectedJobs, 3); // Cascade effect

      const suggestedActions = [];
      if (delayMinutes > 30) {
        suggestedActions.push('Consider rescheduling next appointment');
        suggestedActions.push('Offer priority scheduling to affected customers');
      }
      if (delayMinutes > 60) {
        suggestedActions.push('Request backup technician for urgent jobs');
        suggestedActions.push('Notify dispatch for resource reallocation');
      }
      if (affectedJobs > 2) {
        suggestedActions.push('Implement buffer time for remaining schedule');
      }

      return {
        affectedJobs,
        totalDelayMinutes,
        suggestedActions,
        canAutoReschedule: delayMinutes > 45 && affectedJobs > 0
      };
    } catch (error) {
      console.error('Error analyzing schedule impact:', error);
      return {
        affectedJobs: 0,
        totalDelayMinutes: 0,
        suggestedActions: [],
        canAutoReschedule: false
      };
    }
  }

  // Generate AI message
  async generateMessage(params: MessageParams): Promise<string> {
    try {
      const { data, error } = await supabase.functions.invoke('generate-eta-message', {
        body: params
      });

      if (error) throw error;
      return data.message;
    } catch (error) {
      console.error('Error generating message:', error);
      
      // Fallback message generation
      let message = `Hi ${params.customerName}! `;
      
      if (params.includeApology) {
        message += `We sincerely apologize for the inconvenience. `;
      }
      
      message += `We're running approximately ${params.delayMinutes} minutes behind schedule due to ${params.delayReason.toLowerCase()}. `;
      message += `Your new estimated arrival time is ${params.newETA}. `;
      
      if (params.offerCompensation) {
        message += `As an apology for this delay, we'll provide a service credit on your next visit. `;
      }
      
      message += `Thank you for your patience and understanding!`;
      
      return message;
    }
  }

  // Send ETA update to all stakeholders
  async sendETAUpdate(updateData: ETAUpdateData): Promise<void> {
    try {
      // Store the ETA update in database
      const { error: updateError } = await (supabase as any)
        .from('eta_updates')
        .insert({
          maintenance_request_id: updateData.jobId,
          technician_id: updateData.technicianId,
          delay_reason: updateData.delayReason,
          delay_minutes: updateData.delayMinutes,
          new_eta: updateData.newETA,
          message: updateData.message,
          stakeholders_notified: updateData.stakeholders.length,
          schedule_impact: updateData.scheduleImpact as any,
          metadata: updateData.metadata as any
        });

      if (updateError) throw updateError;

      // Update the maintenance request with new ETA
      const { error: jobUpdateError } = await supabase
        .from('maintenance_requests')
        .update({
          estimated_arrival_time: new Date(`${new Date().toDateString()} ${updateData.newETA}`).toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', updateData.jobId);

      if (jobUpdateError) throw jobUpdateError;

      // Send notifications to stakeholders
      for (const stakeholder of updateData.stakeholders) {
        for (const channel of stakeholder.notifyVia) {
          try {
            await this.sendNotification({
              recipientId: stakeholder.id,
              channel,
              message: updateData.message,
              subject: `ETA Update - ${updateData.delayReason}`,
              phone: stakeholder.phone,
              email: stakeholder.email,
              urgency: stakeholder.impactLevel
            });
          } catch (notificationError) {
            console.error(`Failed to send ${channel} notification to ${stakeholder.name}:`, notificationError);
          }
        }
      }

      toast.success('ETA update sent successfully to all stakeholders');
    } catch (error) {
      console.error('Error sending ETA update:', error);
      throw error;
    }
  }

  // Send individual notification
  private async sendNotification(notificationData: {
    recipientId: string;
    channel: string;
    message: string;
    subject: string;
    phone?: string;
    email?: string;
    urgency: string;
  }): Promise<void> {
    try {
      const { error } = await supabase.functions.invoke('send-eta-notification', {
        body: notificationData
      });

      if (error) throw error;
    } catch (error) {
      console.error('Error sending notification:', error);
      throw error;
    }
  }

  // Get ETA update history for a job
  async getETAUpdateHistory(jobId: string) {
    try {
      const { data, error } = await (supabase as any)
        .from('eta_updates')
        .select(`
          *,
          profiles:technician_id (name)
        `)
        .eq('maintenance_request_id', jobId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching ETA update history:', error);
      return [];
    }
  }
}

export const etaUpdateService = new ETAUpdateService();