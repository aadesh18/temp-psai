import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

interface CalculationRequest {
  vendor_tech_id: string;
  calculation_date?: string;
}

interface ScoreComponents {
  response_time_score: number;
  resolution_time_score: number;
  service_completion_time_score: number;
  on_time_arrival_score: number;
  attendance_rate_score: number;
  downtime_score: number;
  first_time_fix_rate_score: number;
  customer_satisfaction_score: number;
  net_promoter_score: number;
  clarity_of_communication_score: number;
  professionalism_in_communication_score: number;
  ease_of_scheduling_score: number;
  follow_up_and_feedback_loop_score: number;
  service_quality_rating_score: number;
  cost_transparency_score: number;
  customer_effort_score: number;
  feedback_collection_rate_score: number;
  issue_escalation_rate_score: number;
  positive_experience_rate_score: number;
  complaint_resolution_time_score: number;
  regular_status_updates_score: number;
  service_availability_score: number;
}

// =============================================================================
// CONFIGURATION
// =============================================================================

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Default score values for metrics not yet calculated
const DEFAULT_SCORES = {
  resolution_time_score: 7.5,
  service_completion_time_score: 8.0,
  on_time_arrival_score: 8.5,
  downtime_score: 9.0,
  first_time_fix_rate_score: 8.0,
  clarity_of_communication_score: 8.0,
  ease_of_scheduling_score: 8.5,
  follow_up_and_feedback_loop_score: 7.5,
  cost_transparency_score: 8.0,
  customer_effort_score: 8.5,
  feedback_collection_rate_score: 7.0,
  issue_escalation_rate_score: 8.0,
  complaint_resolution_time_score: 8.5,
  regular_status_updates_score: 7.5,
  service_availability_score: 9.0
};

const CALCULATION_SETTINGS = {
  attendanceMultiplier: 1.4,
  maxAttendanceScore: 10,
  jobVolumeMultiplier: 0.5,
  baseResponseScore: 5,
  trendThreshold: 0.2,
  totalMetrics: 22
};

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

const formatDateString = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

