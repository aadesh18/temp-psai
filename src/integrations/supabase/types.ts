export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      ai_agent_interactions: {
        Row: {
          agent_type: string
          communication_id: string | null
          confidence_score: number | null
          created_at: string | null
          id: string
          input_data: Json | null
          interaction_type: string
          output_data: Json | null
          processing_time_ms: number | null
        }
        Insert: {
          agent_type: string
          communication_id?: string | null
          confidence_score?: number | null
          created_at?: string | null
          id?: string
          input_data?: Json | null
          interaction_type: string
          output_data?: Json | null
          processing_time_ms?: number | null
        }
        Update: {
          agent_type?: string
          communication_id?: string | null
          confidence_score?: number | null
          created_at?: string | null
          id?: string
          input_data?: Json | null
          interaction_type?: string
          output_data?: Json | null
          processing_time_ms?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_agent_interactions_communication_id_fkey"
            columns: ["communication_id"]
            isOneToOne: false
            referencedRelation: "communications"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_decision_logs: {
        Row: {
          confidence_score: number
          created_at: string | null
          decision_context: string
          decision_output: Json
          decision_reasoning: Json | null
          feedback_score: number | null
          human_override: boolean | null
          id: string
          input_data: Json
          model_id: string | null
          outcome_verification: string | null
          override_reason: string | null
          processing_time_ms: number | null
          related_entity_id: string | null
          related_entity_type: string | null
        }
        Insert: {
          confidence_score: number
          created_at?: string | null
          decision_context: string
          decision_output?: Json
          decision_reasoning?: Json | null
          feedback_score?: number | null
          human_override?: boolean | null
          id?: string
          input_data?: Json
          model_id?: string | null
          outcome_verification?: string | null
          override_reason?: string | null
          processing_time_ms?: number | null
          related_entity_id?: string | null
          related_entity_type?: string | null
        }
        Update: {
          confidence_score?: number
          created_at?: string | null
          decision_context?: string
          decision_output?: Json
          decision_reasoning?: Json | null
          feedback_score?: number | null
          human_override?: boolean | null
          id?: string
          input_data?: Json
          model_id?: string | null
          outcome_verification?: string | null
          override_reason?: string | null
          processing_time_ms?: number | null
          related_entity_id?: string | null
          related_entity_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_decision_logs_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "ai_decision_models"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_decision_models: {
        Row: {
          accuracy_threshold: number | null
          confidence_threshold: number | null
          created_at: string | null
          created_by: string | null
          deployment_status: string | null
          id: string
          is_active: boolean | null
          last_training_date: string | null
          model_configuration: Json | null
          model_name: string
          model_type: string
          model_version: string
          next_retraining_date: string | null
          performance_metrics: Json | null
          training_data_sources: Json | null
          updated_at: string | null
        }
        Insert: {
          accuracy_threshold?: number | null
          confidence_threshold?: number | null
          created_at?: string | null
          created_by?: string | null
          deployment_status?: string | null
          id?: string
          is_active?: boolean | null
          last_training_date?: string | null
          model_configuration?: Json | null
          model_name: string
          model_type: string
          model_version?: string
          next_retraining_date?: string | null
          performance_metrics?: Json | null
          training_data_sources?: Json | null
          updated_at?: string | null
        }
        Update: {
          accuracy_threshold?: number | null
          confidence_threshold?: number | null
          created_at?: string | null
          created_by?: string | null
          deployment_status?: string | null
          id?: string
          is_active?: boolean | null
          last_training_date?: string | null
          model_configuration?: Json | null
          model_name?: string
          model_type?: string
          model_version?: string
          next_retraining_date?: string | null
          performance_metrics?: Json | null
          training_data_sources?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_decision_models_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_dispatch_logs: {
        Row: {
          alternative_assignments: Json | null
          assigned_team_member_id: string | null
          confidence_score: number | null
          created_at: string | null
          decision_factors: Json | null
          dispatch_algorithm_version: string | null
          feedback_incorporated: boolean | null
          id: string
          maintenance_request_id: string | null
          outcome_score: number | null
        }
        Insert: {
          alternative_assignments?: Json | null
          assigned_team_member_id?: string | null
          confidence_score?: number | null
          created_at?: string | null
          decision_factors?: Json | null
          dispatch_algorithm_version?: string | null
          feedback_incorporated?: boolean | null
          id?: string
          maintenance_request_id?: string | null
          outcome_score?: number | null
        }
        Update: {
          alternative_assignments?: Json | null
          assigned_team_member_id?: string | null
          confidence_score?: number | null
          created_at?: string | null
          decision_factors?: Json | null
          dispatch_algorithm_version?: string | null
          feedback_incorporated?: boolean | null
          id?: string
          maintenance_request_id?: string | null
          outcome_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_dispatch_logs_assigned_team_member_id_fkey"
            columns: ["assigned_team_member_id"]
            isOneToOne: false
            referencedRelation: "maintenance_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_dispatch_logs_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_model_performance: {
        Row: {
          accuracy_score: number | null
          created_at: string | null
          evaluation_date: string | null
          f1_score: number | null
          id: string
          model_name: string
          model_parameters: Json | null
          model_version: string
          performance_metrics: Json | null
          precision_score: number | null
          prediction_type: string
          recall_score: number | null
          training_data_size: number | null
        }
        Insert: {
          accuracy_score?: number | null
          created_at?: string | null
          evaluation_date?: string | null
          f1_score?: number | null
          id?: string
          model_name: string
          model_parameters?: Json | null
          model_version: string
          performance_metrics?: Json | null
          precision_score?: number | null
          prediction_type: string
          recall_score?: number | null
          training_data_size?: number | null
        }
        Update: {
          accuracy_score?: number | null
          created_at?: string | null
          evaluation_date?: string | null
          f1_score?: number | null
          id?: string
          model_name?: string
          model_parameters?: Json | null
          model_version?: string
          performance_metrics?: Json | null
          precision_score?: number | null
          prediction_type?: string
          recall_score?: number | null
          training_data_size?: number | null
        }
        Relationships: []
      }
      ai_performance_monitoring: {
        Row: {
          accuracy_rate: number | null
          alert_triggered: boolean | null
          average_confidence: number | null
          corrective_actions: Json | null
          created_at: string | null
          decisions_count: number | null
          drift_detected: boolean | null
          drift_severity: string | null
          f1_score: number | null
          false_negative_rate: number | null
          false_positive_rate: number | null
          id: string
          model_id: string | null
          monitoring_period_end: string
          monitoring_period_start: string
          performance_trend: string | null
          precision_rate: number | null
          recall_rate: number | null
          retraining_recommended: boolean | null
        }
        Insert: {
          accuracy_rate?: number | null
          alert_triggered?: boolean | null
          average_confidence?: number | null
          corrective_actions?: Json | null
          created_at?: string | null
          decisions_count?: number | null
          drift_detected?: boolean | null
          drift_severity?: string | null
          f1_score?: number | null
          false_negative_rate?: number | null
          false_positive_rate?: number | null
          id?: string
          model_id?: string | null
          monitoring_period_end: string
          monitoring_period_start: string
          performance_trend?: string | null
          precision_rate?: number | null
          recall_rate?: number | null
          retraining_recommended?: boolean | null
        }
        Update: {
          accuracy_rate?: number | null
          alert_triggered?: boolean | null
          average_confidence?: number | null
          corrective_actions?: Json | null
          created_at?: string | null
          decisions_count?: number | null
          drift_detected?: boolean | null
          drift_severity?: string | null
          f1_score?: number | null
          false_negative_rate?: number | null
          false_positive_rate?: number | null
          id?: string
          model_id?: string | null
          monitoring_period_end?: string
          monitoring_period_start?: string
          performance_trend?: string | null
          precision_rate?: number | null
          recall_rate?: number | null
          retraining_recommended?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_performance_monitoring_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "ai_decision_models"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_photo_analysis: {
        Row: {
          analysis_timestamp: string | null
          analysis_type: string
          confidence_score: number
          detected_objects: Json | null
          id: string
          model_version: string | null
          photo_id: string | null
          quality_indicators: Json | null
          recommendations: string[] | null
          safety_issues: Json | null
        }
        Insert: {
          analysis_timestamp?: string | null
          analysis_type: string
          confidence_score: number
          detected_objects?: Json | null
          id?: string
          model_version?: string | null
          photo_id?: string | null
          quality_indicators?: Json | null
          recommendations?: string[] | null
          safety_issues?: Json | null
        }
        Update: {
          analysis_timestamp?: string | null
          analysis_type?: string
          confidence_score?: number
          detected_objects?: Json | null
          id?: string
          model_version?: string | null
          photo_id?: string | null
          quality_indicators?: Json | null
          recommendations?: string[] | null
          safety_issues?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_photo_analysis_photo_id_fkey"
            columns: ["photo_id"]
            isOneToOne: false
            referencedRelation: "job_photos"
            referencedColumns: ["id"]
          },
        ]
      }
      alert_recipients: {
        Row: {
          acknowledged_at: string | null
          alert_id: string | null
          created_at: string | null
          id: string
          recipient_id: string | null
        }
        Insert: {
          acknowledged_at?: string | null
          alert_id?: string | null
          created_at?: string | null
          id?: string
          recipient_id?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          alert_id?: string | null
          created_at?: string | null
          id?: string
          recipient_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "alert_recipients_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_recipients_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      alerts: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          message: string
          property_id: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: Database["public"]["Enums"]["alert_severity"]
          type: Database["public"]["Enums"]["alert_type"]
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          message: string
          property_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: Database["public"]["Enums"]["alert_severity"]
          type: Database["public"]["Enums"]["alert_type"]
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          message?: string
          property_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: Database["public"]["Enums"]["alert_severity"]
          type?: Database["public"]["Enums"]["alert_type"]
        }
        Relationships: [
          {
            foreignKeyName: "alerts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      amenity_bookings: {
        Row: {
          amenity_name: string
          amenity_type: string
          booking_date: string
          created_at: string | null
          end_time: string
          guest_count: number | null
          id: string
          property_id: string | null
          special_requests: string | null
          start_time: string
          status: string | null
          tenant_profile_id: string | null
          updated_at: string | null
        }
        Insert: {
          amenity_name: string
          amenity_type: string
          booking_date: string
          created_at?: string | null
          end_time: string
          guest_count?: number | null
          id?: string
          property_id?: string | null
          special_requests?: string | null
          start_time: string
          status?: string | null
          tenant_profile_id?: string | null
          updated_at?: string | null
        }
        Update: {
          amenity_name?: string
          amenity_type?: string
          booking_date?: string
          created_at?: string | null
          end_time?: string
          guest_count?: number | null
          id?: string
          property_id?: string | null
          special_requests?: string | null
          start_time?: string
          status?: string | null
          tenant_profile_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "amenity_bookings_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "amenity_bookings_tenant_profile_id_fkey"
            columns: ["tenant_profile_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      analytics_insights: {
        Row: {
          confidence_level: number | null
          created_at: string | null
          description: string
          expires_at: string | null
          id: string
          insight_type: string
          metadata: Json | null
          potential_savings: number | null
          priority_score: number | null
          property_id: string | null
          recommendations: string[] | null
          related_entity_id: string | null
          related_entity_type: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          severity: string | null
          status: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          confidence_level?: number | null
          created_at?: string | null
          description: string
          expires_at?: string | null
          id?: string
          insight_type: string
          metadata?: Json | null
          potential_savings?: number | null
          priority_score?: number | null
          property_id?: string | null
          recommendations?: string[] | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity?: string | null
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          confidence_level?: number | null
          created_at?: string | null
          description?: string
          expires_at?: string | null
          id?: string
          insight_type?: string
          metadata?: Json | null
          potential_savings?: number | null
          priority_score?: number | null
          property_id?: string | null
          recommendations?: string[] | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_insights_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_insights_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ar_guidance_sessions: {
        Row: {
          ar_markers: Json | null
          completion_percentage: number | null
          created_at: string | null
          device_performance_metrics: Json | null
          ended_at: string | null
          equipment_type: string
          expert_assistance_requested: boolean | null
          expert_id: string | null
          guidance_steps: Json | null
          id: string
          interaction_logs: Json | null
          maintenance_request_id: string | null
          remote_assistance_duration_minutes: number | null
          session_recordings: Json | null
          spatial_tracking_quality: string | null
          started_at: string | null
          success_rating: number | null
          user_id: string
        }
        Insert: {
          ar_markers?: Json | null
          completion_percentage?: number | null
          created_at?: string | null
          device_performance_metrics?: Json | null
          ended_at?: string | null
          equipment_type: string
          expert_assistance_requested?: boolean | null
          expert_id?: string | null
          guidance_steps?: Json | null
          id?: string
          interaction_logs?: Json | null
          maintenance_request_id?: string | null
          remote_assistance_duration_minutes?: number | null
          session_recordings?: Json | null
          spatial_tracking_quality?: string | null
          started_at?: string | null
          success_rating?: number | null
          user_id: string
        }
        Update: {
          ar_markers?: Json | null
          completion_percentage?: number | null
          created_at?: string | null
          device_performance_metrics?: Json | null
          ended_at?: string | null
          equipment_type?: string
          expert_assistance_requested?: boolean | null
          expert_id?: string | null
          guidance_steps?: Json | null
          id?: string
          interaction_logs?: Json | null
          maintenance_request_id?: string | null
          remote_assistance_duration_minutes?: number | null
          session_recordings?: Json | null
          spatial_tracking_quality?: string | null
          started_at?: string | null
          success_rating?: number | null
          user_id?: string
        }
        Relationships: []
      }
      ar_troubleshooting_sessions: {
        Row: {
          annotations: Json | null
          ar_markers: Json | null
          created_at: string | null
          duration_minutes: number | null
          ended_at: string | null
          equipment_type: string | null
          expert_id: string | null
          id: string
          instruction_steps: Json | null
          maintenance_request_id: string | null
          problem_description: string | null
          session_recording_url: string | null
          session_type: string | null
          started_at: string | null
          status: string | null
          success_rating: number | null
          technician_id: string | null
        }
        Insert: {
          annotations?: Json | null
          ar_markers?: Json | null
          created_at?: string | null
          duration_minutes?: number | null
          ended_at?: string | null
          equipment_type?: string | null
          expert_id?: string | null
          id?: string
          instruction_steps?: Json | null
          maintenance_request_id?: string | null
          problem_description?: string | null
          session_recording_url?: string | null
          session_type?: string | null
          started_at?: string | null
          status?: string | null
          success_rating?: number | null
          technician_id?: string | null
        }
        Update: {
          annotations?: Json | null
          ar_markers?: Json | null
          created_at?: string | null
          duration_minutes?: number | null
          ended_at?: string | null
          equipment_type?: string | null
          expert_id?: string | null
          id?: string
          instruction_steps?: Json | null
          maintenance_request_id?: string | null
          problem_description?: string | null
          session_recording_url?: string | null
          session_type?: string | null
          started_at?: string | null
          status?: string | null
          success_rating?: number | null
          technician_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ar_troubleshooting_sessions_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      biometric_verifications: {
        Row: {
          captured_photo_url: string | null
          created_at: string
          id: string
          match_confidence: number | null
          reference_photo_url: string | null
          session_id: string | null
          verification_metadata: Json | null
          verification_method: string
          verification_result: boolean
          verified_by: string | null
        }
        Insert: {
          captured_photo_url?: string | null
          created_at?: string
          id?: string
          match_confidence?: number | null
          reference_photo_url?: string | null
          session_id?: string | null
          verification_metadata?: Json | null
          verification_method: string
          verification_result: boolean
          verified_by?: string | null
        }
        Update: {
          captured_photo_url?: string | null
          created_at?: string
          id?: string
          match_confidence?: number | null
          reference_photo_url?: string | null
          session_id?: string | null
          verification_metadata?: Json | null
          verification_method?: string
          verification_result?: boolean
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "biometric_verifications_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "virtual_name_tag_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      break_compliance_tracking: {
        Row: {
          compliance_score: number | null
          created_at: string | null
          id: string
          required_breaks: number | null
          required_lunch: boolean | null
          shift_date: string
          shift_end_time: string | null
          shift_start_time: string | null
          taken_breaks: number | null
          taken_lunch: boolean | null
          updated_at: string | null
          vendor_tech_id: string
          violations: Json | null
        }
        Insert: {
          compliance_score?: number | null
          created_at?: string | null
          id?: string
          required_breaks?: number | null
          required_lunch?: boolean | null
          shift_date: string
          shift_end_time?: string | null
          shift_start_time?: string | null
          taken_breaks?: number | null
          taken_lunch?: boolean | null
          updated_at?: string | null
          vendor_tech_id: string
          violations?: Json | null
        }
        Update: {
          compliance_score?: number | null
          created_at?: string | null
          id?: string
          required_breaks?: number | null
          required_lunch?: boolean | null
          shift_date?: string
          shift_end_time?: string | null
          shift_start_time?: string | null
          taken_breaks?: number | null
          taken_lunch?: boolean | null
          updated_at?: string | null
          vendor_tech_id?: string
          violations?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "break_compliance_tracking_vendor_tech_id_fkey"
            columns: ["vendor_tech_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      building_announcements: {
        Row: {
          announcement_type: string | null
          attachments: Json | null
          building_id: string | null
          content: string
          created_at: string
          expires_at: string | null
          id: string
          posted_by: string
          priority: string | null
          property_id: string
          read_receipts: Json | null
          scheduled_for: string | null
          target_audience: string | null
          target_units: Json | null
          title: string
          updated_at: string
        }
        Insert: {
          announcement_type?: string | null
          attachments?: Json | null
          building_id?: string | null
          content: string
          created_at?: string
          expires_at?: string | null
          id?: string
          posted_by: string
          priority?: string | null
          property_id: string
          read_receipts?: Json | null
          scheduled_for?: string | null
          target_audience?: string | null
          target_units?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          announcement_type?: string | null
          attachments?: Json | null
          building_id?: string | null
          content?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          posted_by?: string
          priority?: string | null
          property_id?: string
          read_receipts?: Json | null
          scheduled_for?: string | null
          target_audience?: string | null
          target_units?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "building_announcements_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "building_announcements_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      buildings: {
        Row: {
          address: string
          amenities: Json | null
          building_rules: Json | null
          created_at: string
          emergency_contacts: Json | null
          id: string
          name: string
          property_manager_id: string | null
          total_units: number | null
          updated_at: string
        }
        Insert: {
          address: string
          amenities?: Json | null
          building_rules?: Json | null
          created_at?: string
          emergency_contacts?: Json | null
          id?: string
          name: string
          property_manager_id?: string | null
          total_units?: number | null
          updated_at?: string
        }
        Update: {
          address?: string
          amenities?: Json | null
          building_rules?: Json | null
          created_at?: string
          emergency_contacts?: Json | null
          id?: string
          name?: string
          property_manager_id?: string | null
          total_units?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      claim_notes: {
        Row: {
          claim_id: string | null
          content: string
          created_at: string | null
          id: string
          is_private: boolean | null
          user_id: string | null
        }
        Insert: {
          claim_id?: string | null
          content: string
          created_at?: string | null
          id?: string
          is_private?: boolean | null
          user_id?: string | null
        }
        Update: {
          claim_id?: string | null
          content?: string
          created_at?: string | null
          id?: string
          is_private?: boolean | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "claim_notes_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "insurance_claims"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "claim_notes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      climate_risk_assessments: {
        Row: {
          assessment_date: string
          avg_precipitation: number | null
          avg_temperature: number | null
          created_at: string
          drought_risk: string | null
          extreme_events_count: number | null
          flood_risk: string | null
          id: string
          latitude: number
          longitude: number
          precipitation_change_projection: number | null
          property_id: string
          sea_level_rise_projection: number | null
          temperature_increase_projection: number | null
          updated_at: string
          wildfire_risk: string | null
        }
        Insert: {
          assessment_date?: string
          avg_precipitation?: number | null
          avg_temperature?: number | null
          created_at?: string
          drought_risk?: string | null
          extreme_events_count?: number | null
          flood_risk?: string | null
          id?: string
          latitude: number
          longitude: number
          precipitation_change_projection?: number | null
          property_id: string
          sea_level_rise_projection?: number | null
          temperature_increase_projection?: number | null
          updated_at?: string
          wildfire_risk?: string | null
        }
        Update: {
          assessment_date?: string
          avg_precipitation?: number | null
          avg_temperature?: number | null
          created_at?: string
          drought_risk?: string | null
          extreme_events_count?: number | null
          flood_risk?: string | null
          id?: string
          latitude?: number
          longitude?: number
          precipitation_change_projection?: number | null
          property_id?: string
          sea_level_rise_projection?: number | null
          temperature_increase_projection?: number | null
          updated_at?: string
          wildfire_risk?: string | null
        }
        Relationships: []
      }
      communication_channels: {
        Row: {
          channel_metadata: Json | null
          channel_type: string
          communication_id: string | null
          created_at: string | null
          delivery_status: string | null
          delivery_timestamp: string | null
          id: string
          twilio_conversation_sid: string | null
          twilio_message_sid: string | null
        }
        Insert: {
          channel_metadata?: Json | null
          channel_type: string
          communication_id?: string | null
          created_at?: string | null
          delivery_status?: string | null
          delivery_timestamp?: string | null
          id?: string
          twilio_conversation_sid?: string | null
          twilio_message_sid?: string | null
        }
        Update: {
          channel_metadata?: Json | null
          channel_type?: string
          communication_id?: string | null
          created_at?: string | null
          delivery_status?: string | null
          delivery_timestamp?: string | null
          id?: string
          twilio_conversation_sid?: string | null
          twilio_message_sid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_channels_communication_id_fkey"
            columns: ["communication_id"]
            isOneToOne: false
            referencedRelation: "communications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_channels_twilio_conversation_sid_fkey"
            columns: ["twilio_conversation_sid"]
            isOneToOne: false
            referencedRelation: "twilio_conversations"
            referencedColumns: ["twilio_conversation_sid"]
          },
        ]
      }
      communication_preferences: {
        Row: {
          ai_assistance_enabled: boolean | null
          auto_translate: boolean | null
          created_at: string | null
          emergency_contact_method: string | null
          id: string
          preferred_channels: string[] | null
          preferred_language: string | null
          preferred_time_end: string | null
          preferred_time_start: string | null
          timezone: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          ai_assistance_enabled?: boolean | null
          auto_translate?: boolean | null
          created_at?: string | null
          emergency_contact_method?: string | null
          id?: string
          preferred_channels?: string[] | null
          preferred_language?: string | null
          preferred_time_end?: string | null
          preferred_time_start?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          ai_assistance_enabled?: boolean | null
          auto_translate?: boolean | null
          created_at?: string | null
          emergency_contact_method?: string | null
          id?: string
          preferred_channels?: string[] | null
          preferred_language?: string | null
          preferred_time_end?: string | null
          preferred_time_start?: string | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_recipients: {
        Row: {
          communication_id: string | null
          created_at: string | null
          id: string
          read_at: string | null
          recipient_id: string | null
        }
        Insert: {
          communication_id?: string | null
          created_at?: string | null
          id?: string
          read_at?: string | null
          recipient_id?: string | null
        }
        Update: {
          communication_id?: string | null
          created_at?: string | null
          id?: string
          read_at?: string | null
          recipient_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_recipients_communication_id_fkey"
            columns: ["communication_id"]
            isOneToOne: false
            referencedRelation: "communications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_recipients_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_responses: {
        Row: {
          communication_id: string | null
          content: string
          created_at: string | null
          id: string
          user_id: string | null
        }
        Insert: {
          communication_id?: string | null
          content: string
          created_at?: string | null
          id?: string
          user_id?: string | null
        }
        Update: {
          communication_id?: string | null
          content?: string
          created_at?: string | null
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_responses_communication_id_fkey"
            columns: ["communication_id"]
            isOneToOne: false
            referencedRelation: "communications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_responses_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_routing_rules: {
        Row: {
          auto_include_participants: boolean | null
          context_type: string | null
          created_at: string | null
          from_role: Database["public"]["Enums"]["user_role"] | null
          id: string
          is_active: boolean | null
          notification_settings: Json | null
          rule_type: string
          to_role: Database["public"]["Enums"]["user_role"] | null
        }
        Insert: {
          auto_include_participants?: boolean | null
          context_type?: string | null
          created_at?: string | null
          from_role?: Database["public"]["Enums"]["user_role"] | null
          id?: string
          is_active?: boolean | null
          notification_settings?: Json | null
          rule_type: string
          to_role?: Database["public"]["Enums"]["user_role"] | null
        }
        Update: {
          auto_include_participants?: boolean | null
          context_type?: string | null
          created_at?: string | null
          from_role?: Database["public"]["Enums"]["user_role"] | null
          id?: string
          is_active?: boolean | null
          notification_settings?: Json | null
          rule_type?: string
          to_role?: Database["public"]["Enums"]["user_role"] | null
        }
        Relationships: []
      }
      communication_tasks: {
        Row: {
          ai_confidence_score: number | null
          ai_generated: boolean | null
          assigned_to: string | null
          communication_id: string | null
          completed_at: string | null
          completion_notes: string | null
          created_at: string | null
          description: string | null
          due_date: string | null
          id: string
          priority: string | null
          status: string | null
          task_type: string
          title: string
          updated_at: string | null
        }
        Insert: {
          ai_confidence_score?: number | null
          ai_generated?: boolean | null
          assigned_to?: string | null
          communication_id?: string | null
          completed_at?: string | null
          completion_notes?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          status?: string | null
          task_type: string
          title: string
          updated_at?: string | null
        }
        Update: {
          ai_confidence_score?: number | null
          ai_generated?: boolean | null
          assigned_to?: string | null
          communication_id?: string | null
          completed_at?: string | null
          completion_notes?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          status?: string | null
          task_type?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_tasks_communication_id_fkey"
            columns: ["communication_id"]
            isOneToOne: false
            referencedRelation: "communications"
            referencedColumns: ["id"]
          },
        ]
      }
      communications: {
        Row: {
          channels: Database["public"]["Enums"]["channel_type"][] | null
          content: string
          created_at: string | null
          id: string
          priority: Database["public"]["Enums"]["communication_priority"] | null
          property_id: string | null
          scheduled_for: string | null
          sender_id: string | null
          sent_at: string | null
          title: string
          type: Database["public"]["Enums"]["communication_type"]
        }
        Insert: {
          channels?: Database["public"]["Enums"]["channel_type"][] | null
          content: string
          created_at?: string | null
          id?: string
          priority?:
            | Database["public"]["Enums"]["communication_priority"]
            | null
          property_id?: string | null
          scheduled_for?: string | null
          sender_id?: string | null
          sent_at?: string | null
          title: string
          type: Database["public"]["Enums"]["communication_type"]
        }
        Update: {
          channels?: Database["public"]["Enums"]["channel_type"][] | null
          content?: string
          created_at?: string | null
          id?: string
          priority?:
            | Database["public"]["Enums"]["communication_priority"]
            | null
          property_id?: string | null
          scheduled_for?: string | null
          sender_id?: string | null
          sent_at?: string | null
          title?: string
          type?: Database["public"]["Enums"]["communication_type"]
        }
        Relationships: [
          {
            foreignKeyName: "communications_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communications_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cost_optimization_recommendations: {
        Row: {
          actual_savings: number | null
          ai_confidence: number | null
          created_at: string | null
          created_by_ai: boolean | null
          description: string
          estimated_roi: number | null
          id: string
          implementation_effort: string | null
          implementation_notes: string | null
          implementation_timeline: string | null
          implemented_at: string | null
          potential_savings: number | null
          priority_score: number | null
          recommendation_type: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string | null
          supporting_data: Json | null
          target_entity_id: string
          target_entity_type: string
          title: string
          updated_at: string | null
        }
        Insert: {
          actual_savings?: number | null
          ai_confidence?: number | null
          created_at?: string | null
          created_by_ai?: boolean | null
          description: string
          estimated_roi?: number | null
          id?: string
          implementation_effort?: string | null
          implementation_notes?: string | null
          implementation_timeline?: string | null
          implemented_at?: string | null
          potential_savings?: number | null
          priority_score?: number | null
          recommendation_type: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          supporting_data?: Json | null
          target_entity_id: string
          target_entity_type: string
          title: string
          updated_at?: string | null
        }
        Update: {
          actual_savings?: number | null
          ai_confidence?: number | null
          created_at?: string | null
          created_by_ai?: boolean | null
          description?: string
          estimated_roi?: number | null
          id?: string
          implementation_effort?: string | null
          implementation_notes?: string | null
          implementation_timeline?: string | null
          implemented_at?: string | null
          potential_savings?: number | null
          priority_score?: number | null
          recommendation_type?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          supporting_data?: Json | null
          target_entity_id?: string
          target_entity_type?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cost_optimization_recommendations_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_ratings: {
        Row: {
          comments: string | null
          communication_rating: number | null
          created_at: string | null
          customer_id: string | null
          id: string
          maintenance_request_id: string | null
          overall_rating: number | null
          professionalism_rating: number | null
          quality_rating: number | null
          team_member_id: string | null
          timeliness_rating: number | null
          would_request_again: boolean | null
        }
        Insert: {
          comments?: string | null
          communication_rating?: number | null
          created_at?: string | null
          customer_id?: string | null
          id?: string
          maintenance_request_id?: string | null
          overall_rating?: number | null
          professionalism_rating?: number | null
          quality_rating?: number | null
          team_member_id?: string | null
          timeliness_rating?: number | null
          would_request_again?: boolean | null
        }
        Update: {
          comments?: string | null
          communication_rating?: number | null
          created_at?: string | null
          customer_id?: string | null
          id?: string
          maintenance_request_id?: string | null
          overall_rating?: number | null
          professionalism_rating?: number | null
          quality_rating?: number | null
          team_member_id?: string | null
          timeliness_rating?: number | null
          would_request_again?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_ratings_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_ratings_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_ratings_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "maintenance_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      cv_equipment_diagnosis: {
        Row: {
          comparison_images: Json | null
          confidence_score: number
          created_at: string | null
          created_by: string | null
          cv_model_version: string | null
          damage_assessment: Json | null
          detected_issues: Json | null
          diagnosis_results: Json
          equipment_type: string
          human_verification: boolean | null
          id: string
          image_url: string
          maintenance_request_id: string | null
          parts_identification: Json | null
          processing_time_ms: number | null
          recommended_actions: Json | null
          severity_assessment: string | null
          verification_notes: string | null
          visual_markers: Json | null
          wear_analysis: Json | null
        }
        Insert: {
          comparison_images?: Json | null
          confidence_score: number
          created_at?: string | null
          created_by?: string | null
          cv_model_version?: string | null
          damage_assessment?: Json | null
          detected_issues?: Json | null
          diagnosis_results?: Json
          equipment_type: string
          human_verification?: boolean | null
          id?: string
          image_url: string
          maintenance_request_id?: string | null
          parts_identification?: Json | null
          processing_time_ms?: number | null
          recommended_actions?: Json | null
          severity_assessment?: string | null
          verification_notes?: string | null
          visual_markers?: Json | null
          wear_analysis?: Json | null
        }
        Update: {
          comparison_images?: Json | null
          confidence_score?: number
          created_at?: string | null
          created_by?: string | null
          cv_model_version?: string | null
          damage_assessment?: Json | null
          detected_issues?: Json | null
          diagnosis_results?: Json
          equipment_type?: string
          human_verification?: boolean | null
          id?: string
          image_url?: string
          maintenance_request_id?: string | null
          parts_identification?: Json | null
          processing_time_ms?: number | null
          recommended_actions?: Json | null
          severity_assessment?: string | null
          verification_notes?: string | null
          visual_markers?: Json | null
          wear_analysis?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "cv_equipment_diagnosis_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cv_equipment_diagnosis_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      cv_equipment_recognition: {
        Row: {
          camera_angle: string | null
          confidence_score: number
          created_at: string | null
          cv_model_version: string | null
          detected_equipment: Json | null
          equipment_database_matches: Json | null
          id: string
          image_quality_score: number | null
          image_url: string
          lighting_conditions: string | null
          maintenance_request_id: string | null
          manual_corrections: Json | null
          processing_time_ms: number | null
          user_id: string
          verification_status: string | null
          verified_at: string | null
          verified_by: string | null
        }
        Insert: {
          camera_angle?: string | null
          confidence_score: number
          created_at?: string | null
          cv_model_version?: string | null
          detected_equipment?: Json | null
          equipment_database_matches?: Json | null
          id?: string
          image_quality_score?: number | null
          image_url: string
          lighting_conditions?: string | null
          maintenance_request_id?: string | null
          manual_corrections?: Json | null
          processing_time_ms?: number | null
          user_id: string
          verification_status?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          camera_angle?: string | null
          confidence_score?: number
          created_at?: string | null
          cv_model_version?: string | null
          detected_equipment?: Json | null
          equipment_database_matches?: Json | null
          id?: string
          image_quality_score?: number | null
          image_url?: string
          lighting_conditions?: string | null
          maintenance_request_id?: string | null
          manual_corrections?: Json | null
          processing_time_ms?: number | null
          user_id?: string
          verification_status?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      dashboard_layouts: {
        Row: {
          created_at: string | null
          id: string
          is_default: boolean | null
          layout_name: string
          role: string | null
          updated_at: string | null
          user_id: string
          widgets_config: Json
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          layout_name?: string
          role?: string | null
          updated_at?: string | null
          user_id: string
          widgets_config?: Json
        }
        Update: {
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          layout_name?: string
          role?: string | null
          updated_at?: string | null
          user_id?: string
          widgets_config?: Json
        }
        Relationships: []
      }
      dashboard_templates: {
        Row: {
          created_at: string | null
          default_config: Json
          description: string | null
          id: string
          is_system_template: boolean | null
          role: string
          template_name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          default_config?: Json
          description?: string | null
          id?: string
          is_system_template?: boolean | null
          role: string
          template_name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          default_config?: Json
          description?: string | null
          id?: string
          is_system_template?: boolean | null
          role?: string
          template_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      digital_signatures: {
        Row: {
          biometric_verification: Json | null
          created_at: string | null
          created_by: string
          document_type: string
          id: string
          legal_consent: boolean | null
          maintenance_request_id: string
          signature_data: string
          signature_metadata: Json | null
          signature_quality_score: number | null
          signer_name: string
          signer_role: string | null
          witness_name: string | null
          witness_signature_data: string | null
        }
        Insert: {
          biometric_verification?: Json | null
          created_at?: string | null
          created_by: string
          document_type: string
          id?: string
          legal_consent?: boolean | null
          maintenance_request_id: string
          signature_data: string
          signature_metadata?: Json | null
          signature_quality_score?: number | null
          signer_name: string
          signer_role?: string | null
          witness_name?: string | null
          witness_signature_data?: string | null
        }
        Update: {
          biometric_verification?: Json | null
          created_at?: string | null
          created_by?: string
          document_type?: string
          id?: string
          legal_consent?: boolean | null
          maintenance_request_id?: string
          signature_data?: string
          signature_metadata?: Json | null
          signature_quality_score?: number | null
          signer_name?: string
          signer_role?: string | null
          witness_name?: string | null
          witness_signature_data?: string | null
        }
        Relationships: []
      }
      dispatch_assignments: {
        Row: {
          accepted_at: string | null
          assigned_by: string
          assigned_to: string
          assignment_metadata: Json | null
          assignment_method: string | null
          assignment_status: string | null
          created_at: string | null
          decline_reason: string | null
          declined_at: string | null
          id: string
          maintenance_request_id: string
          reassignment_count: number | null
          updated_at: string | null
        }
        Insert: {
          accepted_at?: string | null
          assigned_by: string
          assigned_to: string
          assignment_metadata?: Json | null
          assignment_method?: string | null
          assignment_status?: string | null
          created_at?: string | null
          decline_reason?: string | null
          declined_at?: string | null
          id?: string
          maintenance_request_id: string
          reassignment_count?: number | null
          updated_at?: string | null
        }
        Update: {
          accepted_at?: string | null
          assigned_by?: string
          assigned_to?: string
          assignment_metadata?: Json | null
          assignment_method?: string | null
          assignment_status?: string | null
          created_at?: string | null
          decline_reason?: string | null
          declined_at?: string | null
          id?: string
          maintenance_request_id?: string
          reassignment_count?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dispatch_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "vendorshield_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_assignments_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_assignments_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          adjuster_id: string | null
          category: Database["public"]["Enums"]["document_category"] | null
          claim_id: string | null
          file_name: string
          file_type: string | null
          id: string
          is_claim_related: boolean | null
          ocr_text: string | null
          parent_id: string | null
          priority: Database["public"]["Enums"]["document_priority"] | null
          property_id: string | null
          submission_date: string | null
          submission_status:
            | Database["public"]["Enums"]["document_submission_status"]
            | null
          tags: string[] | null
          uploaded_at: string | null
          uploaded_by: string | null
          url: string
          version: number | null
        }
        Insert: {
          adjuster_id?: string | null
          category?: Database["public"]["Enums"]["document_category"] | null
          claim_id?: string | null
          file_name: string
          file_type?: string | null
          id?: string
          is_claim_related?: boolean | null
          ocr_text?: string | null
          parent_id?: string | null
          priority?: Database["public"]["Enums"]["document_priority"] | null
          property_id?: string | null
          submission_date?: string | null
          submission_status?:
            | Database["public"]["Enums"]["document_submission_status"]
            | null
          tags?: string[] | null
          uploaded_at?: string | null
          uploaded_by?: string | null
          url: string
          version?: number | null
        }
        Update: {
          adjuster_id?: string | null
          category?: Database["public"]["Enums"]["document_category"] | null
          claim_id?: string | null
          file_name?: string
          file_type?: string | null
          id?: string
          is_claim_related?: boolean | null
          ocr_text?: string | null
          parent_id?: string | null
          priority?: Database["public"]["Enums"]["document_priority"] | null
          property_id?: string | null
          submission_date?: string | null
          submission_status?:
            | Database["public"]["Enums"]["document_submission_status"]
            | null
          tags?: string[] | null
          uploaded_at?: string | null
          uploaded_by?: string | null
          url?: string
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_adjuster_id_fkey"
            columns: ["adjuster_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      emergency_alert_translations: {
        Row: {
          alert_type: string
          created_at: string | null
          id: string
          language_code: Database["public"]["Enums"]["language_code"]
          message: string
          title: string
          updated_at: string | null
        }
        Insert: {
          alert_type: string
          created_at?: string | null
          id?: string
          language_code: Database["public"]["Enums"]["language_code"]
          message: string
          title: string
          updated_at?: string | null
        }
        Update: {
          alert_type?: string
          created_at?: string | null
          id?: string
          language_code?: Database["public"]["Enums"]["language_code"]
          message?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      emergency_contacts: {
        Row: {
          contact_order: number | null
          created_at: string | null
          email: string | null
          emergency_plan_id: string | null
          id: string
          name: string
          phone: string
          role: string | null
        }
        Insert: {
          contact_order?: number | null
          created_at?: string | null
          email?: string | null
          emergency_plan_id?: string | null
          id?: string
          name: string
          phone: string
          role?: string | null
        }
        Update: {
          contact_order?: number | null
          created_at?: string | null
          email?: string | null
          emergency_plan_id?: string | null
          id?: string
          name?: string
          phone?: string
          role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emergency_contacts_emergency_plan_id_fkey"
            columns: ["emergency_plan_id"]
            isOneToOne: false
            referencedRelation: "emergency_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      emergency_job_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          alert_type: string
          created_at: string
          escalated_at: string | null
          id: string
          maintenance_request_id: string | null
          metadata: Json | null
          notification_sent: boolean | null
          push_sent: boolean | null
          resolved_at: string | null
          sms_sent: boolean | null
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type?: string
          created_at?: string
          escalated_at?: string | null
          id?: string
          maintenance_request_id?: string | null
          metadata?: Json | null
          notification_sent?: boolean | null
          push_sent?: boolean | null
          resolved_at?: string | null
          sms_sent?: boolean | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type?: string
          created_at?: string
          escalated_at?: string | null
          id?: string
          maintenance_request_id?: string | null
          metadata?: Json | null
          notification_sent?: boolean | null
          push_sent?: boolean | null
          resolved_at?: string | null
          sms_sent?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "emergency_job_alerts_acknowledged_by_fkey"
            columns: ["acknowledged_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emergency_job_alerts_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      emergency_plans: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          property_id: string | null
          title: string
          type: Database["public"]["Enums"]["emergency_type"]
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          property_id?: string | null
          title: string
          type: Database["public"]["Enums"]["emergency_type"]
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          property_id?: string | null
          title?: string
          type?: Database["public"]["Enums"]["emergency_type"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emergency_plans_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      emergency_steps: {
        Row: {
          created_at: string | null
          description: string
          emergency_plan_id: string | null
          id: string
          responsible: string | null
          step_order: number
        }
        Insert: {
          created_at?: string | null
          description: string
          emergency_plan_id?: string | null
          id?: string
          responsible?: string | null
          step_order: number
        }
        Update: {
          created_at?: string | null
          description?: string
          emergency_plan_id?: string | null
          id?: string
          responsible?: string | null
          step_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "emergency_steps_emergency_plan_id_fkey"
            columns: ["emergency_plan_id"]
            isOneToOne: false
            referencedRelation: "emergency_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      enhanced_job_photos: {
        Row: {
          ai_analysis: Json | null
          camera_metadata: Json | null
          checklist_item_id: string | null
          clarity_score: number | null
          compliance_verified: boolean | null
          composition_score: number | null
          created_at: string | null
          file_name: string
          file_path: string
          file_size: number | null
          gps_coordinates: Json | null
          id: string
          lighting_analysis: Json | null
          maintenance_request_id: string
          manual_annotations: Json | null
          mime_type: string | null
          photo_category: string
          relevance_score: number | null
          sequence_number: number | null
          updated_at: string | null
          uploaded_by: string
          voice_note_transcript: string | null
          voice_note_url: string | null
        }
        Insert: {
          ai_analysis?: Json | null
          camera_metadata?: Json | null
          checklist_item_id?: string | null
          clarity_score?: number | null
          compliance_verified?: boolean | null
          composition_score?: number | null
          created_at?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          gps_coordinates?: Json | null
          id?: string
          lighting_analysis?: Json | null
          maintenance_request_id: string
          manual_annotations?: Json | null
          mime_type?: string | null
          photo_category: string
          relevance_score?: number | null
          sequence_number?: number | null
          updated_at?: string | null
          uploaded_by: string
          voice_note_transcript?: string | null
          voice_note_url?: string | null
        }
        Update: {
          ai_analysis?: Json | null
          camera_metadata?: Json | null
          checklist_item_id?: string | null
          clarity_score?: number | null
          compliance_verified?: boolean | null
          composition_score?: number | null
          created_at?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          gps_coordinates?: Json | null
          id?: string
          lighting_analysis?: Json | null
          maintenance_request_id?: string
          manual_annotations?: Json | null
          mime_type?: string | null
          photo_category?: string
          relevance_score?: number | null
          sequence_number?: number | null
          updated_at?: string | null
          uploaded_by?: string
          voice_note_transcript?: string | null
          voice_note_url?: string | null
        }
        Relationships: []
      }
      enhanced_message_threads: {
        Row: {
          created_at: string | null
          created_by: string
          emergency_plan_id: string | null
          id: string
          last_message_at: string | null
          maintenance_request_id: string | null
          metadata: Json | null
          priority: string | null
          property_id: string | null
          status: string | null
          subject: string
          thread_type: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by: string
          emergency_plan_id?: string | null
          id?: string
          last_message_at?: string | null
          maintenance_request_id?: string | null
          metadata?: Json | null
          priority?: string | null
          property_id?: string | null
          status?: string | null
          subject: string
          thread_type?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string
          emergency_plan_id?: string | null
          id?: string
          last_message_at?: string | null
          maintenance_request_id?: string | null
          metadata?: Json | null
          priority?: string | null
          property_id?: string | null
          status?: string | null
          subject?: string
          thread_type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      enhanced_messages: {
        Row: {
          ai_metadata: Json | null
          ai_processed: boolean | null
          attachments: Json | null
          content: string
          created_at: string | null
          id: string
          message_type: string | null
          reply_to_message_id: string | null
          sender_id: string
          sender_role: Database["public"]["Enums"]["user_role"]
          thread_id: string
          updated_at: string | null
          voice_note_transcript: string | null
          voice_note_url: string | null
        }
        Insert: {
          ai_metadata?: Json | null
          ai_processed?: boolean | null
          attachments?: Json | null
          content: string
          created_at?: string | null
          id?: string
          message_type?: string | null
          reply_to_message_id?: string | null
          sender_id: string
          sender_role: Database["public"]["Enums"]["user_role"]
          thread_id: string
          updated_at?: string | null
          voice_note_transcript?: string | null
          voice_note_url?: string | null
        }
        Update: {
          ai_metadata?: Json | null
          ai_processed?: boolean | null
          attachments?: Json | null
          content?: string
          created_at?: string | null
          id?: string
          message_type?: string | null
          reply_to_message_id?: string | null
          sender_id?: string
          sender_role?: Database["public"]["Enums"]["user_role"]
          thread_id?: string
          updated_at?: string | null
          voice_note_transcript?: string | null
          voice_note_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "enhanced_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "enhanced_message_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_failure_predictions: {
        Row: {
          confidence_score: number
          cost_impact_estimate: number | null
          created_at: string | null
          equipment_id: string
          equipment_type: string
          factors: Json | null
          failure_probability: number
          id: string
          maintenance_history: Json | null
          model_version: string | null
          predicted_failure_date: string | null
          property_id: string | null
          recommended_actions: string[] | null
          updated_at: string | null
        }
        Insert: {
          confidence_score: number
          cost_impact_estimate?: number | null
          created_at?: string | null
          equipment_id: string
          equipment_type: string
          factors?: Json | null
          failure_probability: number
          id?: string
          maintenance_history?: Json | null
          model_version?: string | null
          predicted_failure_date?: string | null
          property_id?: string | null
          recommended_actions?: string[] | null
          updated_at?: string | null
        }
        Update: {
          confidence_score?: number
          cost_impact_estimate?: number | null
          created_at?: string | null
          equipment_id?: string
          equipment_type?: string
          factors?: Json | null
          failure_probability?: number
          id?: string
          maintenance_history?: Json | null
          model_version?: string | null
          predicted_failure_date?: string | null
          property_id?: string | null
          recommended_actions?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_failure_predictions_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_health_predictions: {
        Row: {
          ai_model_id: string | null
          alert_conditions: Json | null
          created_at: string | null
          critical_thresholds: Json | null
          current_health_score: number
          degradation_rate: number | null
          environmental_factors: Json | null
          equipment_id: string
          id: string
          last_sensor_reading: string | null
          maintenance_history: Json | null
          next_assessment_date: string | null
          predicted_health_30d: number | null
          predicted_health_7d: number | null
          predicted_health_90d: number | null
          prediction_accuracy: number | null
          property_id: string | null
          remaining_useful_life_days: number | null
          risk_factors: Json | null
          sensor_data: Json | null
          updated_at: string | null
          usage_patterns: Json | null
        }
        Insert: {
          ai_model_id?: string | null
          alert_conditions?: Json | null
          created_at?: string | null
          critical_thresholds?: Json | null
          current_health_score: number
          degradation_rate?: number | null
          environmental_factors?: Json | null
          equipment_id: string
          id?: string
          last_sensor_reading?: string | null
          maintenance_history?: Json | null
          next_assessment_date?: string | null
          predicted_health_30d?: number | null
          predicted_health_7d?: number | null
          predicted_health_90d?: number | null
          prediction_accuracy?: number | null
          property_id?: string | null
          remaining_useful_life_days?: number | null
          risk_factors?: Json | null
          sensor_data?: Json | null
          updated_at?: string | null
          usage_patterns?: Json | null
        }
        Update: {
          ai_model_id?: string | null
          alert_conditions?: Json | null
          created_at?: string | null
          critical_thresholds?: Json | null
          current_health_score?: number
          degradation_rate?: number | null
          environmental_factors?: Json | null
          equipment_id?: string
          id?: string
          last_sensor_reading?: string | null
          maintenance_history?: Json | null
          next_assessment_date?: string | null
          predicted_health_30d?: number | null
          predicted_health_7d?: number | null
          predicted_health_90d?: number | null
          prediction_accuracy?: number | null
          property_id?: string | null
          remaining_useful_life_days?: number | null
          risk_factors?: Json | null
          sensor_data?: Json | null
          updated_at?: string | null
          usage_patterns?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_health_predictions_ai_model_id_fkey"
            columns: ["ai_model_id"]
            isOneToOne: false
            referencedRelation: "ai_decision_models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_health_predictions_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      eta_updates: {
        Row: {
          created_at: string
          delay_minutes: number
          delay_reason: string
          id: string
          maintenance_request_id: string
          message: string
          metadata: Json | null
          new_eta: string
          schedule_impact: Json | null
          stakeholders_notified: number
          technician_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          delay_minutes?: number
          delay_reason: string
          id?: string
          maintenance_request_id: string
          message: string
          metadata?: Json | null
          new_eta: string
          schedule_impact?: Json | null
          stakeholders_notified?: number
          technician_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          delay_minutes?: number
          delay_reason?: string
          id?: string
          maintenance_request_id?: string
          message?: string
          metadata?: Json | null
          new_eta?: string
          schedule_impact?: Json | null
          stakeholders_notified?: number
          technician_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      field_navigation_logs: {
        Row: {
          actual_distance_miles: number | null
          actual_duration_minutes: number | null
          actual_route: Json | null
          arrival_accuracy_meters: number | null
          completed_at: string | null
          created_at: string | null
          destination_coordinates: Json
          estimated_distance_miles: number | null
          estimated_duration_minutes: number | null
          fuel_efficiency_score: number | null
          id: string
          maintenance_request_id: string | null
          navigation_provider: string | null
          offline_navigation_used: boolean | null
          origin_coordinates: Json
          planned_route: Json | null
          route_deviations: number | null
          route_type: string | null
          started_at: string | null
          traffic_conditions: string | null
          user_id: string
          waypoints: Json | null
        }
        Insert: {
          actual_distance_miles?: number | null
          actual_duration_minutes?: number | null
          actual_route?: Json | null
          arrival_accuracy_meters?: number | null
          completed_at?: string | null
          created_at?: string | null
          destination_coordinates: Json
          estimated_distance_miles?: number | null
          estimated_duration_minutes?: number | null
          fuel_efficiency_score?: number | null
          id?: string
          maintenance_request_id?: string | null
          navigation_provider?: string | null
          offline_navigation_used?: boolean | null
          origin_coordinates: Json
          planned_route?: Json | null
          route_deviations?: number | null
          route_type?: string | null
          started_at?: string | null
          traffic_conditions?: string | null
          user_id: string
          waypoints?: Json | null
        }
        Update: {
          actual_distance_miles?: number | null
          actual_duration_minutes?: number | null
          actual_route?: Json | null
          arrival_accuracy_meters?: number | null
          completed_at?: string | null
          created_at?: string | null
          destination_coordinates?: Json
          estimated_distance_miles?: number | null
          estimated_duration_minutes?: number | null
          fuel_efficiency_score?: number | null
          id?: string
          maintenance_request_id?: string | null
          navigation_provider?: string | null
          offline_navigation_used?: boolean | null
          origin_coordinates?: Json
          planned_route?: Json | null
          route_deviations?: number | null
          route_type?: string | null
          started_at?: string | null
          traffic_conditions?: string | null
          user_id?: string
          waypoints?: Json | null
        }
        Relationships: []
      }
      field_operation_logs: {
        Row: {
          created_at: string | null
          id: string
          location_data: Json | null
          maintenance_request_id: string | null
          metadata: Json | null
          operation_type: string
          technician_id: string
          timestamp: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          location_data?: Json | null
          maintenance_request_id?: string | null
          metadata?: Json | null
          operation_type: string
          technician_id: string
          timestamp?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          location_data?: Json | null
          maintenance_request_id?: string | null
          metadata?: Json | null
          operation_type?: string
          technician_id?: string
          timestamp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "field_operation_logs_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      geofence_alerts: {
        Row: {
          alert_type: string
          created_at: string
          distance_miles: number | null
          id: string
          maintenance_request_id: string
          metadata: Json | null
          technician_id: string
        }
        Insert: {
          alert_type: string
          created_at?: string
          distance_miles?: number | null
          id?: string
          maintenance_request_id: string
          metadata?: Json | null
          technician_id: string
        }
        Update: {
          alert_type?: string
          created_at?: string
          distance_miles?: number | null
          id?: string
          maintenance_request_id?: string
          metadata?: Json | null
          technician_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "geofence_alerts_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      home_security_integrations: {
        Row: {
          alert_preferences: Json | null
          created_at: string
          device_id: string | null
          device_name: string
          id: string
          installation_date: string | null
          last_status_check: string | null
          location_description: string | null
          monitoring_enabled: boolean | null
          property_id: string
          status: string | null
          system_provider: string
          system_type: string | null
          tenant_profile_id: string | null
          updated_at: string
          warranty_expiry: string | null
        }
        Insert: {
          alert_preferences?: Json | null
          created_at?: string
          device_id?: string | null
          device_name: string
          id?: string
          installation_date?: string | null
          last_status_check?: string | null
          location_description?: string | null
          monitoring_enabled?: boolean | null
          property_id: string
          status?: string | null
          system_provider: string
          system_type?: string | null
          tenant_profile_id?: string | null
          updated_at?: string
          warranty_expiry?: string | null
        }
        Update: {
          alert_preferences?: Json | null
          created_at?: string
          device_id?: string | null
          device_name?: string
          id?: string
          installation_date?: string | null
          last_status_check?: string | null
          location_description?: string | null
          monitoring_enabled?: boolean | null
          property_id?: string
          status?: string | null
          system_provider?: string
          system_type?: string | null
          tenant_profile_id?: string | null
          updated_at?: string
          warranty_expiry?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "home_security_integrations_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "home_security_integrations_tenant_profile_id_fkey"
            columns: ["tenant_profile_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      hurricane_tracks: {
        Row: {
          category: number | null
          created_at: string
          current_latitude: number | null
          current_longitude: number | null
          current_pressure: number | null
          current_wind_speed: number | null
          forecast_data: Json | null
          id: string
          is_active: boolean | null
          last_updated: string
          name: string
          track_data: Json | null
        }
        Insert: {
          category?: number | null
          created_at?: string
          current_latitude?: number | null
          current_longitude?: number | null
          current_pressure?: number | null
          current_wind_speed?: number | null
          forecast_data?: Json | null
          id: string
          is_active?: boolean | null
          last_updated?: string
          name: string
          track_data?: Json | null
        }
        Update: {
          category?: number | null
          created_at?: string
          current_latitude?: number | null
          current_longitude?: number | null
          current_pressure?: number | null
          current_wind_speed?: number | null
          forecast_data?: Json | null
          id?: string
          is_active?: boolean | null
          last_updated?: string
          name?: string
          track_data?: Json | null
        }
        Relationships: []
      }
      insite22_sync_logs: {
        Row: {
          created_at: string | null
          id: string
          platforms_attempted: number | null
          platforms_successful: number | null
          score_data: Json
          sync_results: Json | null
          sync_type: string | null
          vendor_tech_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          platforms_attempted?: number | null
          platforms_successful?: number | null
          score_data: Json
          sync_results?: Json | null
          sync_type?: string | null
          vendor_tech_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          platforms_attempted?: number | null
          platforms_successful?: number | null
          score_data?: Json
          sync_results?: Json | null
          sync_type?: string | null
          vendor_tech_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "insite22_sync_logs_vendor_tech_id_fkey"
            columns: ["vendor_tech_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_claims: {
        Row: {
          adjuster_id: string | null
          carrier_id: string | null
          claim_number: string
          created_at: string | null
          date_reported: string | null
          deductible: number | null
          exactimate_id: string | null
          id: string
          loss_incident_id: string | null
          reserve_amount: number | null
          settled_amount: number | null
          status: Database["public"]["Enums"]["claim_status"]
          updated_at: string | null
        }
        Insert: {
          adjuster_id?: string | null
          carrier_id?: string | null
          claim_number: string
          created_at?: string | null
          date_reported?: string | null
          deductible?: number | null
          exactimate_id?: string | null
          id?: string
          loss_incident_id?: string | null
          reserve_amount?: number | null
          settled_amount?: number | null
          status?: Database["public"]["Enums"]["claim_status"]
          updated_at?: string | null
        }
        Update: {
          adjuster_id?: string | null
          carrier_id?: string | null
          claim_number?: string
          created_at?: string | null
          date_reported?: string | null
          deductible?: number | null
          exactimate_id?: string | null
          id?: string
          loss_incident_id?: string | null
          reserve_amount?: number | null
          settled_amount?: number | null
          status?: Database["public"]["Enums"]["claim_status"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "insurance_claims_adjuster_id_fkey"
            columns: ["adjuster_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insurance_claims_loss_incident_id_fkey"
            columns: ["loss_incident_id"]
            isOneToOne: false
            referencedRelation: "loss_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_company_profiles: {
        Row: {
          api_integration_enabled: boolean | null
          company_name: string
          company_type: string
          contact_information: Json | null
          created_at: string | null
          geographic_focus: string[] | null
          id: string
          preferred_property_types: string[] | null
          premium_adjustment_ranges: Json | null
          risk_tolerance: Json | null
          updated_at: string | null
          webhook_url: string | null
        }
        Insert: {
          api_integration_enabled?: boolean | null
          company_name: string
          company_type: string
          contact_information?: Json | null
          created_at?: string | null
          geographic_focus?: string[] | null
          id?: string
          preferred_property_types?: string[] | null
          premium_adjustment_ranges?: Json | null
          risk_tolerance?: Json | null
          updated_at?: string | null
          webhook_url?: string | null
        }
        Update: {
          api_integration_enabled?: boolean | null
          company_name?: string
          company_type?: string
          contact_information?: Json | null
          created_at?: string | null
          geographic_focus?: string[] | null
          id?: string
          preferred_property_types?: string[] | null
          premium_adjustment_ranges?: Json | null
          risk_tolerance?: Json | null
          updated_at?: string | null
          webhook_url?: string | null
        }
        Relationships: []
      }
      insurance_info: {
        Row: {
          agent_name: string | null
          agent_phone: string | null
          carrier_name: string
          coverage_limit: number | null
          created_at: string | null
          deductible: number | null
          expiration_date: string | null
          id: string
          policy_number: string
          property_id: string | null
          updated_at: string | null
        }
        Insert: {
          agent_name?: string | null
          agent_phone?: string | null
          carrier_name: string
          coverage_limit?: number | null
          created_at?: string | null
          deductible?: number | null
          expiration_date?: string | null
          id?: string
          policy_number: string
          property_id?: string | null
          updated_at?: string | null
        }
        Update: {
          agent_name?: string | null
          agent_phone?: string | null
          carrier_name?: string
          coverage_limit?: number | null
          created_at?: string | null
          deductible?: number | null
          expiration_date?: string | null
          id?: string
          policy_number?: string
          property_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "insurance_info_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_premium_adjustments: {
        Row: {
          adjusted_premium: number
          adjustment_percentage: number
          adjustment_reason: string | null
          approved_by: string | null
          base_premium: number
          created_at: string | null
          effective_date: string
          expiration_date: string | null
          id: string
          insurance_company_id: string | null
          potential_savings: number | null
          property_id: string
          risk_score: number
          updated_at: string | null
        }
        Insert: {
          adjusted_premium: number
          adjustment_percentage: number
          adjustment_reason?: string | null
          approved_by?: string | null
          base_premium: number
          created_at?: string | null
          effective_date: string
          expiration_date?: string | null
          id?: string
          insurance_company_id?: string | null
          potential_savings?: number | null
          property_id: string
          risk_score: number
          updated_at?: string | null
        }
        Update: {
          adjusted_premium?: number
          adjustment_percentage?: number
          adjustment_reason?: string | null
          approved_by?: string | null
          base_premium?: number
          created_at?: string | null
          effective_date?: string
          expiration_date?: string | null
          id?: string
          insurance_company_id?: string | null
          potential_savings?: number | null
          property_id?: string
          risk_score?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      insurance_risk_scores: {
        Row: {
          bonus_decay_factor: number | null
          calculation_date: string
          compliance_risk_score: number
          confidence_level: number
          created_at: string | null
          environmental_risk_score: number
          id: string
          improvement_recommendations: Json | null
          last_updated: string
          maintenance_risk_score: number
          overall_score: number
          platform_bonus_applied: boolean | null
          platform_join_date: string | null
          property_id: string
          risk_factors: Json | null
          score_trend: string | null
          structural_risk_score: number
          updated_at: string | null
        }
        Insert: {
          bonus_decay_factor?: number | null
          calculation_date?: string
          compliance_risk_score: number
          confidence_level?: number
          created_at?: string | null
          environmental_risk_score: number
          id?: string
          improvement_recommendations?: Json | null
          last_updated?: string
          maintenance_risk_score: number
          overall_score: number
          platform_bonus_applied?: boolean | null
          platform_join_date?: string | null
          property_id: string
          risk_factors?: Json | null
          score_trend?: string | null
          structural_risk_score: number
          updated_at?: string | null
        }
        Update: {
          bonus_decay_factor?: number | null
          calculation_date?: string
          compliance_risk_score?: number
          confidence_level?: number
          created_at?: string | null
          environmental_risk_score?: number
          id?: string
          improvement_recommendations?: Json | null
          last_updated?: string
          maintenance_risk_score?: number
          overall_score?: number
          platform_bonus_applied?: boolean | null
          platform_join_date?: string | null
          property_id?: string
          risk_factors?: Json | null
          score_trend?: string | null
          structural_risk_score?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      integration_status: {
        Row: {
          configuration: Json | null
          created_at: string | null
          data_retention_days: number | null
          error_details: string | null
          id: string
          integration_type: string
          last_sync_at: string | null
          property_id: string | null
          provider: string | null
          status: string | null
          sync_frequency_minutes: number | null
          updated_at: string | null
        }
        Insert: {
          configuration?: Json | null
          created_at?: string | null
          data_retention_days?: number | null
          error_details?: string | null
          id?: string
          integration_type: string
          last_sync_at?: string | null
          property_id?: string | null
          provider?: string | null
          status?: string | null
          sync_frequency_minutes?: number | null
          updated_at?: string | null
        }
        Update: {
          configuration?: Json | null
          created_at?: string | null
          data_retention_days?: number | null
          error_details?: string | null
          id?: string
          integration_type?: string
          last_sync_at?: string | null
          property_id?: string | null
          provider?: string | null
          status?: string | null
          sync_frequency_minutes?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "integration_status_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      iot_sensor_readings: {
        Row: {
          anomaly_confidence: number | null
          anomaly_detected: boolean | null
          created_at: string | null
          id: string
          processed_data: Json | null
          quality_score: number | null
          raw_data: Json | null
          reading_type: string
          sensor_id: string | null
          timestamp: string | null
          unit: string | null
          value: number
        }
        Insert: {
          anomaly_confidence?: number | null
          anomaly_detected?: boolean | null
          created_at?: string | null
          id?: string
          processed_data?: Json | null
          quality_score?: number | null
          raw_data?: Json | null
          reading_type: string
          sensor_id?: string | null
          timestamp?: string | null
          unit?: string | null
          value: number
        }
        Update: {
          anomaly_confidence?: number | null
          anomaly_detected?: boolean | null
          created_at?: string | null
          id?: string
          processed_data?: Json | null
          quality_score?: number | null
          raw_data?: Json | null
          reading_type?: string
          sensor_id?: string | null
          timestamp?: string | null
          unit?: string | null
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "iot_sensor_readings_sensor_id_fkey"
            columns: ["sensor_id"]
            isOneToOne: false
            referencedRelation: "iot_sensors"
            referencedColumns: ["id"]
          },
        ]
      }
      iot_sensors: {
        Row: {
          alert_thresholds: Json | null
          battery_level: number | null
          calibration_data: Json | null
          created_at: string | null
          equipment_id: string | null
          id: string
          installation_date: string | null
          is_active: boolean | null
          last_reading_at: string | null
          location_description: string | null
          manufacturer: string | null
          metadata: Json | null
          model: string | null
          property_id: string | null
          sensor_id: string
          sensor_type: string
          signal_strength: number | null
          updated_at: string | null
        }
        Insert: {
          alert_thresholds?: Json | null
          battery_level?: number | null
          calibration_data?: Json | null
          created_at?: string | null
          equipment_id?: string | null
          id?: string
          installation_date?: string | null
          is_active?: boolean | null
          last_reading_at?: string | null
          location_description?: string | null
          manufacturer?: string | null
          metadata?: Json | null
          model?: string | null
          property_id?: string | null
          sensor_id: string
          sensor_type: string
          signal_strength?: number | null
          updated_at?: string | null
        }
        Update: {
          alert_thresholds?: Json | null
          battery_level?: number | null
          calibration_data?: Json | null
          created_at?: string | null
          equipment_id?: string | null
          id?: string
          installation_date?: string | null
          is_active?: boolean | null
          last_reading_at?: string | null
          location_description?: string | null
          manufacturer?: string | null
          metadata?: Json | null
          model?: string | null
          property_id?: string | null
          sensor_id?: string
          sensor_type?: string
          signal_strength?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "iot_sensors_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      job_notifications: {
        Row: {
          created_at: string | null
          id: string
          maintenance_request_id: string
          message: string
          metadata: Json | null
          notification_type: string
          read_at: string | null
          recipient_id: string
          sent_at: string | null
          title: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          maintenance_request_id: string
          message: string
          metadata?: Json | null
          notification_type: string
          read_at?: string | null
          recipient_id: string
          sent_at?: string | null
          title: string
        }
        Update: {
          created_at?: string | null
          id?: string
          maintenance_request_id?: string
          message?: string
          metadata?: Json | null
          notification_type?: string
          read_at?: string | null
          recipient_id?: string
          sent_at?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_notifications_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      job_photos: {
        Row: {
          category: string | null
          checklist_item_id: string | null
          created_at: string
          description: string | null
          file_name: string
          file_path: string
          file_size: number | null
          gps_coordinates: Json | null
          id: string
          maintenance_request_id: string | null
          metadata: Json | null
          mime_type: string | null
          sequence_number: number | null
          updated_at: string
          uploaded_by: string | null
          voice_note_transcript: string | null
          voice_note_url: string | null
        }
        Insert: {
          category?: string | null
          checklist_item_id?: string | null
          created_at?: string
          description?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          gps_coordinates?: Json | null
          id?: string
          maintenance_request_id?: string | null
          metadata?: Json | null
          mime_type?: string | null
          sequence_number?: number | null
          updated_at?: string
          uploaded_by?: string | null
          voice_note_transcript?: string | null
          voice_note_url?: string | null
        }
        Update: {
          category?: string | null
          checklist_item_id?: string | null
          created_at?: string
          description?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          gps_coordinates?: Json | null
          id?: string
          maintenance_request_id?: string | null
          metadata?: Json | null
          mime_type?: string | null
          sequence_number?: number | null
          updated_at?: string
          uploaded_by?: string | null
          voice_note_transcript?: string | null
          voice_note_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_photos_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      job_tracking: {
        Row: {
          accuracy: number | null
          created_at: string | null
          distance_to_property: number | null
          estimated_arrival_time: string | null
          id: string
          latitude: number | null
          longitude: number | null
          maintenance_request_id: string
          speed: number | null
          status: string
          technician_id: string
          timestamp: string
        }
        Insert: {
          accuracy?: number | null
          created_at?: string | null
          distance_to_property?: number | null
          estimated_arrival_time?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          maintenance_request_id: string
          speed?: number | null
          status?: string
          technician_id: string
          timestamp?: string
        }
        Update: {
          accuracy?: number | null
          created_at?: string | null
          distance_to_property?: number | null
          estimated_arrival_time?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          maintenance_request_id?: string
          speed?: number | null
          status?: string
          technician_id?: string
          timestamp?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_tracking_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      job_work_sessions: {
        Row: {
          ai_generated_checklist: Json | null
          checklist_completion_data: Json | null
          completed_at: string | null
          created_at: string
          customer_signature: string | null
          dispatch_notification_sent: boolean | null
          id: string
          maintenance_request_id: string | null
          materials_used: Json | null
          notes: Json | null
          photos: Json | null
          progress_steps: Json | null
          property_management_notified: boolean | null
          signature_timestamp: string | null
          started_at: string
          status: string | null
          technician_id: string | null
          time_spent_minutes: number | null
          updated_at: string
        }
        Insert: {
          ai_generated_checklist?: Json | null
          checklist_completion_data?: Json | null
          completed_at?: string | null
          created_at?: string
          customer_signature?: string | null
          dispatch_notification_sent?: boolean | null
          id?: string
          maintenance_request_id?: string | null
          materials_used?: Json | null
          notes?: Json | null
          photos?: Json | null
          progress_steps?: Json | null
          property_management_notified?: boolean | null
          signature_timestamp?: string | null
          started_at?: string
          status?: string | null
          technician_id?: string | null
          time_spent_minutes?: number | null
          updated_at?: string
        }
        Update: {
          ai_generated_checklist?: Json | null
          checklist_completion_data?: Json | null
          completed_at?: string | null
          created_at?: string
          customer_signature?: string | null
          dispatch_notification_sent?: boolean | null
          id?: string
          maintenance_request_id?: string | null
          materials_used?: Json | null
          notes?: Json | null
          photos?: Json | null
          progress_steps?: Json | null
          property_management_notified?: boolean | null
          signature_timestamp?: string | null
          started_at?: string
          status?: string | null
          technician_id?: string | null
          time_spent_minutes?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_work_sessions_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_work_sessions_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lawn_care_schedules: {
        Row: {
          auto_schedule: boolean | null
          created_at: string
          estimated_cost: number | null
          frequency: string
          id: string
          last_service_date: string | null
          next_service_date: string | null
          preferred_vendor_id: string | null
          property_id: string
          season_applicable: string[] | null
          service_type: string
          special_instructions: string | null
          updated_at: string
          weather_dependent: boolean | null
        }
        Insert: {
          auto_schedule?: boolean | null
          created_at?: string
          estimated_cost?: number | null
          frequency: string
          id?: string
          last_service_date?: string | null
          next_service_date?: string | null
          preferred_vendor_id?: string | null
          property_id: string
          season_applicable?: string[] | null
          service_type: string
          special_instructions?: string | null
          updated_at?: string
          weather_dependent?: boolean | null
        }
        Update: {
          auto_schedule?: boolean | null
          created_at?: string
          estimated_cost?: number | null
          frequency?: string
          id?: string
          last_service_date?: string | null
          next_service_date?: string | null
          preferred_vendor_id?: string | null
          property_id?: string
          season_applicable?: string[] | null
          service_type?: string
          special_instructions?: string | null
          updated_at?: string
          weather_dependent?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "lawn_care_schedules_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      lender_assessments: {
        Row: {
          assessment_type: string
          completed_date: string | null
          created_at: string | null
          id: string
          lender_id: string | null
          loan_amount: number | null
          monitoring_frequency: string | null
          property_id: string | null
          recommended_ltv: number | null
          requested_date: string | null
          risk_score: number | null
          status: string | null
        }
        Insert: {
          assessment_type: string
          completed_date?: string | null
          created_at?: string | null
          id?: string
          lender_id?: string | null
          loan_amount?: number | null
          monitoring_frequency?: string | null
          property_id?: string | null
          recommended_ltv?: number | null
          requested_date?: string | null
          risk_score?: number | null
          status?: string | null
        }
        Update: {
          assessment_type?: string
          completed_date?: string | null
          created_at?: string | null
          id?: string
          lender_id?: string | null
          loan_amount?: number | null
          monitoring_frequency?: string | null
          property_id?: string | null
          recommended_ltv?: number | null
          requested_date?: string | null
          risk_score?: number | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lender_assessments_lender_id_fkey"
            columns: ["lender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lender_assessments_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      loss_incidents: {
        Row: {
          affected_areas: string[] | null
          cause_determination: string | null
          created_at: string | null
          date_occurred: string
          date_reported: string | null
          description: string
          estimated_damage: number | null
          id: string
          immediate_actions: string[] | null
          is_active: boolean | null
          photos: string[] | null
          property_id: string | null
          reported_by: string | null
          resolved_date: string | null
          size: Database["public"]["Enums"]["loss_size"]
          type: Database["public"]["Enums"]["loss_type"]
          unit_number: string | null
          updated_at: string | null
        }
        Insert: {
          affected_areas?: string[] | null
          cause_determination?: string | null
          created_at?: string | null
          date_occurred: string
          date_reported?: string | null
          description: string
          estimated_damage?: number | null
          id?: string
          immediate_actions?: string[] | null
          is_active?: boolean | null
          photos?: string[] | null
          property_id?: string | null
          reported_by?: string | null
          resolved_date?: string | null
          size: Database["public"]["Enums"]["loss_size"]
          type: Database["public"]["Enums"]["loss_type"]
          unit_number?: string | null
          updated_at?: string | null
        }
        Update: {
          affected_areas?: string[] | null
          cause_determination?: string | null
          created_at?: string | null
          date_occurred?: string
          date_reported?: string | null
          description?: string
          estimated_damage?: number | null
          id?: string
          immediate_actions?: string[] | null
          is_active?: boolean | null
          photos?: string[] | null
          property_id?: string | null
          reported_by?: string | null
          resolved_date?: string | null
          size?: Database["public"]["Enums"]["loss_size"]
          type?: Database["public"]["Enums"]["loss_type"]
          unit_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "loss_incidents_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loss_incidents_reported_by_fkey"
            columns: ["reported_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      loss_patterns: {
        Row: {
          average_cost: number | null
          confidence_score: number | null
          created_at: string | null
          first_detected: string | null
          id: string
          incident_type: string | null
          intervention_recommended: string | null
          last_occurrence: string | null
          metadata: Json | null
          occurrence_count: number | null
          pattern_description: string
          pattern_type: string
          predicted_next_occurrence: string | null
          property_id: string | null
          risk_level: string | null
          severity_score: number | null
          status: string | null
          total_cost: number | null
          unit_number: string | null
          updated_at: string | null
          vendor_id: string | null
        }
        Insert: {
          average_cost?: number | null
          confidence_score?: number | null
          created_at?: string | null
          first_detected?: string | null
          id?: string
          incident_type?: string | null
          intervention_recommended?: string | null
          last_occurrence?: string | null
          metadata?: Json | null
          occurrence_count?: number | null
          pattern_description: string
          pattern_type: string
          predicted_next_occurrence?: string | null
          property_id?: string | null
          risk_level?: string | null
          severity_score?: number | null
          status?: string | null
          total_cost?: number | null
          unit_number?: string | null
          updated_at?: string | null
          vendor_id?: string | null
        }
        Update: {
          average_cost?: number | null
          confidence_score?: number | null
          created_at?: string | null
          first_detected?: string | null
          id?: string
          incident_type?: string | null
          intervention_recommended?: string | null
          last_occurrence?: string | null
          metadata?: Json | null
          occurrence_count?: number | null
          pattern_description?: string
          pattern_type?: string
          predicted_next_occurrence?: string | null
          property_id?: string | null
          risk_level?: string | null
          severity_score?: number | null
          status?: string | null
          total_cost?: number | null
          unit_number?: string | null
          updated_at?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "loss_patterns_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loss_patterns_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loss_patterns_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors_public"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_cost_analytics: {
        Row: {
          analysis_period_end: string
          analysis_period_start: string
          cost_optimization_opportunities: Json | null
          created_at: string | null
          equipment_cost_breakdown: Json | null
          id: string
          predicted_cost_next_period: number | null
          property_id: string | null
          roi_projections: Json | null
          seasonal_patterns: Json | null
          total_maintenance_cost: number | null
          updated_at: string | null
          vendor_cost_analysis: Json | null
        }
        Insert: {
          analysis_period_end: string
          analysis_period_start: string
          cost_optimization_opportunities?: Json | null
          created_at?: string | null
          equipment_cost_breakdown?: Json | null
          id?: string
          predicted_cost_next_period?: number | null
          property_id?: string | null
          roi_projections?: Json | null
          seasonal_patterns?: Json | null
          total_maintenance_cost?: number | null
          updated_at?: string | null
          vendor_cost_analysis?: Json | null
        }
        Update: {
          analysis_period_end?: string
          analysis_period_start?: string
          cost_optimization_opportunities?: Json | null
          created_at?: string | null
          equipment_cost_breakdown?: Json | null
          id?: string
          predicted_cost_next_period?: number | null
          property_id?: string | null
          roi_projections?: Json | null
          seasonal_patterns?: Json | null
          total_maintenance_cost?: number | null
          updated_at?: string | null
          vendor_cost_analysis?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_cost_analytics_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_inventory: {
        Row: {
          category: string
          created_at: string | null
          current_stock: number | null
          description: string | null
          id: string
          item_code: string | null
          item_name: string
          location: string | null
          minimum_stock: number | null
          supplier: string | null
          unit_cost: number | null
          updated_at: string | null
        }
        Insert: {
          category: string
          created_at?: string | null
          current_stock?: number | null
          description?: string | null
          id?: string
          item_code?: string | null
          item_name: string
          location?: string | null
          minimum_stock?: number | null
          supplier?: string | null
          unit_cost?: number | null
          updated_at?: string | null
        }
        Update: {
          category?: string
          created_at?: string | null
          current_stock?: number | null
          description?: string | null
          id?: string
          item_code?: string | null
          item_name?: string
          location?: string | null
          minimum_stock?: number | null
          supplier?: string | null
          unit_cost?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      maintenance_inventory_usage: {
        Row: {
          cost_per_unit: number | null
          created_at: string | null
          id: string
          inventory_item_id: string
          maintenance_request_id: string
          quantity_used: number
          used_by: string
        }
        Insert: {
          cost_per_unit?: number | null
          created_at?: string | null
          id?: string
          inventory_item_id: string
          maintenance_request_id: string
          quantity_used: number
          used_by: string
        }
        Update: {
          cost_per_unit?: number | null
          created_at?: string | null
          id?: string
          inventory_item_id?: string
          maintenance_request_id?: string
          quantity_used?: number
          used_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_inventory_usage_inventory_item_id_fkey"
            columns: ["inventory_item_id"]
            isOneToOne: false
            referencedRelation: "maintenance_inventory"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_notes: {
        Row: {
          content: string
          created_at: string | null
          id: string
          is_internal: boolean | null
          maintenance_request_id: string | null
          user_id: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          is_internal?: boolean | null
          maintenance_request_id?: string | null
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          is_internal?: boolean | null
          maintenance_request_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_notes_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_notes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_request_approvals: {
        Row: {
          approval_level: string
          approved_at: string | null
          approver_id: string | null
          approver_notes: string | null
          created_at: string | null
          estimated_cost: number | null
          id: string
          justification: string | null
          maintenance_request_id: string
          requested_by: string
          status: string
          updated_at: string | null
        }
        Insert: {
          approval_level: string
          approved_at?: string | null
          approver_id?: string | null
          approver_notes?: string | null
          created_at?: string | null
          estimated_cost?: number | null
          id?: string
          justification?: string | null
          maintenance_request_id: string
          requested_by: string
          status?: string
          updated_at?: string | null
        }
        Update: {
          approval_level?: string
          approved_at?: string | null
          approver_id?: string | null
          approver_notes?: string | null
          created_at?: string | null
          estimated_cost?: number | null
          id?: string
          justification?: string | null
          maintenance_request_id?: string
          requested_by?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      maintenance_requests: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          actual_cost: number | null
          arrival_confirmed_at: string | null
          arrived_at: string | null
          assigned_to: string | null
          assigned_vendor: string | null
          assigned_vendor_company_id: string | null
          category: Database["public"]["Enums"]["vendor_category"]
          client_context: Json | null
          client_type: string | null
          completed_date: string | null
          completion_photos: Json | null
          completion_signature: string | null
          created_at: string | null
          description: string
          en_route_at: string | null
          estimated_arrival_time: string | null
          estimated_cost: number | null
          field_status: string | null
          id: string
          materials_requested: Json | null
          photos: string[] | null
          priority: Database["public"]["Enums"]["maintenance_priority"]
          property_id: string | null
          quality_score: number | null
          request_source: string | null
          requested_by: string | null
          scheduled_date: string | null
          signature_required: boolean | null
          status: Database["public"]["Enums"]["maintenance_status"]
          tenant_feedback: string | null
          tenant_profile_id: string | null
          tenant_rating: number | null
          title: string
          total_travel_time_minutes: number | null
          type: Database["public"]["Enums"]["maintenance_type"]
          unit_number: string | null
          updated_at: string | null
          vendor_client_id: string | null
          work_order_number: string | null
          work_started_at: string | null
        }
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          actual_cost?: number | null
          arrival_confirmed_at?: string | null
          arrived_at?: string | null
          assigned_to?: string | null
          assigned_vendor?: string | null
          assigned_vendor_company_id?: string | null
          category: Database["public"]["Enums"]["vendor_category"]
          client_context?: Json | null
          client_type?: string | null
          completed_date?: string | null
          completion_photos?: Json | null
          completion_signature?: string | null
          created_at?: string | null
          description: string
          en_route_at?: string | null
          estimated_arrival_time?: string | null
          estimated_cost?: number | null
          field_status?: string | null
          id?: string
          materials_requested?: Json | null
          photos?: string[] | null
          priority?: Database["public"]["Enums"]["maintenance_priority"]
          property_id?: string | null
          quality_score?: number | null
          request_source?: string | null
          requested_by?: string | null
          scheduled_date?: string | null
          signature_required?: boolean | null
          status?: Database["public"]["Enums"]["maintenance_status"]
          tenant_feedback?: string | null
          tenant_profile_id?: string | null
          tenant_rating?: number | null
          title: string
          total_travel_time_minutes?: number | null
          type?: Database["public"]["Enums"]["maintenance_type"]
          unit_number?: string | null
          updated_at?: string | null
          vendor_client_id?: string | null
          work_order_number?: string | null
          work_started_at?: string | null
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          actual_cost?: number | null
          arrival_confirmed_at?: string | null
          arrived_at?: string | null
          assigned_to?: string | null
          assigned_vendor?: string | null
          assigned_vendor_company_id?: string | null
          category?: Database["public"]["Enums"]["vendor_category"]
          client_context?: Json | null
          client_type?: string | null
          completed_date?: string | null
          completion_photos?: Json | null
          completion_signature?: string | null
          created_at?: string | null
          description?: string
          en_route_at?: string | null
          estimated_arrival_time?: string | null
          estimated_cost?: number | null
          field_status?: string | null
          id?: string
          materials_requested?: Json | null
          photos?: string[] | null
          priority?: Database["public"]["Enums"]["maintenance_priority"]
          property_id?: string | null
          quality_score?: number | null
          request_source?: string | null
          requested_by?: string | null
          scheduled_date?: string | null
          signature_required?: boolean | null
          status?: Database["public"]["Enums"]["maintenance_status"]
          tenant_feedback?: string | null
          tenant_profile_id?: string | null
          tenant_rating?: number | null
          title?: string
          total_travel_time_minutes?: number | null
          type?: Database["public"]["Enums"]["maintenance_type"]
          unit_number?: string | null
          updated_at?: string | null
          vendor_client_id?: string | null
          work_order_number?: string | null
          work_started_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_requests_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_assigned_vendor_company_id_fkey"
            columns: ["assigned_vendor_company_id"]
            isOneToOne: false
            referencedRelation: "vendorshield_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_assigned_vendor_fkey"
            columns: ["assigned_vendor"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_assigned_vendor_fkey"
            columns: ["assigned_vendor"]
            isOneToOne: false
            referencedRelation: "vendors_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_tenant_profile_id_fkey"
            columns: ["tenant_profile_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_vendor_client_id_fkey"
            columns: ["vendor_client_id"]
            isOneToOne: false
            referencedRelation: "vendor_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_teams: {
        Row: {
          certifications: string[] | null
          created_at: string | null
          current_location: Json | null
          email: string
          emergency_contact: Json | null
          employee_id: string
          hire_date: string | null
          id: string
          is_active: boolean | null
          name: string
          phone: string
          shift_end: string | null
          shift_start: string | null
          skills: Json | null
          status: Database["public"]["Enums"]["team_member_status"] | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          certifications?: string[] | null
          created_at?: string | null
          current_location?: Json | null
          email: string
          emergency_contact?: Json | null
          employee_id: string
          hire_date?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          phone: string
          shift_end?: string | null
          shift_start?: string | null
          skills?: Json | null
          status?: Database["public"]["Enums"]["team_member_status"] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          certifications?: string[] | null
          created_at?: string | null
          current_location?: Json | null
          email?: string
          emergency_contact?: Json | null
          employee_id?: string
          hire_date?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          phone?: string
          shift_end?: string | null
          shift_start?: string | null
          skills?: Json | null
          status?: Database["public"]["Enums"]["team_member_status"] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_teams_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_time_entries: {
        Row: {
          break_duration_minutes: number | null
          break_type: string | null
          created_at: string
          entry_type: string
          id: string
          location_lat: number | null
          location_lng: number | null
          maintenance_request_id: string | null
          maintenance_team_member_id: string
          notes: string | null
          shift_date: string | null
          timestamp: string
          updated_at: string
        }
        Insert: {
          break_duration_minutes?: number | null
          break_type?: string | null
          created_at?: string
          entry_type: string
          id?: string
          location_lat?: number | null
          location_lng?: number | null
          maintenance_request_id?: string | null
          maintenance_team_member_id: string
          notes?: string | null
          shift_date?: string | null
          timestamp?: string
          updated_at?: string
        }
        Update: {
          break_duration_minutes?: number | null
          break_type?: string | null
          created_at?: string
          entry_type?: string
          id?: string
          location_lat?: number | null
          location_lng?: number | null
          maintenance_request_id?: string | null
          maintenance_team_member_id?: string
          notes?: string | null
          shift_date?: string | null
          timestamp?: string
          updated_at?: string
        }
        Relationships: []
      }
      market_intelligence: {
        Row: {
          average_pricing: number | null
          competition_analysis: Json | null
          confidence_level: number | null
          created_at: string | null
          data_sources: Json | null
          demand_trends: Json | null
          economic_indicators: Json | null
          growth_projections: Json | null
          id: string
          last_analysis_date: string | null
          market_size_estimate: number | null
          region: string
          regulatory_factors: Json | null
          seasonal_patterns: Json | null
          service_category: string
          updated_at: string | null
        }
        Insert: {
          average_pricing?: number | null
          competition_analysis?: Json | null
          confidence_level?: number | null
          created_at?: string | null
          data_sources?: Json | null
          demand_trends?: Json | null
          economic_indicators?: Json | null
          growth_projections?: Json | null
          id?: string
          last_analysis_date?: string | null
          market_size_estimate?: number | null
          region: string
          regulatory_factors?: Json | null
          seasonal_patterns?: Json | null
          service_category: string
          updated_at?: string | null
        }
        Update: {
          average_pricing?: number | null
          competition_analysis?: Json | null
          confidence_level?: number | null
          created_at?: string | null
          data_sources?: Json | null
          demand_trends?: Json | null
          economic_indicators?: Json | null
          growth_projections?: Json | null
          id?: string
          last_analysis_date?: string | null
          market_size_estimate?: number | null
          region?: string
          regulatory_factors?: Json | null
          seasonal_patterns?: Json | null
          service_category?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      materials_usage: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string | null
          id: string
          maintenance_request_id: string | null
          material_name: string
          quantity_used: number
          supplier: string | null
          technician_id: string
          tracking_code: string | null
          unit_cost: number | null
          updated_at: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          id?: string
          maintenance_request_id?: string | null
          material_name: string
          quantity_used: number
          supplier?: string | null
          technician_id: string
          tracking_code?: string | null
          unit_cost?: number | null
          updated_at?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          id?: string
          maintenance_request_id?: string | null
          material_name?: string
          quantity_used?: number
          supplier?: string | null
          technician_id?: string
          tracking_code?: string | null
          unit_cost?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "materials_usage_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      message_attachments: {
        Row: {
          created_at: string | null
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          message_id: string | null
        }
        Insert: {
          created_at?: string | null
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          message_id?: string | null
        }
        Update: {
          created_at?: string | null
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          message_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "message_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_participants: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          message_id: string
          participant_id: string
          participant_role: Database["public"]["Enums"]["user_role"]
          participant_type: string
          read_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          message_id: string
          participant_id: string
          participant_role: Database["public"]["Enums"]["user_role"]
          participant_type?: string
          read_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          message_id?: string
          participant_id?: string
          participant_role?: Database["public"]["Enums"]["user_role"]
          participant_type?: string
          read_at?: string | null
        }
        Relationships: []
      }
      message_read_status: {
        Row: {
          id: string
          message_id: string
          read_at: string | null
          user_id: string
        }
        Insert: {
          id?: string
          message_id: string
          read_at?: string | null
          user_id: string
        }
        Update: {
          id?: string
          message_id?: string
          read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_read_status_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "enhanced_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_recipients: {
        Row: {
          created_at: string | null
          id: string
          is_read: boolean | null
          message_id: string | null
          read_at: string | null
          recipient_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message_id?: string | null
          read_at?: string | null
          recipient_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message_id?: string | null
          read_at?: string | null
          recipient_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "message_recipients_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_recipients_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string
          created_at: string | null
          id: string
          priority: Database["public"]["Enums"]["communication_priority"] | null
          sender_id: string | null
          subject: string
          thread_id: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          priority?:
            | Database["public"]["Enums"]["communication_priority"]
            | null
          sender_id?: string | null
          subject: string
          thread_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          priority?:
            | Database["public"]["Enums"]["communication_priority"]
            | null
          sender_id?: string | null
          subject?: string
          thread_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ml_optimization_results: {
        Row: {
          actual_results: Json | null
          algorithm_parameters: Json | null
          approved_by: string | null
          baseline_metrics: Json
          constraints: Json | null
          convergence_status: string | null
          created_at: string | null
          created_by: string | null
          id: string
          implementation_date: string | null
          implementation_status: string | null
          improvement_percentage: number | null
          iterations_count: number | null
          objective_function: string | null
          optimization_algorithm: string
          optimization_confidence: number | null
          optimization_type: string
          optimized_metrics: Json
          processing_time_seconds: number | null
          roi_analysis: Json | null
          target_entity_id: string | null
          target_entity_type: string
          updated_at: string | null
        }
        Insert: {
          actual_results?: Json | null
          algorithm_parameters?: Json | null
          approved_by?: string | null
          baseline_metrics?: Json
          constraints?: Json | null
          convergence_status?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          implementation_date?: string | null
          implementation_status?: string | null
          improvement_percentage?: number | null
          iterations_count?: number | null
          objective_function?: string | null
          optimization_algorithm: string
          optimization_confidence?: number | null
          optimization_type: string
          optimized_metrics?: Json
          processing_time_seconds?: number | null
          roi_analysis?: Json | null
          target_entity_id?: string | null
          target_entity_type: string
          updated_at?: string | null
        }
        Update: {
          actual_results?: Json | null
          algorithm_parameters?: Json | null
          approved_by?: string | null
          baseline_metrics?: Json
          constraints?: Json | null
          convergence_status?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          implementation_date?: string | null
          implementation_status?: string | null
          improvement_percentage?: number | null
          iterations_count?: number | null
          objective_function?: string | null
          optimization_algorithm?: string
          optimization_confidence?: number | null
          optimization_type?: string
          optimized_metrics?: Json
          processing_time_seconds?: number | null
          roi_analysis?: Json | null
          target_entity_id?: string | null
          target_entity_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ml_optimization_results_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ml_optimization_results_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mobile_capabilities: {
        Row: {
          app_version: string | null
          ar_support: boolean | null
          camera_capabilities: Json | null
          created_at: string | null
          device_info: Json | null
          feature_usage_stats: Json | null
          gps_accuracy_meters: number | null
          id: string
          last_sync_at: string | null
          offline_sync_enabled: boolean | null
          os_version: string | null
          performance_metrics: Json | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          app_version?: string | null
          ar_support?: boolean | null
          camera_capabilities?: Json | null
          created_at?: string | null
          device_info?: Json | null
          feature_usage_stats?: Json | null
          gps_accuracy_meters?: number | null
          id?: string
          last_sync_at?: string | null
          offline_sync_enabled?: boolean | null
          os_version?: string | null
          performance_metrics?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          app_version?: string | null
          ar_support?: boolean | null
          camera_capabilities?: Json | null
          created_at?: string | null
          device_info?: Json | null
          feature_usage_stats?: Json | null
          gps_accuracy_meters?: number | null
          id?: string
          last_sync_at?: string | null
          offline_sync_enabled?: boolean | null
          os_version?: string | null
          performance_metrics?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      mobile_device_registry: {
        Row: {
          app_version: string | null
          battery_optimization_settings: Json | null
          capabilities: Json | null
          created_at: string | null
          device_id: string
          device_model: string | null
          device_type: string
          id: string
          is_active: boolean | null
          last_sync_at: string | null
          os_version: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          app_version?: string | null
          battery_optimization_settings?: Json | null
          capabilities?: Json | null
          created_at?: string | null
          device_id: string
          device_model?: string | null
          device_type: string
          id?: string
          is_active?: boolean | null
          last_sync_at?: string | null
          os_version?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          app_version?: string | null
          battery_optimization_settings?: Json | null
          capabilities?: Json | null
          created_at?: string | null
          device_id?: string
          device_model?: string | null
          device_type?: string
          id?: string
          is_active?: boolean | null
          last_sync_at?: string | null
          os_version?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      neighbor_communication_responses: {
        Row: {
          communication_id: string
          content: string
          created_at: string
          id: string
          is_anonymous: boolean | null
          responder_id: string
        }
        Insert: {
          communication_id: string
          content: string
          created_at?: string
          id?: string
          is_anonymous?: boolean | null
          responder_id: string
        }
        Update: {
          communication_id?: string
          content?: string
          created_at?: string
          id?: string
          is_anonymous?: boolean | null
          responder_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "neighbor_communication_responses_communication_id_fkey"
            columns: ["communication_id"]
            isOneToOne: false
            referencedRelation: "neighbor_communications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "neighbor_communication_responses_responder_id_fkey"
            columns: ["responder_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      neighbor_communications: {
        Row: {
          building_id: string | null
          communication_type: string | null
          content: string
          created_at: string
          id: string
          is_anonymous: boolean | null
          property_id: string
          responses_enabled: boolean | null
          sender_id: string
          status: string | null
          target_building_section: string | null
          target_floor: number | null
          title: string
          updated_at: string
        }
        Insert: {
          building_id?: string | null
          communication_type?: string | null
          content: string
          created_at?: string
          id?: string
          is_anonymous?: boolean | null
          property_id: string
          responses_enabled?: boolean | null
          sender_id: string
          status?: string | null
          target_building_section?: string | null
          target_floor?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          building_id?: string | null
          communication_type?: string | null
          content?: string
          created_at?: string
          id?: string
          is_anonymous?: boolean | null
          property_id?: string
          responses_enabled?: boolean | null
          sender_id?: string
          status?: string | null
          target_building_section?: string | null
          target_floor?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "neighbor_communications_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "neighbor_communications_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "neighbor_communications_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          created_at: string | null
          email: boolean | null
          emergency_only: boolean | null
          id: string
          maintenance_updates: boolean | null
          push: boolean | null
          sms: boolean | null
          updated_at: string | null
          user_id: string | null
          vendor_communications: boolean | null
        }
        Insert: {
          created_at?: string | null
          email?: boolean | null
          emergency_only?: boolean | null
          id?: string
          maintenance_updates?: boolean | null
          push?: boolean | null
          sms?: boolean | null
          updated_at?: string | null
          user_id?: string | null
          vendor_communications?: boolean | null
        }
        Update: {
          created_at?: string | null
          email?: boolean | null
          emergency_only?: boolean | null
          id?: string
          maintenance_updates?: boolean | null
          push?: boolean | null
          sms?: boolean | null
          updated_at?: string | null
          user_id?: string | null
          vendor_communications?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      offline_sync_queue: {
        Row: {
          created_at: string | null
          data_size_bytes: number | null
          device_id: string
          error_message: string | null
          id: string
          max_retries: number | null
          payload: Json
          priority_level: number | null
          processed_at: string | null
          related_entity_id: string | null
          related_entity_type: string | null
          retry_count: number | null
          sync_status: string | null
          sync_type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          data_size_bytes?: number | null
          device_id: string
          error_message?: string | null
          id?: string
          max_retries?: number | null
          payload: Json
          priority_level?: number | null
          processed_at?: string | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          retry_count?: number | null
          sync_status?: string | null
          sync_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          data_size_bytes?: number | null
          device_id?: string
          error_message?: string | null
          id?: string
          max_retries?: number | null
          payload?: Json
          priority_level?: number | null
          processed_at?: string | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          retry_count?: number | null
          sync_status?: string | null
          sync_type?: string
          user_id?: string
        }
        Relationships: []
      }
      overtime_tracking: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string | null
          id: string
          is_approved: boolean | null
          overtime_hours: number | null
          overtime_rate: number | null
          regular_hours: number | null
          total_hours: number | null
          updated_at: string | null
          vendor_tech_id: string
          week_start_date: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          overtime_hours?: number | null
          overtime_rate?: number | null
          regular_hours?: number | null
          total_hours?: number | null
          updated_at?: string | null
          vendor_tech_id: string
          week_start_date: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          overtime_hours?: number | null
          overtime_rate?: number | null
          regular_hours?: number | null
          total_hours?: number | null
          updated_at?: string | null
          vendor_tech_id?: string
          week_start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "overtime_tracking_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "overtime_tracking_vendor_tech_id_fkey"
            columns: ["vendor_tech_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      package_deliveries: {
        Row: {
          carrier: string
          created_at: string
          delivered_at: string | null
          delivery_date: string | null
          delivery_location: string | null
          delivery_time: string | null
          id: string
          notes: string | null
          package_size: string | null
          photos: Json | null
          picked_up_at: string | null
          pickup_code: string | null
          property_id: string
          sender_name: string | null
          status: string | null
          tenant_profile_id: string
          tracking_number: string | null
          updated_at: string
        }
        Insert: {
          carrier: string
          created_at?: string
          delivered_at?: string | null
          delivery_date?: string | null
          delivery_location?: string | null
          delivery_time?: string | null
          id?: string
          notes?: string | null
          package_size?: string | null
          photos?: Json | null
          picked_up_at?: string | null
          pickup_code?: string | null
          property_id: string
          sender_name?: string | null
          status?: string | null
          tenant_profile_id: string
          tracking_number?: string | null
          updated_at?: string
        }
        Update: {
          carrier?: string
          created_at?: string
          delivered_at?: string | null
          delivery_date?: string | null
          delivery_location?: string | null
          delivery_time?: string | null
          id?: string
          notes?: string | null
          package_size?: string | null
          photos?: Json | null
          picked_up_at?: string | null
          pickup_code?: string | null
          property_id?: string
          sender_name?: string | null
          status?: string | null
          tenant_profile_id?: string
          tracking_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_deliveries_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_deliveries_tenant_profile_id_fkey"
            columns: ["tenant_profile_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pattern_detection_rules: {
        Row: {
          auto_create_tasks: boolean | null
          conditions: Json
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          notification_settings: Json | null
          rule_name: string
          rule_type: string
          severity_level: string | null
          threshold_values: Json
          updated_at: string | null
        }
        Insert: {
          auto_create_tasks?: boolean | null
          conditions: Json
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          notification_settings?: Json | null
          rule_name: string
          rule_type: string
          severity_level?: string | null
          threshold_values: Json
          updated_at?: string | null
        }
        Update: {
          auto_create_tasks?: boolean | null
          conditions?: Json
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          notification_settings?: Json | null
          rule_name?: string
          rule_type?: string
          severity_level?: string | null
          threshold_values?: Json
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pattern_detection_rules_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_integrations: {
        Row: {
          api_key: string | null
          created_at: string | null
          created_by: string | null
          error_count: number | null
          headers: Json | null
          id: string
          is_active: boolean | null
          last_sync_at: string | null
          name: string
          sync_count: number | null
          type: string
          updated_at: string | null
          webhook_url: string
        }
        Insert: {
          api_key?: string | null
          created_at?: string | null
          created_by?: string | null
          error_count?: number | null
          headers?: Json | null
          id?: string
          is_active?: boolean | null
          last_sync_at?: string | null
          name: string
          sync_count?: number | null
          type: string
          updated_at?: string | null
          webhook_url: string
        }
        Update: {
          api_key?: string | null
          created_at?: string | null
          created_by?: string | null
          error_count?: number | null
          headers?: Json | null
          id?: string
          is_active?: boolean | null
          last_sync_at?: string | null
          name?: string
          sync_count?: number | null
          type?: string
          updated_at?: string | null
          webhook_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "platform_integrations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      predictive_claims_models: {
        Row: {
          confidence_level: number | null
          created_at: string | null
          environmental_factors: Json | null
          id: string
          last_updated: string | null
          maintenance_factors: Json | null
          model_version: string | null
          prediction_30_day: Json | null
          prediction_60_day: Json | null
          prediction_90_day: Json | null
          prediction_annual: Json | null
          property_id: string
          risk_factors: Json | null
          seasonal_adjustments: Json | null
        }
        Insert: {
          confidence_level?: number | null
          created_at?: string | null
          environmental_factors?: Json | null
          id?: string
          last_updated?: string | null
          maintenance_factors?: Json | null
          model_version?: string | null
          prediction_30_day?: Json | null
          prediction_60_day?: Json | null
          prediction_90_day?: Json | null
          prediction_annual?: Json | null
          property_id: string
          risk_factors?: Json | null
          seasonal_adjustments?: Json | null
        }
        Update: {
          confidence_level?: number | null
          created_at?: string | null
          environmental_factors?: Json | null
          id?: string
          last_updated?: string | null
          maintenance_factors?: Json | null
          model_version?: string | null
          prediction_30_day?: Json | null
          prediction_60_day?: Json | null
          prediction_90_day?: Json | null
          prediction_annual?: Json | null
          property_id?: string
          risk_factors?: Json | null
          seasonal_adjustments?: Json | null
        }
        Relationships: []
      }
      predictive_insights: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          actual_outcome: Json | null
          confidence_score: number
          created_at: string | null
          data_sources: string[] | null
          description: string
          expires_at: string | null
          id: string
          implemented_at: string | null
          insight_type: string
          potential_cost_impact: number | null
          potential_savings: number | null
          property_id: string | null
          recommended_actions: Json | null
          severity: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          actual_outcome?: Json | null
          confidence_score: number
          created_at?: string | null
          data_sources?: string[] | null
          description: string
          expires_at?: string | null
          id?: string
          implemented_at?: string | null
          insight_type: string
          potential_cost_impact?: number | null
          potential_savings?: number | null
          property_id?: string | null
          recommended_actions?: Json | null
          severity?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          actual_outcome?: Json | null
          confidence_score?: number
          created_at?: string | null
          data_sources?: string[] | null
          description?: string
          expires_at?: string | null
          id?: string
          implemented_at?: string | null
          insight_type?: string
          potential_cost_impact?: number | null
          potential_savings?: number | null
          property_id?: string | null
          recommended_actions?: Json | null
          severity?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "predictive_insights_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      predictive_maintenance_schedules: {
        Row: {
          actual_cost: number | null
          actual_duration_hours: number | null
          ai_model_id: string | null
          completed_date: string | null
          created_at: string | null
          created_by_ai: boolean | null
          equipment_id: string
          equipment_type: string
          estimated_cost: number | null
          estimated_duration_hours: number | null
          feedback_rating: number | null
          id: string
          maintenance_type: string
          predicted_failure_date: string | null
          prediction_confidence: number | null
          priority_score: number | null
          property_id: string | null
          recommended_actions: Json | null
          recommended_maintenance_date: string
          risk_assessment: Json | null
          schedule_status: string | null
          scheduled_date: string | null
          updated_at: string | null
        }
        Insert: {
          actual_cost?: number | null
          actual_duration_hours?: number | null
          ai_model_id?: string | null
          completed_date?: string | null
          created_at?: string | null
          created_by_ai?: boolean | null
          equipment_id: string
          equipment_type: string
          estimated_cost?: number | null
          estimated_duration_hours?: number | null
          feedback_rating?: number | null
          id?: string
          maintenance_type: string
          predicted_failure_date?: string | null
          prediction_confidence?: number | null
          priority_score?: number | null
          property_id?: string | null
          recommended_actions?: Json | null
          recommended_maintenance_date: string
          risk_assessment?: Json | null
          schedule_status?: string | null
          scheduled_date?: string | null
          updated_at?: string | null
        }
        Update: {
          actual_cost?: number | null
          actual_duration_hours?: number | null
          ai_model_id?: string | null
          completed_date?: string | null
          created_at?: string | null
          created_by_ai?: boolean | null
          equipment_id?: string
          equipment_type?: string
          estimated_cost?: number | null
          estimated_duration_hours?: number | null
          feedback_rating?: number | null
          id?: string
          maintenance_type?: string
          predicted_failure_date?: string | null
          prediction_confidence?: number | null
          priority_score?: number | null
          property_id?: string | null
          recommended_actions?: Json | null
          recommended_maintenance_date?: string
          risk_assessment?: Json | null
          schedule_status?: string | null
          scheduled_date?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "predictive_maintenance_schedules_ai_model_id_fkey"
            columns: ["ai_model_id"]
            isOneToOne: false
            referencedRelation: "ai_decision_models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "predictive_maintenance_schedules_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          company_id: string | null
          created_at: string | null
          email: string
          id: string
          is_active: boolean | null
          last_login: string | null
          name: string
          phone: string | null
          preferred_language: Database["public"]["Enums"]["language_code"]
          role: Database["public"]["Enums"]["user_role"]
          unit_number: string | null
          updated_at: string | null
        }
        Insert: {
          company_id?: string | null
          created_at?: string | null
          email: string
          id: string
          is_active?: boolean | null
          last_login?: string | null
          name: string
          phone?: string | null
          preferred_language?: Database["public"]["Enums"]["language_code"]
          role?: Database["public"]["Enums"]["user_role"]
          unit_number?: string | null
          updated_at?: string | null
        }
        Update: {
          company_id?: string | null
          created_at?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          last_login?: string | null
          name?: string
          phone?: string | null
          preferred_language?: Database["public"]["Enums"]["language_code"]
          role?: Database["public"]["Enums"]["user_role"]
          unit_number?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      profit_optimization_sessions: {
        Row: {
          ai_algorithm_version: string | null
          created_at: string | null
          current_metrics: Json | null
          id: string
          implementation_status: string | null
          optimization_goals: Json | null
          projected_impact: Json | null
          recommended_changes: Json | null
          session_results: Json | null
          session_type: string | null
          updated_at: string | null
          vendor_id: string | null
        }
        Insert: {
          ai_algorithm_version?: string | null
          created_at?: string | null
          current_metrics?: Json | null
          id?: string
          implementation_status?: string | null
          optimization_goals?: Json | null
          projected_impact?: Json | null
          recommended_changes?: Json | null
          session_results?: Json | null
          session_type?: string | null
          updated_at?: string | null
          vendor_id?: string | null
        }
        Update: {
          ai_algorithm_version?: string | null
          created_at?: string | null
          current_metrics?: Json | null
          id?: string
          implementation_status?: string | null
          optimization_goals?: Json | null
          projected_impact?: Json | null
          recommended_changes?: Json | null
          session_results?: Json | null
          session_type?: string | null
          updated_at?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profit_optimization_sessions_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      properties: {
        Row: {
          address: string
          building_amenities: Json | null
          building_id: string | null
          community_features: Json | null
          created_at: string | null
          id: string
          name: string
          property_type: string | null
          status: Database["public"]["Enums"]["property_status"]
          type: Database["public"]["Enums"]["property_type"]
          units: number | null
          updated_at: string | null
        }
        Insert: {
          address: string
          building_amenities?: Json | null
          building_id?: string | null
          community_features?: Json | null
          created_at?: string | null
          id?: string
          name: string
          property_type?: string | null
          status?: Database["public"]["Enums"]["property_status"]
          type?: Database["public"]["Enums"]["property_type"]
          units?: number | null
          updated_at?: string | null
        }
        Update: {
          address?: string
          building_amenities?: Json | null
          building_id?: string | null
          community_features?: Json | null
          created_at?: string | null
          id?: string
          name?: string
          property_type?: string | null
          status?: Database["public"]["Enums"]["property_status"]
          type?: Database["public"]["Enums"]["property_type"]
          units?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      property_access_codes: {
        Row: {
          access_type: string
          access_value: string
          created_at: string | null
          id: string
          instructions: string | null
          is_active: boolean | null
          location_description: string | null
          property_id: string
          updated_at: string | null
        }
        Insert: {
          access_type: string
          access_value: string
          created_at?: string | null
          id?: string
          instructions?: string | null
          is_active?: boolean | null
          location_description?: string | null
          property_id: string
          updated_at?: string | null
        }
        Update: {
          access_type?: string
          access_value?: string
          created_at?: string | null
          id?: string
          instructions?: string | null
          is_active?: boolean | null
          location_description?: string | null
          property_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      property_assignments: {
        Row: {
          created_at: string | null
          id: string
          property_id: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          property_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          property_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "property_assignments_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_assignments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      property_management_companies: {
        Row: {
          company_email: string | null
          company_name: string
          created_at: string | null
          feature_config: Json | null
          id: string
          is_active: boolean | null
          subscription_tier: string | null
          tenant_app_branding: Json | null
          updated_at: string | null
        }
        Insert: {
          company_email?: string | null
          company_name: string
          created_at?: string | null
          feature_config?: Json | null
          id?: string
          is_active?: boolean | null
          subscription_tier?: string | null
          tenant_app_branding?: Json | null
          updated_at?: string | null
        }
        Update: {
          company_email?: string | null
          company_name?: string
          created_at?: string | null
          feature_config?: Json | null
          id?: string
          is_active?: boolean | null
          subscription_tier?: string | null
          tenant_app_branding?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      property_risk_scores: {
        Row: {
          compliance_risk: number | null
          confidence_level: number | null
          id: string
          last_updated: string | null
          location_risk: number | null
          maintenance_risk: number | null
          market_risk: number | null
          property_id: string | null
          risk_score: number
          structural_risk: number | null
        }
        Insert: {
          compliance_risk?: number | null
          confidence_level?: number | null
          id?: string
          last_updated?: string | null
          location_risk?: number | null
          maintenance_risk?: number | null
          market_risk?: number | null
          property_id?: string | null
          risk_score: number
          structural_risk?: number | null
        }
        Update: {
          compliance_risk?: number | null
          confidence_level?: number | null
          id?: string
          last_updated?: string | null
          location_risk?: number | null
          maintenance_risk?: number | null
          market_risk?: number | null
          property_id?: string | null
          risk_score?: number
          structural_risk?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "property_risk_scores_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_weather_alerts: {
        Row: {
          alert_id: string
          alert_type: string
          certainty: string | null
          created_at: string
          description: string | null
          effective_at: string | null
          expires_at: string | null
          id: string
          is_active: boolean | null
          property_id: string
          severity: string
          title: string
          updated_at: string
          urgency: string | null
        }
        Insert: {
          alert_id: string
          alert_type: string
          certainty?: string | null
          created_at?: string
          description?: string | null
          effective_at?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          property_id: string
          severity: string
          title: string
          updated_at?: string
          urgency?: string | null
        }
        Update: {
          alert_id?: string
          alert_type?: string
          certainty?: string | null
          created_at?: string
          description?: string | null
          effective_at?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          property_id?: string
          severity?: string
          title?: string
          updated_at?: string
          urgency?: string | null
        }
        Relationships: []
      }
      property_weather_data: {
        Row: {
          conditions: string | null
          created_at: string
          humidity: number | null
          id: string
          precipitation: number | null
          pressure: number | null
          property_id: string
          recorded_at: string
          temperature: number | null
          updated_at: string
          wind_direction: number | null
          wind_speed: number | null
        }
        Insert: {
          conditions?: string | null
          created_at?: string
          humidity?: number | null
          id?: string
          precipitation?: number | null
          pressure?: number | null
          property_id: string
          recorded_at?: string
          temperature?: number | null
          updated_at?: string
          wind_direction?: number | null
          wind_speed?: number | null
        }
        Update: {
          conditions?: string | null
          created_at?: string
          humidity?: number | null
          id?: string
          precipitation?: number | null
          pressure?: number | null
          property_id?: string
          recorded_at?: string
          temperature?: number | null
          updated_at?: string
          wind_direction?: number | null
          wind_speed?: number | null
        }
        Relationships: []
      }
      resource_allocation_analytics: {
        Row: {
          analysis_date: string
          bottleneck_analysis: Json | null
          cost_per_completion: number | null
          created_at: string | null
          efficiency_scores: Json | null
          id: string
          optimization_recommendations: Json | null
          productivity_metrics: Json | null
          seasonal_adjustments: Json | null
          team_utilization_rates: Json | null
          updated_at: string | null
          workload_distribution: Json | null
        }
        Insert: {
          analysis_date: string
          bottleneck_analysis?: Json | null
          cost_per_completion?: number | null
          created_at?: string | null
          efficiency_scores?: Json | null
          id?: string
          optimization_recommendations?: Json | null
          productivity_metrics?: Json | null
          seasonal_adjustments?: Json | null
          team_utilization_rates?: Json | null
          updated_at?: string | null
          workload_distribution?: Json | null
        }
        Update: {
          analysis_date?: string
          bottleneck_analysis?: Json | null
          cost_per_completion?: number | null
          created_at?: string | null
          efficiency_scores?: Json | null
          id?: string
          optimization_recommendations?: Json | null
          productivity_metrics?: Json | null
          seasonal_adjustments?: Json | null
          team_utilization_rates?: Json | null
          updated_at?: string | null
          workload_distribution?: Json | null
        }
        Relationships: []
      }
      risk_alerts: {
        Row: {
          acknowledged: boolean | null
          acknowledged_at: string | null
          acknowledged_by: string | null
          alert_type: string
          created_at: string | null
          id: string
          impact: string | null
          message: string
          property_id: string | null
          severity: Database["public"]["Enums"]["alert_severity"]
        }
        Insert: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type: string
          created_at?: string | null
          id?: string
          impact?: string | null
          message: string
          property_id?: string | null
          severity: Database["public"]["Enums"]["alert_severity"]
        }
        Update: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type?: string
          created_at?: string | null
          id?: string
          impact?: string | null
          message?: string
          property_id?: string | null
          severity?: Database["public"]["Enums"]["alert_severity"]
        }
        Relationships: [
          {
            foreignKeyName: "risk_alerts_acknowledged_by_fkey"
            columns: ["acknowledged_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "risk_alerts_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      risk_factors: {
        Row: {
          created_at: string | null
          description: string
          estimated_cost: number | null
          id: string
          impact: number | null
          property_id: string | null
          remediation: string | null
          severity: string
          type: string
        }
        Insert: {
          created_at?: string | null
          description: string
          estimated_cost?: number | null
          id?: string
          impact?: number | null
          property_id?: string | null
          remediation?: string | null
          severity: string
          type: string
        }
        Update: {
          created_at?: string | null
          description?: string
          estimated_cost?: number | null
          id?: string
          impact?: number | null
          property_id?: string | null
          remediation?: string | null
          severity?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "risk_factors_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      risk_mitigation_plans: {
        Row: {
          ai_confidence_score: number | null
          assigned_to: string | null
          created_at: string | null
          estimated_cost: number | null
          estimated_premium_savings: number | null
          estimated_score_improvement: number | null
          generated_by_ai: boolean | null
          id: string
          implementation_timeline: string | null
          priority_score: number
          property_id: string
          recommendation_description: string
          recommendation_title: string
          risk_category: string
          status: string | null
          supporting_data: Json | null
          updated_at: string | null
        }
        Insert: {
          ai_confidence_score?: number | null
          assigned_to?: string | null
          created_at?: string | null
          estimated_cost?: number | null
          estimated_premium_savings?: number | null
          estimated_score_improvement?: number | null
          generated_by_ai?: boolean | null
          id?: string
          implementation_timeline?: string | null
          priority_score: number
          property_id: string
          recommendation_description: string
          recommendation_title: string
          risk_category: string
          status?: string | null
          supporting_data?: Json | null
          updated_at?: string | null
        }
        Update: {
          ai_confidence_score?: number | null
          assigned_to?: string | null
          created_at?: string | null
          estimated_cost?: number | null
          estimated_premium_savings?: number | null
          estimated_score_improvement?: number | null
          generated_by_ai?: boolean | null
          id?: string
          implementation_timeline?: string | null
          priority_score?: number
          property_id?: string
          recommendation_description?: string
          recommendation_title?: string
          risk_category?: string
          status?: string | null
          supporting_data?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      risk_score_history: {
        Row: {
          created_at: string | null
          id: string
          property_id: string | null
          risk_score: number
          trigger_event: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          property_id?: string | null
          risk_score: number
          trigger_event?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          property_id?: string | null
          risk_score?: number
          trigger_event?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "risk_score_history_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      seasonal_maintenance_patterns: {
        Row: {
          cost_patterns: Json | null
          created_at: string | null
          equipment_type: string
          failure_patterns: Json | null
          id: string
          maintenance_frequency: number | null
          optimal_timing: Json | null
          property_id: string | null
          recommended_schedule: Json | null
          season: string
          updated_at: string | null
          weather_correlations: Json | null
        }
        Insert: {
          cost_patterns?: Json | null
          created_at?: string | null
          equipment_type: string
          failure_patterns?: Json | null
          id?: string
          maintenance_frequency?: number | null
          optimal_timing?: Json | null
          property_id?: string | null
          recommended_schedule?: Json | null
          season: string
          updated_at?: string | null
          weather_correlations?: Json | null
        }
        Update: {
          cost_patterns?: Json | null
          created_at?: string | null
          equipment_type?: string
          failure_patterns?: Json | null
          id?: string
          maintenance_frequency?: number | null
          optimal_timing?: Json | null
          property_id?: string | null
          recommended_schedule?: Json | null
          season?: string
          updated_at?: string | null
          weather_correlations?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "seasonal_maintenance_patterns_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      seasonal_maintenance_schedules: {
        Row: {
          auto_schedule: boolean | null
          category: string
          created_at: string
          estimated_cost: number | null
          estimated_duration_hours: number | null
          frequency: string | null
          id: string
          last_completed: string | null
          next_due_date: string | null
          priority: string | null
          property_id: string
          reminder_days_before: number | null
          season: string
          task_description: string | null
          task_name: string
          updated_at: string
          vendor_requirements: Json | null
        }
        Insert: {
          auto_schedule?: boolean | null
          category: string
          created_at?: string
          estimated_cost?: number | null
          estimated_duration_hours?: number | null
          frequency?: string | null
          id?: string
          last_completed?: string | null
          next_due_date?: string | null
          priority?: string | null
          property_id: string
          reminder_days_before?: number | null
          season: string
          task_description?: string | null
          task_name: string
          updated_at?: string
          vendor_requirements?: Json | null
        }
        Update: {
          auto_schedule?: boolean | null
          category?: string
          created_at?: string
          estimated_cost?: number | null
          estimated_duration_hours?: number | null
          frequency?: string | null
          id?: string
          last_completed?: string | null
          next_due_date?: string | null
          priority?: string | null
          property_id?: string
          reminder_days_before?: number | null
          season?: string
          task_description?: string | null
          task_name?: string
          updated_at?: string
          vendor_requirements?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "seasonal_maintenance_schedules_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      security_session_audit_log: {
        Row: {
          created_at: string
          event_data: Json | null
          event_type: string
          id: string
          property_id: string | null
          session_id: string | null
          user_id: string | null
          user_role: string | null
        }
        Insert: {
          created_at?: string
          event_data?: Json | null
          event_type: string
          id?: string
          property_id?: string | null
          session_id?: string | null
          user_id?: string | null
          user_role?: string | null
        }
        Update: {
          created_at?: string
          event_data?: Json | null
          event_type?: string
          id?: string
          property_id?: string | null
          session_id?: string | null
          user_id?: string | null
          user_role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "security_session_audit_log_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "security_session_audit_log_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "virtual_name_tag_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      security_session_overrides: {
        Row: {
          created_at: string
          id: string
          manager_id: string | null
          metadata: Json | null
          override_type: string
          reason: string
          session_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          manager_id?: string | null
          metadata?: Json | null
          override_type: string
          reason: string
          session_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          manager_id?: string | null
          metadata?: Json | null
          override_type?: string
          reason?: string
          session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "security_session_overrides_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "virtual_name_tag_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      security_verification_attempts: {
        Row: {
          attempt_type: string
          created_at: string
          device_fingerprint: Json | null
          failure_reason: string | null
          id: string
          ip_address: string | null
          is_successful: boolean
          location_data: Json | null
          session_id: string | null
          suspicious_activity_flags: Json | null
          verification_code_entered: string | null
        }
        Insert: {
          attempt_type: string
          created_at?: string
          device_fingerprint?: Json | null
          failure_reason?: string | null
          id?: string
          ip_address?: string | null
          is_successful?: boolean
          location_data?: Json | null
          session_id?: string | null
          suspicious_activity_flags?: Json | null
          verification_code_entered?: string | null
        }
        Update: {
          attempt_type?: string
          created_at?: string
          device_fingerprint?: Json | null
          failure_reason?: string | null
          id?: string
          ip_address?: string | null
          is_successful?: boolean
          location_data?: Json | null
          session_id?: string | null
          suspicious_activity_flags?: Json | null
          verification_code_entered?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "security_verification_attempts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "virtual_name_tag_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_home_devices: {
        Row: {
          api_credentials: Json | null
          capabilities: Json | null
          created_at: string | null
          current_state: Json | null
          device_id: string
          device_name: string
          device_type: string
          firmware_version: string | null
          hub_id: string | null
          id: string
          integration_status: string | null
          is_online: boolean | null
          last_communication_at: string | null
          location: string | null
          manufacturer: string | null
          metadata: Json | null
          model: string | null
          property_id: string | null
          protocol: string | null
          updated_at: string | null
        }
        Insert: {
          api_credentials?: Json | null
          capabilities?: Json | null
          created_at?: string | null
          current_state?: Json | null
          device_id: string
          device_name: string
          device_type: string
          firmware_version?: string | null
          hub_id?: string | null
          id?: string
          integration_status?: string | null
          is_online?: boolean | null
          last_communication_at?: string | null
          location?: string | null
          manufacturer?: string | null
          metadata?: Json | null
          model?: string | null
          property_id?: string | null
          protocol?: string | null
          updated_at?: string | null
        }
        Update: {
          api_credentials?: Json | null
          capabilities?: Json | null
          created_at?: string | null
          current_state?: Json | null
          device_id?: string
          device_name?: string
          device_type?: string
          firmware_version?: string | null
          hub_id?: string | null
          id?: string
          integration_status?: string | null
          is_online?: boolean | null
          last_communication_at?: string | null
          location?: string | null
          manufacturer?: string | null
          metadata?: Json | null
          model?: string | null
          property_id?: string | null
          protocol?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "smart_home_devices_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      stakeholder_dashboards: {
        Row: {
          created_at: string | null
          dashboard_config: Json | null
          data_access_permissions: Json | null
          id: string
          insurance_company_id: string | null
          notification_settings: Json | null
          property_access_level: string | null
          stakeholder_type: string
          updated_at: string | null
          user_id: string
          widget_preferences: Json | null
        }
        Insert: {
          created_at?: string | null
          dashboard_config?: Json | null
          data_access_permissions?: Json | null
          id?: string
          insurance_company_id?: string | null
          notification_settings?: Json | null
          property_access_level?: string | null
          stakeholder_type: string
          updated_at?: string | null
          user_id: string
          widget_preferences?: Json | null
        }
        Update: {
          created_at?: string | null
          dashboard_config?: Json | null
          data_access_permissions?: Json | null
          id?: string
          insurance_company_id?: string | null
          notification_settings?: Json | null
          property_access_level?: string | null
          stakeholder_type?: string
          updated_at?: string | null
          user_id?: string
          widget_preferences?: Json | null
        }
        Relationships: []
      }
      team_assignments: {
        Row: {
          actual_duration: unknown | null
          assigned_at: string | null
          assignment_method: string | null
          completed_at: string | null
          estimated_duration: unknown | null
          id: string
          maintenance_request_id: string | null
          notes: string | null
          priority_override: boolean | null
          started_at: string | null
          team_member_id: string | null
        }
        Insert: {
          actual_duration?: unknown | null
          assigned_at?: string | null
          assignment_method?: string | null
          completed_at?: string | null
          estimated_duration?: unknown | null
          id?: string
          maintenance_request_id?: string | null
          notes?: string | null
          priority_override?: boolean | null
          started_at?: string | null
          team_member_id?: string | null
        }
        Update: {
          actual_duration?: unknown | null
          assigned_at?: string | null
          assignment_method?: string | null
          completed_at?: string | null
          estimated_duration?: unknown | null
          id?: string
          maintenance_request_id?: string | null
          notes?: string | null
          priority_override?: boolean | null
          started_at?: string | null
          team_member_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_assignments_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_assignments_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "maintenance_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_locations: {
        Row: {
          accuracy: number | null
          created_at: string | null
          heading: number | null
          id: string
          job_id: string | null
          latitude: number
          location_type: string | null
          longitude: number
          speed: number | null
          team_member_id: string | null
        }
        Insert: {
          accuracy?: number | null
          created_at?: string | null
          heading?: number | null
          id?: string
          job_id?: string | null
          latitude: number
          location_type?: string | null
          longitude: number
          speed?: number | null
          team_member_id?: string | null
        }
        Update: {
          accuracy?: number | null
          created_at?: string | null
          heading?: number | null
          id?: string
          job_id?: string | null
          latitude?: number
          location_type?: string | null
          longitude?: number
          speed?: number | null
          team_member_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_locations_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "maintenance_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_performance_metrics: {
        Row: {
          avg_completion_time: unknown | null
          avg_response_time: unknown | null
          created_at: string | null
          customer_satisfaction_avg: number | null
          efficiency_score: number | null
          first_time_fix_rate: number | null
          id: string
          insite22_score: number | null
          jobs_completed: number | null
          overtime_hours: number | null
          period_end: string
          period_start: string
          safety_incidents: number | null
          team_member_id: string | null
          training_hours: number | null
          updated_at: string | null
        }
        Insert: {
          avg_completion_time?: unknown | null
          avg_response_time?: unknown | null
          created_at?: string | null
          customer_satisfaction_avg?: number | null
          efficiency_score?: number | null
          first_time_fix_rate?: number | null
          id?: string
          insite22_score?: number | null
          jobs_completed?: number | null
          overtime_hours?: number | null
          period_end: string
          period_start: string
          safety_incidents?: number | null
          team_member_id?: string | null
          training_hours?: number | null
          updated_at?: string | null
        }
        Update: {
          avg_completion_time?: unknown | null
          avg_response_time?: unknown | null
          created_at?: string | null
          customer_satisfaction_avg?: number | null
          efficiency_score?: number | null
          first_time_fix_rate?: number | null
          id?: string
          insite22_score?: number | null
          jobs_completed?: number | null
          overtime_hours?: number | null
          period_end?: string
          period_start?: string
          safety_incidents?: number | null
          team_member_id?: string | null
          training_hours?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_performance_metrics_team_member_id_fkey"
            columns: ["team_member_id"]
            isOneToOne: false
            referencedRelation: "maintenance_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      technician_etas: {
        Row: {
          created_at: string
          distance_miles: number | null
          estimated_arrival: string
          id: string
          last_updated: string
          maintenance_request_id: string
          technician_id: string
        }
        Insert: {
          created_at?: string
          distance_miles?: number | null
          estimated_arrival: string
          id?: string
          last_updated?: string
          maintenance_request_id: string
          technician_id: string
        }
        Update: {
          created_at?: string
          distance_miles?: number | null
          estimated_arrival?: string
          id?: string
          last_updated?: string
          maintenance_request_id?: string
          technician_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "technician_etas_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      technician_locations: {
        Row: {
          accuracy: number | null
          bearing: number | null
          created_at: string
          id: string
          is_active: boolean
          latitude: number
          longitude: number
          maintenance_request_id: string | null
          speed: number | null
          technician_id: string
          timestamp: string
        }
        Insert: {
          accuracy?: number | null
          bearing?: number | null
          created_at?: string
          id?: string
          is_active?: boolean
          latitude: number
          longitude: number
          maintenance_request_id?: string | null
          speed?: number | null
          technician_id: string
          timestamp?: string
        }
        Update: {
          accuracy?: number | null
          bearing?: number | null
          created_at?: string
          id?: string
          is_active?: boolean
          latitude?: number
          longitude?: number
          maintenance_request_id?: string | null
          speed?: number | null
          technician_id?: string
          timestamp?: string
        }
        Relationships: [
          {
            foreignKeyName: "technician_locations_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_app_configs: {
        Row: {
          app_name: string | null
          created_at: string | null
          custom_branding: Json | null
          enabled_features: Json | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          pm_company_id: string | null
          primary_color: string | null
          property_type: string | null
          secondary_color: string | null
          updated_at: string | null
        }
        Insert: {
          app_name?: string | null
          created_at?: string | null
          custom_branding?: Json | null
          enabled_features?: Json | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          pm_company_id?: string | null
          primary_color?: string | null
          property_type?: string | null
          secondary_color?: string | null
          updated_at?: string | null
        }
        Update: {
          app_name?: string | null
          created_at?: string | null
          custom_branding?: Json | null
          enabled_features?: Json | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          pm_company_id?: string | null
          primary_color?: string | null
          property_type?: string | null
          secondary_color?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenant_app_configs_pm_company_id_fkey"
            columns: ["pm_company_id"]
            isOneToOne: false
            referencedRelation: "property_management_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_communications: {
        Row: {
          content: string | null
          created_at: string | null
          id: string
          maintenance_request_id: string | null
          media_url: string | null
          message_type: string | null
          read_at: string | null
          sender_id: string | null
          sender_type: string
          tenant_profile_id: string | null
        }
        Insert: {
          content?: string | null
          created_at?: string | null
          id?: string
          maintenance_request_id?: string | null
          media_url?: string | null
          message_type?: string | null
          read_at?: string | null
          sender_id?: string | null
          sender_type: string
          tenant_profile_id?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          id?: string
          maintenance_request_id?: string | null
          media_url?: string | null
          message_type?: string | null
          read_at?: string | null
          sender_id?: string | null
          sender_type?: string
          tenant_profile_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenant_communications_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_communications_tenant_profile_id_fkey"
            columns: ["tenant_profile_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_message_reads: {
        Row: {
          id: string
          message_id: string
          read_at: string | null
          tenant_id: string
        }
        Insert: {
          id?: string
          message_id: string
          read_at?: string | null
          tenant_id: string
        }
        Update: {
          id?: string
          message_id?: string
          read_at?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_message_reads_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "tenant_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_message_reads_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_messages: {
        Row: {
          action_url: string | null
          created_at: string | null
          created_by: string | null
          expires_at: string | null
          id: string
          image_url: string | null
          message: string
          pm_company_id: string | null
          priority: string | null
          property_id: string | null
          title: string
          type: string
        }
        Insert: {
          action_url?: string | null
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          image_url?: string | null
          message: string
          pm_company_id?: string | null
          priority?: string | null
          property_id?: string | null
          title: string
          type: string
        }
        Update: {
          action_url?: string | null
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          image_url?: string | null
          message?: string
          pm_company_id?: string | null
          priority?: string | null
          property_id?: string | null
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_messages_pm_company_id_fkey"
            columns: ["pm_company_id"]
            isOneToOne: false
            referencedRelation: "property_management_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_messages_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_profiles: {
        Row: {
          created_at: string | null
          emergency_contacts: Json | null
          id: string
          is_active: boolean | null
          lease_end_date: string | null
          lease_start_date: string | null
          pm_company_id: string | null
          preferences: Json | null
          property_id: string | null
          tenant_code: string | null
          unit_number: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          emergency_contacts?: Json | null
          id?: string
          is_active?: boolean | null
          lease_end_date?: string | null
          lease_start_date?: string | null
          pm_company_id?: string | null
          preferences?: Json | null
          property_id?: string | null
          tenant_code?: string | null
          unit_number?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          emergency_contacts?: Json | null
          id?: string
          is_active?: boolean | null
          lease_end_date?: string | null
          lease_start_date?: string | null
          pm_company_id?: string | null
          preferences?: Json | null
          property_id?: string | null
          tenant_code?: string | null
          unit_number?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenant_profiles_pm_company_id_fkey"
            columns: ["pm_company_id"]
            isOneToOne: false
            referencedRelation: "property_management_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_profiles_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_satisfaction_analytics: {
        Row: {
          analysis_date: string
          communication_satisfaction_score: number | null
          created_at: string | null
          factors_analysis: Json | null
          id: string
          improvement_recommendations: string[] | null
          maintenance_response_correlation: number | null
          overall_satisfaction_score: number | null
          property_id: string | null
          resolution_time_correlation: number | null
          trend_direction: string | null
          updated_at: string | null
        }
        Insert: {
          analysis_date: string
          communication_satisfaction_score?: number | null
          created_at?: string | null
          factors_analysis?: Json | null
          id?: string
          improvement_recommendations?: string[] | null
          maintenance_response_correlation?: number | null
          overall_satisfaction_score?: number | null
          property_id?: string | null
          resolution_time_correlation?: number | null
          trend_direction?: string | null
          updated_at?: string | null
        }
        Update: {
          analysis_date?: string
          communication_satisfaction_score?: number | null
          created_at?: string | null
          factors_analysis?: Json | null
          id?: string
          improvement_recommendations?: string[] | null
          maintenance_response_correlation?: number | null
          overall_satisfaction_score?: number | null
          property_id?: string | null
          resolution_time_correlation?: number | null
          trend_direction?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenant_satisfaction_analytics_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_technician_tracking: {
        Row: {
          arrival_notification_sent: boolean | null
          created_at: string | null
          current_location: Json | null
          estimated_arrival: string | null
          id: string
          is_visible_to_tenant: boolean | null
          maintenance_request_id: string | null
          status: string | null
          technician_id: string | null
          updated_at: string | null
          vendor_company_id: string | null
        }
        Insert: {
          arrival_notification_sent?: boolean | null
          created_at?: string | null
          current_location?: Json | null
          estimated_arrival?: string | null
          id?: string
          is_visible_to_tenant?: boolean | null
          maintenance_request_id?: string | null
          status?: string | null
          technician_id?: string | null
          updated_at?: string | null
          vendor_company_id?: string | null
        }
        Update: {
          arrival_notification_sent?: boolean | null
          created_at?: string | null
          current_location?: Json | null
          estimated_arrival?: string | null
          id?: string
          is_visible_to_tenant?: boolean | null
          maintenance_request_id?: string | null
          status?: string | null
          technician_id?: string | null
          updated_at?: string | null
          vendor_company_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tenant_technician_tracking_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_technician_tracking_vendor_company_id_fkey"
            columns: ["vendor_company_id"]
            isOneToOne: false
            referencedRelation: "vendorshield_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      time_tracking_ai_alerts: {
        Row: {
          acknowledged_at: string | null
          alert_message: string
          alert_type: string
          created_at: string | null
          id: string
          is_acknowledged: boolean | null
          metadata: Json | null
          severity: string | null
          vendor_tech_id: string
        }
        Insert: {
          acknowledged_at?: string | null
          alert_message: string
          alert_type: string
          created_at?: string | null
          id?: string
          is_acknowledged?: boolean | null
          metadata?: Json | null
          severity?: string | null
          vendor_tech_id: string
        }
        Update: {
          acknowledged_at?: string | null
          alert_message?: string
          alert_type?: string
          created_at?: string | null
          id?: string
          is_acknowledged?: boolean | null
          metadata?: Json | null
          severity?: string | null
          vendor_tech_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_tracking_ai_alerts_vendor_tech_id_fkey"
            columns: ["vendor_tech_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      twilio_conversations: {
        Row: {
          created_at: string | null
          id: string
          metadata: Json | null
          participant_email: string | null
          participant_name: string | null
          participant_phone: string | null
          participant_whatsapp: string | null
          property_id: string | null
          status: string | null
          twilio_conversation_sid: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          metadata?: Json | null
          participant_email?: string | null
          participant_name?: string | null
          participant_phone?: string | null
          participant_whatsapp?: string | null
          property_id?: string | null
          status?: string | null
          twilio_conversation_sid: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          metadata?: Json | null
          participant_email?: string | null
          participant_name?: string | null
          participant_phone?: string | null
          participant_whatsapp?: string | null
          property_id?: string | null
          status?: string | null
          twilio_conversation_sid?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "twilio_conversations_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["user_role"]
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      utility_monitoring: {
        Row: {
          account_number: string | null
          amount_due: number | null
          auto_pay_enabled: boolean | null
          billing_cycle_end: string | null
          billing_cycle_start: string | null
          created_at: string
          due_date: string | null
          id: string
          meter_reading: number | null
          payment_status: string | null
          property_id: string
          provider_name: string | null
          reading_date: string | null
          tenant_profile_id: string | null
          updated_at: string
          usage_alerts_enabled: boolean | null
          usage_threshold: number | null
          utility_type: string
        }
        Insert: {
          account_number?: string | null
          amount_due?: number | null
          auto_pay_enabled?: boolean | null
          billing_cycle_end?: string | null
          billing_cycle_start?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          meter_reading?: number | null
          payment_status?: string | null
          property_id: string
          provider_name?: string | null
          reading_date?: string | null
          tenant_profile_id?: string | null
          updated_at?: string
          usage_alerts_enabled?: boolean | null
          usage_threshold?: number | null
          utility_type: string
        }
        Update: {
          account_number?: string | null
          amount_due?: number | null
          auto_pay_enabled?: boolean | null
          billing_cycle_end?: string | null
          billing_cycle_start?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          meter_reading?: number | null
          payment_status?: string | null
          property_id?: string
          provider_name?: string | null
          reading_date?: string | null
          tenant_profile_id?: string | null
          updated_at?: string
          usage_alerts_enabled?: boolean | null
          usage_threshold?: number | null
          utility_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "utility_monitoring_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "utility_monitoring_tenant_profile_id_fkey"
            columns: ["tenant_profile_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_clients: {
        Row: {
          billing_info: Json | null
          client_name: string
          client_type: string | null
          contact_info: Json | null
          created_at: string | null
          id: string
          is_active: boolean | null
          service_addresses: Json | null
          service_preferences: Json | null
          updated_at: string | null
          vendorshield_company_id: string
        }
        Insert: {
          billing_info?: Json | null
          client_name: string
          client_type?: string | null
          contact_info?: Json | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          service_addresses?: Json | null
          service_preferences?: Json | null
          updated_at?: string | null
          vendorshield_company_id: string
        }
        Update: {
          billing_info?: Json | null
          client_name?: string
          client_type?: string | null
          contact_info?: Json | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          service_addresses?: Json | null
          service_preferences?: Json | null
          updated_at?: string | null
          vendorshield_company_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_clients_vendorshield_company_id_fkey"
            columns: ["vendorshield_company_id"]
            isOneToOne: false
            referencedRelation: "vendorshield_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_companies: {
        Row: {
          address: string | null
          company_name: string
          contact_email: string | null
          contact_phone: string | null
          created_at: string | null
          id: string
          insurance_verified: boolean | null
          is_active: boolean | null
          license_number: string | null
          updated_at: string | null
          website: string | null
        }
        Insert: {
          address?: string | null
          company_name: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          id?: string
          insurance_verified?: boolean | null
          is_active?: boolean | null
          license_number?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          company_name?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          id?: string
          insurance_verified?: boolean | null
          is_active?: boolean | null
          license_number?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      vendor_company_config: {
        Row: {
          auto_clock_out_enabled: boolean | null
          auto_clock_out_time: string | null
          break_15_minutes_enabled: boolean | null
          break_reminder_interval_minutes: number | null
          company_name: string
          created_at: string | null
          id: string
          lunch_30_minutes_enabled: boolean | null
          lunch_60_minutes_enabled: boolean | null
          lunch_reminder_interval_minutes: number | null
          max_shift_hours: number | null
          overtime_warning_hours: number | null
          standard_work_hours_per_week: number | null
          updated_at: string | null
        }
        Insert: {
          auto_clock_out_enabled?: boolean | null
          auto_clock_out_time?: string | null
          break_15_minutes_enabled?: boolean | null
          break_reminder_interval_minutes?: number | null
          company_name: string
          created_at?: string | null
          id?: string
          lunch_30_minutes_enabled?: boolean | null
          lunch_60_minutes_enabled?: boolean | null
          lunch_reminder_interval_minutes?: number | null
          max_shift_hours?: number | null
          overtime_warning_hours?: number | null
          standard_work_hours_per_week?: number | null
          updated_at?: string | null
        }
        Update: {
          auto_clock_out_enabled?: boolean | null
          auto_clock_out_time?: string | null
          break_15_minutes_enabled?: boolean | null
          break_reminder_interval_minutes?: number | null
          company_name?: string
          created_at?: string | null
          id?: string
          lunch_30_minutes_enabled?: boolean | null
          lunch_60_minutes_enabled?: boolean | null
          lunch_reminder_interval_minutes?: number | null
          max_shift_hours?: number | null
          overtime_warning_hours?: number | null
          standard_work_hours_per_week?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      vendor_economic_performance: {
        Row: {
          average_job_value: number | null
          benchmarking_data: Json | null
          cost_per_job: number | null
          created_at: string | null
          customer_satisfaction_impact: number | null
          efficiency_score: number | null
          id: string
          market_share_percentage: number | null
          optimization_suggestions: Json | null
          period_end: string
          period_start: string
          profit_margin: number | null
          revenue_growth_rate: number | null
          total_jobs: number | null
          total_revenue: number | null
          updated_at: string | null
          vendor_id: string | null
        }
        Insert: {
          average_job_value?: number | null
          benchmarking_data?: Json | null
          cost_per_job?: number | null
          created_at?: string | null
          customer_satisfaction_impact?: number | null
          efficiency_score?: number | null
          id?: string
          market_share_percentage?: number | null
          optimization_suggestions?: Json | null
          period_end: string
          period_start: string
          profit_margin?: number | null
          revenue_growth_rate?: number | null
          total_jobs?: number | null
          total_revenue?: number | null
          updated_at?: string | null
          vendor_id?: string | null
        }
        Update: {
          average_job_value?: number | null
          benchmarking_data?: Json | null
          cost_per_job?: number | null
          created_at?: string | null
          customer_satisfaction_impact?: number | null
          efficiency_score?: number | null
          id?: string
          market_share_percentage?: number | null
          optimization_suggestions?: Json | null
          period_end?: string
          period_start?: string
          profit_margin?: number | null
          revenue_growth_rate?: number | null
          total_jobs?: number | null
          total_revenue?: number | null
          updated_at?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_economic_performance_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_insite22_scores: {
        Row: {
          attendance_rate_score: number | null
          clarity_of_communication_score: number | null
          complaint_resolution_time_score: number | null
          cost_transparency_score: number | null
          created_at: string | null
          customer_effort_score: number | null
          customer_ratings_count: number | null
          customer_satisfaction_score: number | null
          downtime_score: number | null
          ease_of_scheduling_score: number | null
          feedback_collection_rate_score: number | null
          first_time_fix_rate_score: number | null
          follow_up_and_feedback_loop_score: number | null
          id: string
          issue_escalation_rate_score: number | null
          jobs_completed_count: number | null
          net_promoter_score: number | null
          on_time_arrival_score: number | null
          overall_score: number
          positive_experience_rate_score: number | null
          professionalism_in_communication_score: number | null
          regular_status_updates_score: number | null
          resolution_time_score: number | null
          response_time_score: number | null
          score_date: string
          service_availability_score: number | null
          service_completion_time_score: number | null
          service_quality_rating_score: number | null
          trend_direction: string | null
          updated_at: string | null
          vendor_tech_id: string
        }
        Insert: {
          attendance_rate_score?: number | null
          clarity_of_communication_score?: number | null
          complaint_resolution_time_score?: number | null
          cost_transparency_score?: number | null
          created_at?: string | null
          customer_effort_score?: number | null
          customer_ratings_count?: number | null
          customer_satisfaction_score?: number | null
          downtime_score?: number | null
          ease_of_scheduling_score?: number | null
          feedback_collection_rate_score?: number | null
          first_time_fix_rate_score?: number | null
          follow_up_and_feedback_loop_score?: number | null
          id?: string
          issue_escalation_rate_score?: number | null
          jobs_completed_count?: number | null
          net_promoter_score?: number | null
          on_time_arrival_score?: number | null
          overall_score?: number
          positive_experience_rate_score?: number | null
          professionalism_in_communication_score?: number | null
          regular_status_updates_score?: number | null
          resolution_time_score?: number | null
          response_time_score?: number | null
          score_date?: string
          service_availability_score?: number | null
          service_completion_time_score?: number | null
          service_quality_rating_score?: number | null
          trend_direction?: string | null
          updated_at?: string | null
          vendor_tech_id: string
        }
        Update: {
          attendance_rate_score?: number | null
          clarity_of_communication_score?: number | null
          complaint_resolution_time_score?: number | null
          cost_transparency_score?: number | null
          created_at?: string | null
          customer_effort_score?: number | null
          customer_ratings_count?: number | null
          customer_satisfaction_score?: number | null
          downtime_score?: number | null
          ease_of_scheduling_score?: number | null
          feedback_collection_rate_score?: number | null
          first_time_fix_rate_score?: number | null
          follow_up_and_feedback_loop_score?: number | null
          id?: string
          issue_escalation_rate_score?: number | null
          jobs_completed_count?: number | null
          net_promoter_score?: number | null
          on_time_arrival_score?: number | null
          overall_score?: number
          positive_experience_rate_score?: number | null
          professionalism_in_communication_score?: number | null
          regular_status_updates_score?: number | null
          resolution_time_score?: number | null
          response_time_score?: number | null
          score_date?: string
          service_availability_score?: number | null
          service_completion_time_score?: number | null
          service_quality_rating_score?: number | null
          trend_direction?: string | null
          updated_at?: string | null
          vendor_tech_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_insite22_scores_vendor_tech_id_fkey"
            columns: ["vendor_tech_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_job_notes: {
        Row: {
          ai_assisted: boolean
          ai_confidence_score: number | null
          content: string
          created_at: string
          id: string
          is_private: boolean
          photos: string[] | null
          updated_at: string
          vendor_tech_id: string
          voice_note_url: string | null
          work_order_id: string
        }
        Insert: {
          ai_assisted?: boolean
          ai_confidence_score?: number | null
          content: string
          created_at?: string
          id?: string
          is_private?: boolean
          photos?: string[] | null
          updated_at?: string
          vendor_tech_id: string
          voice_note_url?: string | null
          work_order_id: string
        }
        Update: {
          ai_assisted?: boolean
          ai_confidence_score?: number | null
          content?: string
          created_at?: string
          id?: string
          is_private?: boolean
          photos?: string[] | null
          updated_at?: string
          vendor_tech_id?: string
          voice_note_url?: string | null
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_job_notes_vendor_tech_id_fkey"
            columns: ["vendor_tech_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_job_notes_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_performance: {
        Row: {
          communication_score: number | null
          customer_service_score: number | null
          id: string
          last_updated: string | null
          overall_score: number | null
          response_time_score: number | null
          total_jobs: number | null
          vendor_id: string | null
          work_quality_score: number | null
        }
        Insert: {
          communication_score?: number | null
          customer_service_score?: number | null
          id?: string
          last_updated?: string | null
          overall_score?: number | null
          response_time_score?: number | null
          total_jobs?: number | null
          vendor_id?: string | null
          work_quality_score?: number | null
        }
        Update: {
          communication_score?: number | null
          customer_service_score?: number | null
          id?: string
          last_updated?: string | null
          overall_score?: number | null
          response_time_score?: number | null
          total_jobs?: number | null
          vendor_id?: string | null
          work_quality_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_performance_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_performance_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors_public"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_performance_metrics: {
        Row: {
          created_at: string | null
          id: string
          maintenance_request_id: string | null
          metadata: Json | null
          metric_type: string
          metric_value: number
          recorded_date: string | null
          vendor_tech_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          maintenance_request_id?: string | null
          metadata?: Json | null
          metric_type: string
          metric_value: number
          recorded_date?: string | null
          vendor_tech_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          maintenance_request_id?: string | null
          metadata?: Json | null
          metric_type?: string
          metric_value?: number
          recorded_date?: string | null
          vendor_tech_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_performance_metrics_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_performance_metrics_vendor_tech_id_fkey"
            columns: ["vendor_tech_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_performance_patterns: {
        Row: {
          action_required: boolean | null
          cost_impact: number | null
          created_at: string | null
          escalation_level: number | null
          id: string
          impact_score: number | null
          incident_count: number | null
          metadata: Json | null
          pattern_type: string
          performance_trend: string | null
          property_id: string | null
          recommendation: string | null
          related_loss_pattern_ids: string[] | null
          time_period_days: number | null
          updated_at: string | null
          vendor_id: string
        }
        Insert: {
          action_required?: boolean | null
          cost_impact?: number | null
          created_at?: string | null
          escalation_level?: number | null
          id?: string
          impact_score?: number | null
          incident_count?: number | null
          metadata?: Json | null
          pattern_type: string
          performance_trend?: string | null
          property_id?: string | null
          recommendation?: string | null
          related_loss_pattern_ids?: string[] | null
          time_period_days?: number | null
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          action_required?: boolean | null
          cost_impact?: number | null
          created_at?: string | null
          escalation_level?: number | null
          id?: string
          impact_score?: number | null
          incident_count?: number | null
          metadata?: Json | null
          pattern_type?: string
          performance_trend?: string | null
          property_id?: string | null
          recommendation?: string | null
          related_loss_pattern_ids?: string[] | null
          time_period_days?: number | null
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_performance_patterns_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_performance_patterns_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_performance_patterns_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors_public"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_pricing_analytics: {
        Row: {
          competition_factor: number | null
          created_at: string | null
          demand_score: number | null
          historical_performance: Json | null
          id: string
          last_updated: string | null
          market_rate: number
          pricing_confidence: number | null
          profit_margin_percentage: number | null
          recommended_rate: number
          region: string | null
          seasonal_adjustment: number | null
          service_type: string
          updated_at: string | null
          vendor_id: string | null
        }
        Insert: {
          competition_factor?: number | null
          created_at?: string | null
          demand_score?: number | null
          historical_performance?: Json | null
          id?: string
          last_updated?: string | null
          market_rate: number
          pricing_confidence?: number | null
          profit_margin_percentage?: number | null
          recommended_rate: number
          region?: string | null
          seasonal_adjustment?: number | null
          service_type: string
          updated_at?: string | null
          vendor_id?: string | null
        }
        Update: {
          competition_factor?: number | null
          created_at?: string | null
          demand_score?: number | null
          historical_performance?: Json | null
          id?: string
          last_updated?: string | null
          market_rate?: number
          pricing_confidence?: number | null
          profit_margin_percentage?: number | null
          recommended_rate?: number
          region?: string | null
          seasonal_adjustment?: number | null
          service_type?: string
          updated_at?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_pricing_analytics_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_properties: {
        Row: {
          created_at: string | null
          id: string
          property_id: string | null
          vendor_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          property_id?: string | null
          vendor_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          property_id?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_properties_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_properties_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_properties_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors_public"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_property_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          id: string
          is_active: boolean
          property_id: string
          vendor_id: string
        }
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          is_active?: boolean
          property_id: string
          vendor_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          is_active?: boolean
          property_id?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_property_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_property_assignments_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_property_assignments_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_reviews: {
        Row: {
          comments: string | null
          communication_score: number | null
          created_at: string | null
          id: string
          is_visible: boolean | null
          loss_incident_id: string | null
          maintenance_request_id: string | null
          overall_score: number | null
          response_time_score: number | null
          reviewer_id: string | null
          vendor_id: string | null
          work_quality_score: number | null
        }
        Insert: {
          comments?: string | null
          communication_score?: number | null
          created_at?: string | null
          id?: string
          is_visible?: boolean | null
          loss_incident_id?: string | null
          maintenance_request_id?: string | null
          overall_score?: number | null
          response_time_score?: number | null
          reviewer_id?: string | null
          vendor_id?: string | null
          work_quality_score?: number | null
        }
        Update: {
          comments?: string | null
          communication_score?: number | null
          created_at?: string | null
          id?: string
          is_visible?: boolean | null
          loss_incident_id?: string | null
          maintenance_request_id?: string | null
          overall_score?: number | null
          response_time_score?: number | null
          reviewer_id?: string | null
          vendor_id?: string | null
          work_quality_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_reviews_loss_incident_id_fkey"
            columns: ["loss_incident_id"]
            isOneToOne: false
            referencedRelation: "loss_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_reviews_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_reviews_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_reviews_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_reviews_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors_public"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_rfi_responses: {
        Row: {
          availability_date: string | null
          estimated_hours: number | null
          id: string
          proposal_notes: string | null
          proposed_cost: number
          rfi_id: string
          status: string
          submitted_at: string
          vendor_id: string
        }
        Insert: {
          availability_date?: string | null
          estimated_hours?: number | null
          id?: string
          proposal_notes?: string | null
          proposed_cost: number
          rfi_id: string
          status?: string
          submitted_at?: string
          vendor_id: string
        }
        Update: {
          availability_date?: string | null
          estimated_hours?: number | null
          id?: string
          proposal_notes?: string | null
          proposed_cost?: number
          rfi_id?: string
          status?: string
          submitted_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_rfi_responses_rfi_id_fkey"
            columns: ["rfi_id"]
            isOneToOne: false
            referencedRelation: "work_order_rfis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_rfi_responses_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_time_entries: {
        Row: {
          break_duration_minutes: number | null
          break_type: string | null
          created_at: string
          entry_type: string
          id: string
          is_overtime: boolean | null
          location_lat: number | null
          location_lng: number | null
          notes: string | null
          shift_date: string | null
          timestamp: string
          vendor_tech_id: string
          weekly_hours_total: number | null
          work_order_id: string | null
        }
        Insert: {
          break_duration_minutes?: number | null
          break_type?: string | null
          created_at?: string
          entry_type: string
          id?: string
          is_overtime?: boolean | null
          location_lat?: number | null
          location_lng?: number | null
          notes?: string | null
          shift_date?: string | null
          timestamp?: string
          vendor_tech_id: string
          weekly_hours_total?: number | null
          work_order_id?: string | null
        }
        Update: {
          break_duration_minutes?: number | null
          break_type?: string | null
          created_at?: string
          entry_type?: string
          id?: string
          is_overtime?: boolean | null
          location_lat?: number | null
          location_lng?: number | null
          notes?: string | null
          shift_date?: string | null
          timestamp?: string
          vendor_tech_id?: string
          weekly_hours_total?: number | null
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_time_entries_vendor_tech_id_fkey"
            columns: ["vendor_tech_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_time_entries_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      vendors: {
        Row: {
          category: Database["public"]["Enums"]["vendor_category"]
          certifications: string[] | null
          company: string
          contact_email: string | null
          contact_name: string
          contact_phone: string
          created_at: string | null
          escalation_order: number | null
          id: string
          insurance_verified: boolean | null
          is_active: boolean | null
          is_priority: boolean | null
          updated_at: string | null
        }
        Insert: {
          category: Database["public"]["Enums"]["vendor_category"]
          certifications?: string[] | null
          company: string
          contact_email?: string | null
          contact_name: string
          contact_phone: string
          created_at?: string | null
          escalation_order?: number | null
          id?: string
          insurance_verified?: boolean | null
          is_active?: boolean | null
          is_priority?: boolean | null
          updated_at?: string | null
        }
        Update: {
          category?: Database["public"]["Enums"]["vendor_category"]
          certifications?: string[] | null
          company?: string
          contact_email?: string | null
          contact_name?: string
          contact_phone?: string
          created_at?: string | null
          escalation_order?: number | null
          id?: string
          insurance_verified?: boolean | null
          is_active?: boolean | null
          is_priority?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
      vendorshield_billing_history: {
        Row: {
          amount: number
          billing_period_end: string
          billing_period_start: string
          created_at: string
          currency: string
          id: string
          status: string
          stripe_invoice_id: string | null
          vendorshield_company_id: string
        }
        Insert: {
          amount: number
          billing_period_end: string
          billing_period_start: string
          created_at?: string
          currency?: string
          id?: string
          status: string
          stripe_invoice_id?: string | null
          vendorshield_company_id: string
        }
        Update: {
          amount?: number
          billing_period_end?: string
          billing_period_start?: string
          created_at?: string
          currency?: string
          id?: string
          status?: string
          stripe_invoice_id?: string | null
          vendorshield_company_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendorshield_billing_history_vendorshield_company_id_fkey"
            columns: ["vendorshield_company_id"]
            isOneToOne: false
            referencedRelation: "vendorshield_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      vendorshield_companies: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          business_registration_number: string | null
          city: string | null
          company_description: string | null
          company_email: string
          company_logo_url: string | null
          company_name: string
          company_phone: string | null
          country: string | null
          created_at: string
          employee_count: number | null
          established_year: number | null
          id: string
          is_active: boolean
          monthly_price: number | null
          onboarding_completed: boolean
          onboarding_step: number
          primary_contact_email: string
          primary_contact_name: string
          primary_contact_phone: string | null
          service_areas: string[] | null
          specialties: string[] | null
          state: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_end_date: string | null
          subscription_start_date: string | null
          subscription_status: string
          subscription_tier: string
          updated_at: string
          website_url: string | null
          zip_code: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          business_registration_number?: string | null
          city?: string | null
          company_description?: string | null
          company_email: string
          company_logo_url?: string | null
          company_name: string
          company_phone?: string | null
          country?: string | null
          created_at?: string
          employee_count?: number | null
          established_year?: number | null
          id?: string
          is_active?: boolean
          monthly_price?: number | null
          onboarding_completed?: boolean
          onboarding_step?: number
          primary_contact_email: string
          primary_contact_name: string
          primary_contact_phone?: string | null
          service_areas?: string[] | null
          specialties?: string[] | null
          state?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_end_date?: string | null
          subscription_start_date?: string | null
          subscription_status?: string
          subscription_tier?: string
          updated_at?: string
          website_url?: string | null
          zip_code?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          business_registration_number?: string | null
          city?: string | null
          company_description?: string | null
          company_email?: string
          company_logo_url?: string | null
          company_name?: string
          company_phone?: string | null
          country?: string | null
          created_at?: string
          employee_count?: number | null
          established_year?: number | null
          id?: string
          is_active?: boolean
          monthly_price?: number | null
          onboarding_completed?: boolean
          onboarding_step?: number
          primary_contact_email?: string
          primary_contact_name?: string
          primary_contact_phone?: string | null
          service_areas?: string[] | null
          specialties?: string[] | null
          state?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_end_date?: string | null
          subscription_start_date?: string | null
          subscription_status?: string
          subscription_tier?: string
          updated_at?: string
          website_url?: string | null
          zip_code?: string | null
        }
        Relationships: []
      }
      vendorshield_company_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invitation_token: string
          invited_by: string
          role: Database["public"]["Enums"]["user_role"]
          vendorshield_company_id: string
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at: string
          id?: string
          invitation_token: string
          invited_by: string
          role: Database["public"]["Enums"]["user_role"]
          vendorshield_company_id: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invitation_token?: string
          invited_by?: string
          role?: Database["public"]["Enums"]["user_role"]
          vendorshield_company_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendorshield_company_invitations_vendorshield_company_id_fkey"
            columns: ["vendorshield_company_id"]
            isOneToOne: false
            referencedRelation: "vendorshield_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      vendorshield_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          first_name: string
          id: string
          is_active: boolean
          job_title: string | null
          last_login_at: string | null
          last_name: string
          phone: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
          user_id: string
          vendorshield_company_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          first_name: string
          id?: string
          is_active?: boolean
          job_title?: string | null
          last_login_at?: string | null
          last_name: string
          phone?: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id: string
          vendorshield_company_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          is_active?: boolean
          job_title?: string | null
          last_login_at?: string | null
          last_name?: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id?: string
          vendorshield_company_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendorshield_profiles_vendorshield_company_id_fkey"
            columns: ["vendorshield_company_id"]
            isOneToOne: false
            referencedRelation: "vendorshield_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      virtual_name_tag_sessions: {
        Row: {
          biometric_photo_url: string | null
          created_at: string
          current_location: Json | null
          distance_miles: number | null
          expires_at: string
          id: string
          is_verified: boolean
          maintenance_request_id: string
          manager_override_at: string | null
          manager_override_by: string | null
          manager_override_reason: string | null
          photo_match_score: number | null
          photo_verification_completed: boolean | null
          qr_code_data: string | null
          session_token: string
          technician_id: string
          technician_photo_url: string | null
          tenant_profile_id: string
          verification_code: string
          verification_timestamp: string | null
        }
        Insert: {
          biometric_photo_url?: string | null
          created_at?: string
          current_location?: Json | null
          distance_miles?: number | null
          expires_at: string
          id?: string
          is_verified?: boolean
          maintenance_request_id: string
          manager_override_at?: string | null
          manager_override_by?: string | null
          manager_override_reason?: string | null
          photo_match_score?: number | null
          photo_verification_completed?: boolean | null
          qr_code_data?: string | null
          session_token: string
          technician_id: string
          technician_photo_url?: string | null
          tenant_profile_id: string
          verification_code: string
          verification_timestamp?: string | null
        }
        Update: {
          biometric_photo_url?: string | null
          created_at?: string
          current_location?: Json | null
          distance_miles?: number | null
          expires_at?: string
          id?: string
          is_verified?: boolean
          maintenance_request_id?: string
          manager_override_at?: string | null
          manager_override_by?: string | null
          manager_override_reason?: string | null
          photo_match_score?: number | null
          photo_verification_completed?: boolean | null
          qr_code_data?: string | null
          session_token?: string
          technician_id?: string
          technician_photo_url?: string | null
          tenant_profile_id?: string
          verification_code?: string
          verification_timestamp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "virtual_name_tag_sessions_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "virtual_name_tag_sessions_tenant_profile_id_fkey"
            columns: ["tenant_profile_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      visitor_access_codes: {
        Row: {
          access_code: string
          access_type: string | null
          created_at: string
          id: string
          notes: string | null
          property_id: string
          status: string | null
          tenant_profile_id: string
          times_used: number | null
          usage_limit: number | null
          used_at: string | null
          valid_from: string
          valid_until: string
          visitor_name: string
          visitor_phone: string | null
        }
        Insert: {
          access_code: string
          access_type?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          property_id: string
          status?: string | null
          tenant_profile_id: string
          times_used?: number | null
          usage_limit?: number | null
          used_at?: string | null
          valid_from: string
          valid_until: string
          visitor_name: string
          visitor_phone?: string | null
        }
        Update: {
          access_code?: string
          access_type?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          property_id?: string
          status?: string | null
          tenant_profile_id?: string
          times_used?: number | null
          usage_limit?: number | null
          used_at?: string | null
          valid_from?: string
          valid_until?: string
          visitor_name?: string
          visitor_phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "visitor_access_codes_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visitor_access_codes_tenant_profile_id_fkey"
            columns: ["tenant_profile_id"]
            isOneToOne: false
            referencedRelation: "tenant_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      voice_command_sessions: {
        Row: {
          audio_url: string | null
          background_noise_level: string | null
          command_processing_confidence: number | null
          created_at: string | null
          error_corrections: Json | null
          executed_actions: Json | null
          feedback_rating: number | null
          hands_free_mode: boolean | null
          id: string
          language_detected: string | null
          maintenance_request_id: string | null
          recognized_commands: Json | null
          safety_override_used: boolean | null
          session_duration_seconds: number | null
          session_status: string | null
          session_type: string | null
          technician_id: string | null
          transcript: string | null
          voice_recognition_confidence: number | null
        }
        Insert: {
          audio_url?: string | null
          background_noise_level?: string | null
          command_processing_confidence?: number | null
          created_at?: string | null
          error_corrections?: Json | null
          executed_actions?: Json | null
          feedback_rating?: number | null
          hands_free_mode?: boolean | null
          id?: string
          language_detected?: string | null
          maintenance_request_id?: string | null
          recognized_commands?: Json | null
          safety_override_used?: boolean | null
          session_duration_seconds?: number | null
          session_status?: string | null
          session_type?: string | null
          technician_id?: string | null
          transcript?: string | null
          voice_recognition_confidence?: number | null
        }
        Update: {
          audio_url?: string | null
          background_noise_level?: string | null
          command_processing_confidence?: number | null
          created_at?: string | null
          error_corrections?: Json | null
          executed_actions?: Json | null
          feedback_rating?: number | null
          hands_free_mode?: boolean | null
          id?: string
          language_detected?: string | null
          maintenance_request_id?: string | null
          recognized_commands?: Json | null
          safety_override_used?: boolean | null
          session_duration_seconds?: number | null
          session_status?: string | null
          session_type?: string | null
          technician_id?: string | null
          transcript?: string | null
          voice_recognition_confidence?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "voice_command_sessions_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_command_sessions_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      voice_commands: {
        Row: {
          action_taken: string | null
          audio_file_url: string | null
          command_text: string
          confidence_score: number | null
          created_at: string | null
          entities: Json | null
          id: string
          intent: string | null
          language_code: string | null
          maintenance_request_id: string | null
          processing_time_ms: number | null
          response_text: string | null
          success: boolean | null
          transcript_metadata: Json | null
          user_id: string | null
        }
        Insert: {
          action_taken?: string | null
          audio_file_url?: string | null
          command_text: string
          confidence_score?: number | null
          created_at?: string | null
          entities?: Json | null
          id?: string
          intent?: string | null
          language_code?: string | null
          maintenance_request_id?: string | null
          processing_time_ms?: number | null
          response_text?: string | null
          success?: boolean | null
          transcript_metadata?: Json | null
          user_id?: string | null
        }
        Update: {
          action_taken?: string | null
          audio_file_url?: string | null
          command_text?: string
          confidence_score?: number | null
          created_at?: string | null
          entities?: Json | null
          id?: string
          intent?: string | null
          language_code?: string | null
          maintenance_request_id?: string | null
          processing_time_ms?: number | null
          response_text?: string | null
          success?: boolean | null
          transcript_metadata?: Json | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "voice_commands_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      voice_notes: {
        Row: {
          audio_url: string
          created_at: string | null
          duration_seconds: number | null
          id: string
          maintenance_request_id: string | null
          note_type: string | null
          processed_at: string | null
          technician_id: string
          transcript: string | null
          transcription_confidence: number | null
        }
        Insert: {
          audio_url: string
          created_at?: string | null
          duration_seconds?: number | null
          id?: string
          maintenance_request_id?: string | null
          note_type?: string | null
          processed_at?: string | null
          technician_id: string
          transcript?: string | null
          transcription_confidence?: number | null
        }
        Update: {
          audio_url?: string
          created_at?: string | null
          duration_seconds?: number | null
          id?: string
          maintenance_request_id?: string | null
          note_type?: string | null
          processed_at?: string | null
          technician_id?: string
          transcript?: string | null
          transcription_confidence?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "voice_notes_maintenance_request_id_fkey"
            columns: ["maintenance_request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      weather_stations: {
        Row: {
          county: string | null
          created_at: string
          elevation: number | null
          id: string
          is_active: boolean | null
          latitude: number
          longitude: number
          name: string
          state: string | null
          updated_at: string
        }
        Insert: {
          county?: string | null
          created_at?: string
          elevation?: number | null
          id: string
          is_active?: boolean | null
          latitude: number
          longitude: number
          name: string
          state?: string | null
          updated_at?: string
        }
        Update: {
          county?: string | null
          created_at?: string
          elevation?: number | null
          id?: string
          is_active?: boolean | null
          latitude?: number
          longitude?: number
          name?: string
          state?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      widget_definitions: {
        Row: {
          category: string
          component_name: string
          created_at: string | null
          data_source: string | null
          default_size: string | null
          description: string | null
          id: string
          is_removable: boolean | null
          max_height: number | null
          max_width: number | null
          min_height: number | null
          min_width: number | null
          name: string
          required_permissions: string[] | null
        }
        Insert: {
          category?: string
          component_name: string
          created_at?: string | null
          data_source?: string | null
          default_size?: string | null
          description?: string | null
          id: string
          is_removable?: boolean | null
          max_height?: number | null
          max_width?: number | null
          min_height?: number | null
          min_width?: number | null
          name: string
          required_permissions?: string[] | null
        }
        Update: {
          category?: string
          component_name?: string
          created_at?: string | null
          data_source?: string | null
          default_size?: string | null
          description?: string | null
          id?: string
          is_removable?: boolean | null
          max_height?: number | null
          max_width?: number | null
          min_height?: number | null
          min_width?: number | null
          name?: string
          required_permissions?: string[] | null
        }
        Relationships: []
      }
      widget_preferences: {
        Row: {
          created_at: string | null
          filters: Json | null
          height: number | null
          id: string
          is_visible: boolean | null
          position_x: number | null
          position_y: number | null
          refresh_rate: string | null
          size: string
          updated_at: string | null
          user_id: string
          widget_id: string
          widget_type: string
          width: number | null
        }
        Insert: {
          created_at?: string | null
          filters?: Json | null
          height?: number | null
          id?: string
          is_visible?: boolean | null
          position_x?: number | null
          position_y?: number | null
          refresh_rate?: string | null
          size?: string
          updated_at?: string | null
          user_id: string
          widget_id: string
          widget_type: string
          width?: number | null
        }
        Update: {
          created_at?: string | null
          filters?: Json | null
          height?: number | null
          id?: string
          is_visible?: boolean | null
          position_x?: number | null
          position_y?: number | null
          refresh_rate?: string | null
          size?: string
          updated_at?: string | null
          user_id?: string
          widget_id?: string
          widget_type?: string
          width?: number | null
        }
        Relationships: []
      }
      work_order_rfis: {
        Row: {
          budget_max: number | null
          created_at: string
          created_by: string
          deadline: string | null
          description: string
          id: string
          required_skills: string[] | null
          status: string
          title: string
          updated_at: string
          work_order_id: string
        }
        Insert: {
          budget_max?: number | null
          created_at?: string
          created_by: string
          deadline?: string | null
          description: string
          id?: string
          required_skills?: string[] | null
          status?: string
          title: string
          updated_at?: string
          work_order_id: string
        }
        Update: {
          budget_max?: number | null
          created_at?: string
          created_by?: string
          deadline?: string | null
          description?: string
          id?: string
          required_skills?: string[] | null
          status?: string
          title?: string
          updated_at?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_rfis_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_rfis_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      vendors_public: {
        Row: {
          category: Database["public"]["Enums"]["vendor_category"] | null
          certifications: string[] | null
          company: string | null
          created_at: string | null
          escalation_order: number | null
          id: string | null
          insurance_verified: boolean | null
          is_active: boolean | null
          is_priority: boolean | null
          updated_at: string | null
        }
        Insert: {
          category?: Database["public"]["Enums"]["vendor_category"] | null
          certifications?: string[] | null
          company?: string | null
          created_at?: string | null
          escalation_order?: number | null
          id?: string | null
          insurance_verified?: boolean | null
          is_active?: boolean | null
          is_priority?: boolean | null
          updated_at?: string | null
        }
        Update: {
          category?: Database["public"]["Enums"]["vendor_category"] | null
          certifications?: string[] | null
          company?: string | null
          created_at?: string | null
          escalation_order?: number | null
          id?: string | null
          insurance_verified?: boolean | null
          is_active?: boolean | null
          is_priority?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      calculate_insurance_risk_score: {
        Args: {
          p_compliance_score?: number
          p_environmental_score?: number
          p_maintenance_score?: number
          p_property_id: string
          p_structural_score?: number
        }
        Returns: number
      }
      calculate_vendor_insite22_score: {
        Args: { calculation_date?: string; tech_id: string }
        Returns: number
      }
      generate_work_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["user_role"]
      }
      get_premium_adjustment_percentage: {
        Args: { risk_score: number }
        Returns: number
      }
      get_user_vendorshield_company_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      is_vendorshield_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      user_can_access_message_thread: {
        Args: { thread_id: string }
        Returns: boolean
      }
      user_has_property_access: {
        Args: { property_id: string }
        Returns: boolean
      }
      user_participates_in_thread: {
        Args: { thread_id: string }
        Returns: boolean
      }
    }
    Enums: {
      alert_severity: "low" | "medium" | "high" | "critical"
      alert_type:
        | "fire"
        | "flood"
        | "power"
        | "weather"
        | "security"
        | "drill"
        | "maintenance"
        | "vendor"
        | "insurance"
        | "other"
      channel_type: "email" | "sms" | "push" | "portal"
      claim_status:
        | "reported"
        | "investigating"
        | "approved"
        | "denied"
        | "closed"
      communication_priority: "low" | "medium" | "high" | "urgent"
      communication_type:
        | "announcement"
        | "maintenance_notice"
        | "emergency_alert"
        | "vendor_update"
        | "insurance_update"
      document_category:
        | "insurance"
        | "maintenance"
        | "inspection"
        | "plan"
        | "photo"
        | "other"
      document_priority: "low" | "medium" | "high" | "urgent"
      document_submission_status:
        | "pending"
        | "submitted"
        | "approved"
        | "rejected"
      emergency_type:
        | "fire"
        | "flood"
        | "power"
        | "weather"
        | "security"
        | "medical"
        | "other"
      language_code: "en" | "es" | "zh" | "fr" | "de" | "ar" | "ko" | "vi"
      loss_size: "small" | "large"
      loss_type:
        | "water"
        | "fire"
        | "storm"
        | "theft"
        | "vandalism"
        | "electrical"
        | "structural"
        | "other"
      maintenance_priority: "low" | "medium" | "high" | "urgent"
      maintenance_status:
        | "pending"
        | "submitted"
        | "scheduled"
        | "in_progress"
        | "completed"
        | "cancelled"
        | "overdue"
      maintenance_type: "preventive" | "corrective" | "emergency" | "inspection"
      property_status: "ready" | "warning" | "danger"
      property_type: "residential" | "commercial" | "industrial" | "mixed"
      skill_level: "novice" | "intermediate" | "expert" | "master"
      team_member_status:
        | "available"
        | "on_job"
        | "en_route"
        | "break"
        | "offline"
      user_role:
        | "admin"
        | "manager"
        | "vendor"
        | "maintenance"
        | "resident"
        | "tenant"
        | "insurance_adjuster"
        | "lender"
        | "vendor_admin"
        | "vendor_tech"
        | "vendor_manager"
        | "maintenance_tech"
        | "maintenance_supervisor"
        | "maintenance_coordinator"
        | "maintenance_director"
        | "vendorshield_company_admin"
        | "vendorshield_company_manager"
        | "vendorshield_coordinator"
        | "property_manager"
      vendor_category:
        | "restoration"
        | "hvac"
        | "fire"
        | "plumbing"
        | "electrical"
        | "security"
        | "landscaping"
        | "cleaning"
        | "pest_control"
        | "general_maintenance"
        | "fire_watch"
        | "tree_service"
        | "other"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      alert_severity: ["low", "medium", "high", "critical"],
      alert_type: [
        "fire",
        "flood",
        "power",
        "weather",
        "security",
        "drill",
        "maintenance",
        "vendor",
        "insurance",
        "other",
      ],
      channel_type: ["email", "sms", "push", "portal"],
      claim_status: [
        "reported",
        "investigating",
        "approved",
        "denied",
        "closed",
      ],
      communication_priority: ["low", "medium", "high", "urgent"],
      communication_type: [
        "announcement",
        "maintenance_notice",
        "emergency_alert",
        "vendor_update",
        "insurance_update",
      ],
      document_category: [
        "insurance",
        "maintenance",
        "inspection",
        "plan",
        "photo",
        "other",
      ],
      document_priority: ["low", "medium", "high", "urgent"],
      document_submission_status: [
        "pending",
        "submitted",
        "approved",
        "rejected",
      ],
      emergency_type: [
        "fire",
        "flood",
        "power",
        "weather",
        "security",
        "medical",
        "other",
      ],
      language_code: ["en", "es", "zh", "fr", "de", "ar", "ko", "vi"],
      loss_size: ["small", "large"],
      loss_type: [
        "water",
        "fire",
        "storm",
        "theft",
        "vandalism",
        "electrical",
        "structural",
        "other",
      ],
      maintenance_priority: ["low", "medium", "high", "urgent"],
      maintenance_status: [
        "pending",
        "submitted",
        "scheduled",
        "in_progress",
        "completed",
        "cancelled",
        "overdue",
      ],
      maintenance_type: ["preventive", "corrective", "emergency", "inspection"],
      property_status: ["ready", "warning", "danger"],
      property_type: ["residential", "commercial", "industrial", "mixed"],
      skill_level: ["novice", "intermediate", "expert", "master"],
      team_member_status: [
        "available",
        "on_job",
        "en_route",
        "break",
        "offline",
      ],
      user_role: [
        "admin",
        "manager",
        "vendor",
        "maintenance",
        "resident",
        "tenant",
        "insurance_adjuster",
        "lender",
        "vendor_admin",
        "vendor_tech",
        "vendor_manager",
        "maintenance_tech",
        "maintenance_supervisor",
        "maintenance_coordinator",
        "maintenance_director",
        "vendorshield_company_admin",
        "vendorshield_company_manager",
        "vendorshield_coordinator",
        "property_manager",
      ],
      vendor_category: [
        "restoration",
        "hvac",
        "fire",
        "plumbing",
        "electrical",
        "security",
        "landscaping",
        "cleaning",
        "pest_control",
        "general_maintenance",
        "fire_watch",
        "tree_service",
        "other",
      ],
    },
  },
} as const