const calculateDateRange = (date: Date, days: number): string => {
  return new Date(date.getTime() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
};

const initializeScoreRecord = async (supabaseClient: any, vendor_tech_id: string, dateStr: string) => {
  const { error } = await supabaseClient
    .from('vendor_insite22_scores')
    .insert({
      vendor_tech_id,
      score_date: dateStr,
      overall_score: 0
    });

  if (error) {
    console.error('Error creating initial score record:', error);
    throw error;
  }
};

// =============================================================================
// SCORE CALCULATION FUNCTIONS
// =============================================================================

const calculateAttendanceScore = async (
  supabaseClient: any,
  vendor_tech_id: string,
  calcDate: Date
): Promise<number> => {
  const weekAgo = calculateDateRange(calcDate, 7);
  
  const { data: timeEntries, error } = await supabaseClient
    .from('vendor_time_entries')
    .select('*')
    .eq('vendor_tech_id', vendor_tech_id)
    .eq('entry_type', 'clock_in')
    .gte('shift_date', weekAgo);

  if (error) {
    console.error('Error fetching time entries:', error);
    return 5.0; // Default score on error
  }

  return Math.min(CALCULATION_SETTINGS.maxAttendanceScore, 
    (timeEntries?.length || 0) * CALCULATION_SETTINGS.attendanceMultiplier);
};

const calculateCustomerSatisfactionScores = async (
  supabaseClient: any,
  vendor_tech_id: string,
  calcDate: Date
): Promise<{
  customerSatisfactionScore: number;
  serviceQualityScore: number;
  professionalismScore: number;
  customerRatingsCount: number;
}> => {
  const thirtyDaysAgo = new Date(calcDate.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
  
  const { data: ratings, error } = await supabaseClient
    .from('customer_ratings')
    .select(`
      overall_rating,
      quality_rating,
      timeliness_rating,
      communication_rating,
      professionalism_rating,
      maintenance_teams!inner(user_id)
    `)
    .eq('maintenance_teams.user_id', vendor_tech_id)
    .gte('created_at', thirtyDaysAgo);

  if (error) {
    console.error('Error fetching customer ratings:', error);
    return {
      customerSatisfactionScore: 5.0,
      serviceQualityScore: 5.0,
      professionalismScore: 5.0,
      customerRatingsCount: 0
    };
  }

  if (!ratings || ratings.length === 0) {
    return {
      customerSatisfactionScore: 5.0,
      serviceQualityScore: 5.0,
      professionalismScore: 5.0,
      customerRatingsCount: 0
    };
  }

  const customerSatisfactionScore = ratings.reduce((sum, r) => sum + (r.overall_rating || 5), 0) / ratings.length;
  const serviceQualityScore = ratings.reduce((sum, r) => sum + (r.quality_rating || 5), 0) / ratings.length;
  const professionalismScore = ratings.reduce((sum, r) => sum + (r.professionalism_rating || 5), 0) / ratings.length;

  return {
    customerSatisfactionScore,
    serviceQualityScore,
    professionalismScore,
    customerRatingsCount: ratings.length
  };
};

const calculateJobMetrics = async (
  supabaseClient: any,
  vendor_tech_id: string,
  calcDate: Date
): Promise<{ jobsCompletedCount: number; responseTimeScore: number }> => {
  const thirtyDaysAgo = new Date(calcDate.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
  
  const { data: completedJobs, error } = await supabaseClient
    .from('maintenance_requests')
    .select('*')
    .eq('assigned_to', vendor_tech_id)
    .eq('status', 'completed')
    .gte('completed_date', thirtyDaysAgo);

  if (error) {
    console.error('Error fetching completed jobs:', error);
    return { jobsCompletedCount: 0, responseTimeScore: CALCULATION_SETTINGS.baseResponseScore };
  }

  const jobsCompletedCount = completedJobs?.length || 0;
  const responseTimeScore = Math.min(
    CALCULATION_SETTINGS.maxAttendanceScore, 
    jobsCompletedCount * CALCULATION_SETTINGS.jobVolumeMultiplier + CALCULATION_SETTINGS.baseResponseScore
  );

  return { jobsCompletedCount, responseTimeScore };
};

const calculateTrendDirection = async (
  supabaseClient: any,
  vendor_tech_id: string,
  dateStr: string,
  currentScore: number
): Promise<string> => {
  const { data: previousScore } = await supabaseClient
    .from('vendor_insite22_scores')
    .select('overall_score')
    .eq('vendor_tech_id', vendor_tech_id)
    .lt('score_date', dateStr)
    .order('score_date', { ascending: false })
    .limit(1)
    .single();

  if (!previousScore?.overall_score) {
    return 'stable';
  }

  const diff = currentScore - previousScore.overall_score;
  if (diff > CALCULATION_SETTINGS.trendThreshold) return 'improving';
  if (diff < -CALCULATION_SETTINGS.trendThreshold) return 'declining';
  return 'stable';
};

const buildScoreComponents = (
  responseTimeScore: number,
  attendanceScore: number,
  customerSatisfactionScore: number,
  serviceQualityScore: number,
  professionalismScore: number
): ScoreComponents => ({
  response_time_score: responseTimeScore,
  attendance_rate_score: attendanceScore,
  customer_satisfaction_score: customerSatisfactionScore,
  service_quality_rating_score: serviceQualityScore,
  professionalism_in_communication_score: professionalismScore,
  net_promoter_score: customerSatisfactionScore * 0.9,
  positive_experience_rate_score: customerSatisfactionScore * 0.95,
  ...DEFAULT_SCORES
});

const calculateOverallScore = (scores: ScoreComponents): number => {
  const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);
  return totalScore / CALCULATION_SETTINGS.totalMetrics;
};

// =============================================================================
// DATABASE OPERATIONS
// =============================================================================

const updateScoreRecord = async (
  supabaseClient: any,
  vendor_tech_id: string,
  dateStr: string,
  scores: ScoreComponents,
  overallScore: number,
  trendDirection: string,
  jobsCompletedCount: number,
  customerRatingsCount: number
) => {
  const { data: updatedScore, error } = await supabaseClient
    .from('vendor_insite22_scores')
    .update({
      ...scores,
      overall_score: overallScore,
      trend_direction: trendDirection,
      jobs_completed_count: jobsCompletedCount,
      customer_ratings_count: customerRatingsCount,
      updated_at: new Date().toISOString()
    })
    .eq('vendor_tech_id', vendor_tech_id)
    .eq('score_date', dateStr)
    .select()
    .single();

  if (error) {
    console.error('Error updating score:', error);
    throw error;
  }

  return updatedScore;
};

// =============================================================================
// MAIN HANDLER
// =============================================================================

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { vendor_tech_id, calculation_date }: CalculationRequest = await req.json()
    
    if (!vendor_tech_id) {
      return new Response(
        JSON.stringify({ error: 'vendor_tech_id is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const calcDate = calculation_date ? new Date(calculation_date) : new Date()
    const dateStr = formatDateString(calcDate)

    console.log(`Calculating InSITE22 score for technician ${vendor_tech_id} on ${dateStr}`)

    // Initialize or get existing score record
    const { data: existingScore, error: fetchError } = await supabaseClient
      .from('vendor_insite22_scores')
      .select('*')
      .eq('vendor_tech_id', vendor_tech_id)
      .eq('score_date', dateStr)
      .single()

    if (fetchError && fetchError.code !== 'PGRST116') {
      console.error('Error fetching existing score:', fetchError)
      throw fetchError
    }

    // If no existing score, create one
    if (!existingScore) {
      await initializeScoreRecord(supabaseClient, vendor_tech_id, dateStr)
    }

    // Calculate all score components
    const attendanceScore = await calculateAttendanceScore(supabaseClient, vendor_tech_id, calcDate)
    const customerScores = await calculateCustomerSatisfactionScores(supabaseClient, vendor_tech_id, calcDate)
    const jobMetrics = await calculateJobMetrics(supabaseClient, vendor_tech_id, calcDate)

    // Build complete score components
    const scores = buildScoreComponents(
      jobMetrics.responseTimeScore,
      attendanceScore,
      customerScores.customerSatisfactionScore,
      customerScores.serviceQualityScore,
      customerScores.professionalismScore
    )

    // Calculate overall score
    const overallScore = calculateOverallScore(scores)

    // Determine trend direction
    const trendDirection = await calculateTrendDirection(supabaseClient, vendor_tech_id, dateStr, overallScore)

    // Update the score record
    const updatedScore = await updateScoreRecord(
      supabaseClient,
      vendor_tech_id,
      dateStr,
      scores,
      overallScore,
      trendDirection,
      jobMetrics.jobsCompletedCount,
      customerScores.customerRatingsCount
    )

    console.log(`InSITE22 score calculated successfully: ${overallScore.toFixed(2)}`)

    return new Response(
      JSON.stringify({
        success: true,
        vendor_tech_id,
        calculation_date: dateStr,
        overall_score: overallScore,
        trend_direction: trendDirection,
        scores_breakdown: scores,
        jobs_completed_count: jobMetrics.jobsCompletedCount,
        customer_ratings_count: customerScores.customerRatingsCount,
        updated_score: updatedScore
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )

  } catch (error) {
    console.error('InSITE22 calculation error:', error)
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