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
    PostgrestVersion: "14.5"
  }
  api: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      agent_command_summaries: {
        Row: {
          actor_type: string | null
          command_type: string | null
          created_at: string | null
          dog_id: string | null
          id: string | null
          requires_approval: boolean | null
          status: Database["public"]["Enums"]["agent_command_status"] | null
          updated_at: string | null
        }
        Insert: {
          actor_type?: string | null
          command_type?: string | null
          created_at?: string | null
          dog_id?: string | null
          id?: string | null
          requires_approval?: boolean | null
          status?: Database["public"]["Enums"]["agent_command_status"] | null
          updated_at?: string | null
        }
        Update: {
          actor_type?: string | null
          command_type?: string | null
          created_at?: string | null
          dog_id?: string | null
          id?: string | null
          requires_approval?: boolean | null
          status?: Database["public"]["Enums"]["agent_command_status"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_commands_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "my_dogs"
            referencedColumns: ["id"]
          },
        ]
      }
      my_dogs: {
        Row: {
          birth_date: string | null
          breed: string | null
          created_at: string | null
          id: string | null
          my_role: Database["public"]["Enums"]["guardian_role"] | null
          name: string | null
          profile_image_url: string | null
          sex: Database["public"]["Enums"]["dog_sex"] | null
          updated_at: string | null
          weight_kg: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      agent_approvals: {
        Row: {
          approval_note: string | null
          approved_by: string | null
          command_id: string
          created_at: string
          dog_id: string
          id: string
          requested_by: string | null
          status: Database["public"]["Enums"]["approval_status"]
          updated_at: string
        }
        Insert: {
          approval_note?: string | null
          approved_by?: string | null
          command_id: string
          created_at?: string
          dog_id: string
          id?: string
          requested_by?: string | null
          status?: Database["public"]["Enums"]["approval_status"]
          updated_at?: string
        }
        Update: {
          approval_note?: string | null
          approved_by?: string | null
          command_id?: string
          created_at?: string
          dog_id?: string
          id?: string
          requested_by?: string | null
          status?: Database["public"]["Enums"]["approval_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_approvals_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_approvals_command_id_fkey"
            columns: ["command_id"]
            isOneToOne: true
            referencedRelation: "agent_commands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_approvals_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_approvals_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_agent_approvals_command_dog"
            columns: ["command_id", "dog_id"]
            isOneToOne: false
            referencedRelation: "agent_commands"
            referencedColumns: ["id", "dog_id"]
          },
        ]
      }
      agent_commands: {
        Row: {
          actor_type: string
          actor_user_id: string | null
          command_payload: Json
          command_type: string
          created_at: string
          dedupe_key: string | null
          dog_id: string
          id: string
          idempotency_key: string
          requires_approval: boolean
          status: Database["public"]["Enums"]["agent_command_status"]
          updated_at: string
        }
        Insert: {
          actor_type: string
          actor_user_id?: string | null
          command_payload?: Json
          command_type: string
          created_at?: string
          dedupe_key?: string | null
          dog_id: string
          id?: string
          idempotency_key: string
          requires_approval?: boolean
          status?: Database["public"]["Enums"]["agent_command_status"]
          updated_at?: string
        }
        Update: {
          actor_type?: string
          actor_user_id?: string | null
          command_payload?: Json
          command_type?: string
          created_at?: string
          dedupe_key?: string | null
          dog_id?: string
          id?: string
          idempotency_key?: string
          requires_approval?: boolean
          status?: Database["public"]["Enums"]["agent_command_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_commands_actor_user_id_fkey"
            columns: ["actor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_commands_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_notifications: {
        Row: {
          body: string | null
          created_at: string
          data: Json | null
          dog_id: string
          id: string
          notification_type: string
          read_at: string | null
          title: string
          user_id: string | null
        }
        Insert: {
          body?: string | null
          created_at?: string
          data?: Json | null
          dog_id: string
          id?: string
          notification_type: string
          read_at?: string | null
          title: string
          user_id?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          data?: Json | null
          dog_id?: string
          id?: string
          notification_type?: string
          read_at?: string | null
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_notifications_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_runs: {
        Row: {
          attempt_count: number
          command_id: string
          created_at: string
          dog_id: string
          error_code: string | null
          error_message: string | null
          finished_at: string | null
          id: string
          run_status: string
          runner_name: string | null
          started_at: string | null
        }
        Insert: {
          attempt_count?: number
          command_id: string
          created_at?: string
          dog_id: string
          error_code?: string | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          run_status: string
          runner_name?: string | null
          started_at?: string | null
        }
        Update: {
          attempt_count?: number
          command_id?: string
          created_at?: string
          dog_id?: string
          error_code?: string | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          run_status?: string
          runner_name?: string | null
          started_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_runs_command_id_fkey"
            columns: ["command_id"]
            isOneToOne: false
            referencedRelation: "agent_commands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_runs_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_agent_runs_command_dog"
            columns: ["command_id", "dog_id"]
            isOneToOne: false
            referencedRelation: "agent_commands"
            referencedColumns: ["id", "dog_id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          actor_type: string
          created_at: string
          dog_id: string | null
          id: string
          metadata: Json
          result_status: string
          target_id: string | null
          target_type: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          actor_type: string
          created_at?: string
          dog_id?: string | null
          id?: string
          metadata?: Json
          result_status: string
          target_id?: string | null
          target_type: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_type?: string
          created_at?: string
          dog_id?: string | null
          id?: string
          metadata?: Json
          result_status?: string
          target_id?: string | null
          target_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
        ]
      }
      behavior_analysis: {
        Row: {
          alert_draft: Json | null
          analysis_model_version: string | null
          behavior_tags: string[] | null
          coaching_preview: string | null
          created_at: string
          dog_id: string
          evidence: Json | null
          id: string
          pose_session_id: string | null
          processing_duration_ms: number | null
          result_status: Database["public"]["Enums"]["analysis_result_status"]
          risk_flags: Json | null
          scores: Json
          summary: string | null
          training_recommendation: Json | null
          updated_at: string
        }
        Insert: {
          alert_draft?: Json | null
          analysis_model_version?: string | null
          behavior_tags?: string[] | null
          coaching_preview?: string | null
          created_at?: string
          dog_id: string
          evidence?: Json | null
          id?: string
          pose_session_id?: string | null
          processing_duration_ms?: number | null
          result_status?: Database["public"]["Enums"]["analysis_result_status"]
          risk_flags?: Json | null
          scores?: Json
          summary?: string | null
          training_recommendation?: Json | null
          updated_at?: string
        }
        Update: {
          alert_draft?: Json | null
          analysis_model_version?: string | null
          behavior_tags?: string[] | null
          coaching_preview?: string | null
          created_at?: string
          dog_id?: string
          evidence?: Json | null
          id?: string
          pose_session_id?: string | null
          processing_duration_ms?: number | null
          result_status?: Database["public"]["Enums"]["analysis_result_status"]
          risk_flags?: Json | null
          scores?: Json
          summary?: string | null
          training_recommendation?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "behavior_analysis_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "behavior_analysis_pose_session_id_fkey"
            columns: ["pose_session_id"]
            isOneToOne: false
            referencedRelation: "pose_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      behavior_logs: {
        Row: {
          antecedent: string | null
          behavior: string | null
          behavior_type: string | null
          consequence: string | null
          created_at: string
          dog_id: string
          duration_seconds: number | null
          id: string
          intensity: number | null
          is_quick_log: boolean | null
          notes: string | null
          occurred_at: string
          recorded_by: string | null
          tags: string[] | null
          updated_at: string
        }
        Insert: {
          antecedent?: string | null
          behavior?: string | null
          behavior_type?: string | null
          consequence?: string | null
          created_at?: string
          dog_id: string
          duration_seconds?: number | null
          id?: string
          intensity?: number | null
          is_quick_log?: boolean | null
          notes?: string | null
          occurred_at?: string
          recorded_by?: string | null
          tags?: string[] | null
          updated_at?: string
        }
        Update: {
          antecedent?: string | null
          behavior?: string | null
          behavior_type?: string | null
          consequence?: string | null
          created_at?: string
          dog_id?: string
          duration_seconds?: number | null
          id?: string
          intensity?: number | null
          is_quick_log?: boolean | null
          notes?: string | null
          occurred_at?: string
          recorded_by?: string | null
          tags?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "behavior_logs_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "behavior_logs_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dog_env: {
        Row: {
          alone_hours_per_day: number | null
          behavior_severity: string | null
          created_at: string
          dog_id: string
          energy_level: string | null
          exercise_minutes_daily: number | null
          extended_meta: Json | null
          has_yard: boolean | null
          health_conditions: Json | null
          household_size: number | null
          id: string
          living_type: string | null
          medications: Json | null
          other_pets: Json | null
          past_training: Json | null
          primary_concerns: string[] | null
          temperament_tags: string[] | null
          triggers: Json | null
          updated_at: string
        }
        Insert: {
          alone_hours_per_day?: number | null
          behavior_severity?: string | null
          created_at?: string
          dog_id: string
          energy_level?: string | null
          exercise_minutes_daily?: number | null
          extended_meta?: Json | null
          has_yard?: boolean | null
          health_conditions?: Json | null
          household_size?: number | null
          id?: string
          living_type?: string | null
          medications?: Json | null
          other_pets?: Json | null
          past_training?: Json | null
          primary_concerns?: string[] | null
          temperament_tags?: string[] | null
          triggers?: Json | null
          updated_at?: string
        }
        Update: {
          alone_hours_per_day?: number | null
          behavior_severity?: string | null
          created_at?: string
          dog_id?: string
          energy_level?: string | null
          exercise_minutes_daily?: number | null
          extended_meta?: Json | null
          has_yard?: boolean | null
          health_conditions?: Json | null
          household_size?: number | null
          id?: string
          living_type?: string | null
          medications?: Json | null
          other_pets?: Json | null
          past_training?: Json | null
          primary_concerns?: string[] | null
          temperament_tags?: string[] | null
          triggers?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dog_env_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: true
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
        ]
      }
      dog_invites: {
        Row: {
          accepted_by: string | null
          created_at: string
          created_by: string
          dog_id: string
          email_or_phone: string
          expires_at: string
          id: string
          invite_token: string
          role: Database["public"]["Enums"]["guardian_role"]
          status: Database["public"]["Enums"]["invite_status"]
        }
        Insert: {
          accepted_by?: string | null
          created_at?: string
          created_by: string
          dog_id: string
          email_or_phone: string
          expires_at: string
          id?: string
          invite_token: string
          role: Database["public"]["Enums"]["guardian_role"]
          status?: Database["public"]["Enums"]["invite_status"]
        }
        Update: {
          accepted_by?: string | null
          created_at?: string
          created_by?: string
          dog_id?: string
          email_or_phone?: string
          expires_at?: string
          id?: string
          invite_token?: string
          role?: Database["public"]["Enums"]["guardian_role"]
          status?: Database["public"]["Enums"]["invite_status"]
        }
        Relationships: [
          {
            foreignKeyName: "dog_invites_accepted_by_fkey"
            columns: ["accepted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dog_invites_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dog_invites_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
        ]
      }
      dog_memberships: {
        Row: {
          accepted_at: string | null
          created_at: string
          dog_id: string
          id: string
          invited_by: string | null
          revoked_at: string | null
          role: Database["public"]["Enums"]["guardian_role"]
          status: Database["public"]["Enums"]["membership_status"]
          updated_at: string
          user_id: string
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string
          dog_id: string
          id?: string
          invited_by?: string | null
          revoked_at?: string | null
          role: Database["public"]["Enums"]["guardian_role"]
          status?: Database["public"]["Enums"]["membership_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          dog_id?: string
          id?: string
          invited_by?: string | null
          revoked_at?: string | null
          role?: Database["public"]["Enums"]["guardian_role"]
          status?: Database["public"]["Enums"]["membership_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dog_memberships_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dog_memberships_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dog_memberships_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dog_notification_settings: {
        Row: {
          approval_required_for_external_send: boolean
          automation_mode: Database["public"]["Enums"]["automation_mode"]
          created_at: string
          dog_id: string
          id: string
          quiet_hours: Json | null
          shared_alerts_enabled: boolean
          updated_at: string
        }
        Insert: {
          approval_required_for_external_send?: boolean
          automation_mode?: Database["public"]["Enums"]["automation_mode"]
          created_at?: string
          dog_id: string
          id?: string
          quiet_hours?: Json | null
          shared_alerts_enabled?: boolean
          updated_at?: string
        }
        Update: {
          approval_required_for_external_send?: boolean
          automation_mode?: Database["public"]["Enums"]["automation_mode"]
          created_at?: string
          dog_id?: string
          id?: string
          quiet_hours?: Json | null
          shared_alerts_enabled?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dog_notification_settings_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: true
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
        ]
      }
      dogs: {
        Row: {
          birth_date: string | null
          breed: string | null
          created_at: string
          id: string
          name: string
          primary_guardian_user_id: string | null
          profile_image_url: string | null
          sex: Database["public"]["Enums"]["dog_sex"] | null
          updated_at: string
          weight_kg: number | null
        }
        Insert: {
          birth_date?: string | null
          breed?: string | null
          created_at?: string
          id?: string
          name: string
          primary_guardian_user_id?: string | null
          profile_image_url?: string | null
          sex?: Database["public"]["Enums"]["dog_sex"] | null
          updated_at?: string
          weight_kg?: number | null
        }
        Update: {
          birth_date?: string | null
          breed?: string | null
          created_at?: string
          id?: string
          name?: string
          primary_guardian_user_id?: string | null
          profile_image_url?: string | null
          sex?: Database["public"]["Enums"]["dog_sex"] | null
          updated_at?: string
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dogs_primary_guardian_user_id_fkey"
            columns: ["primary_guardian_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      muscle_analysis: {
        Row: {
          activity_score: number | null
          created_at: string
          detailed_scores: Json | null
          dog_id: string
          id: string
          model_version: string | null
          muscle_groups: Json | null
          session_id: string
          stability_score: number | null
          stress_score: number | null
          symmetry_score: number | null
        }
        Insert: {
          activity_score?: number | null
          created_at?: string
          detailed_scores?: Json | null
          dog_id: string
          id?: string
          model_version?: string | null
          muscle_groups?: Json | null
          session_id: string
          stability_score?: number | null
          stress_score?: number | null
          symmetry_score?: number | null
        }
        Update: {
          activity_score?: number | null
          created_at?: string
          detailed_scores?: Json | null
          dog_id?: string
          id?: string
          model_version?: string | null
          muscle_groups?: Json | null
          session_id?: string
          stability_score?: number | null
          stress_score?: number | null
          symmetry_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "muscle_analysis_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "muscle_analysis_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "pose_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      pose_keypoints: {
        Row: {
          created_at: string
          frame_number: number
          id: string
          keypoints: Json
          overall_confidence: number | null
          session_id: string
          timestamp_ms: number
        }
        Insert: {
          created_at?: string
          frame_number: number
          id?: string
          keypoints: Json
          overall_confidence?: number | null
          session_id: string
          timestamp_ms: number
        }
        Update: {
          created_at?: string
          frame_number?: number
          id?: string
          keypoints?: Json
          overall_confidence?: number | null
          session_id?: string
          timestamp_ms?: number
        }
        Relationships: [
          {
            foreignKeyName: "pose_keypoints_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "pose_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      pose_sessions: {
        Row: {
          created_at: string
          dog_id: string
          error_message: string | null
          file_size_bytes: number | null
          frame_count: number | null
          id: string
          model_version: string | null
          processing_completed_at: string | null
          processing_duration_ms: number | null
          processing_started_at: string | null
          status: Database["public"]["Enums"]["analysis_status"]
          updated_at: string
          uploaded_by: string | null
          video_duration_seconds: number | null
          video_storage_path: string | null
        }
        Insert: {
          created_at?: string
          dog_id: string
          error_message?: string | null
          file_size_bytes?: number | null
          frame_count?: number | null
          id?: string
          model_version?: string | null
          processing_completed_at?: string | null
          processing_duration_ms?: number | null
          processing_started_at?: string | null
          status?: Database["public"]["Enums"]["analysis_status"]
          updated_at?: string
          uploaded_by?: string | null
          video_duration_seconds?: number | null
          video_storage_path?: string | null
        }
        Update: {
          created_at?: string
          dog_id?: string
          error_message?: string | null
          file_size_bytes?: number | null
          frame_count?: number | null
          id?: string
          model_version?: string | null
          processing_completed_at?: string | null
          processing_duration_ms?: number | null
          processing_started_at?: string | null
          status?: Database["public"]["Enums"]["analysis_status"]
          updated_at?: string
          uploaded_by?: string | null
          video_duration_seconds?: number | null
          video_storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pose_sessions_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pose_sessions_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          onboarding_completed: boolean
          onboarding_completed_at: string | null
          timezone: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          onboarding_completed?: boolean
          onboarding_completed_at?: string | null
          timezone?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          onboarding_completed?: boolean
          onboarding_completed_at?: string | null
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          analysis_id: string | null
          content: Json
          created_at: string
          dog_id: string
          expires_at: string | null
          id: string
          report_type: string
          share_token: string | null
          shared_at: string | null
          title: string | null
        }
        Insert: {
          analysis_id?: string | null
          content?: Json
          created_at?: string
          dog_id: string
          expires_at?: string | null
          id?: string
          report_type: string
          share_token?: string | null
          shared_at?: string | null
          title?: string | null
        }
        Update: {
          analysis_id?: string | null
          content?: Json
          created_at?: string
          dog_id?: string
          expires_at?: string | null
          id?: string
          report_type?: string
          share_token?: string | null
          shared_at?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reports_analysis_id_fkey"
            columns: ["analysis_id"]
            isOneToOne: false
            referencedRelation: "behavior_analysis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_dog_id_fkey"
            columns: ["dog_id"]
            isOneToOne: false
            referencedRelation: "dogs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_settings: {
        Row: {
          ai_persona: Json | null
          created_at: string
          id: string
          language: string | null
          marketing_agreed: boolean | null
          marketing_agreed_at: string | null
          notification_enabled: boolean
          notification_pref: Json | null
          updated_at: string
          user_id: string
        }
        Insert: {
          ai_persona?: Json | null
          created_at?: string
          id?: string
          language?: string | null
          marketing_agreed?: boolean | null
          marketing_agreed_at?: string | null
          notification_enabled?: boolean
          notification_pref?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_persona?: Json | null
          created_at?: string
          id?: string
          language?: string | null
          marketing_agreed?: boolean | null
          marketing_agreed_at?: string | null
          notification_enabled?: boolean
          notification_pref?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_settings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      agent_command_status:
        | "queued"
        | "processing"
        | "approved"
        | "rejected"
        | "completed"
        | "failed"
        | "expired"
      analysis_result_status: "normal" | "caution" | "risk"
      analysis_status: "queued" | "processing" | "completed" | "failed"
      approval_status:
        | "proposed"
        | "approved"
        | "rejected"
        | "executed"
        | "expired"
      automation_mode: "manual" | "assisted" | "auto"
      dog_sex: "male" | "female" | "male_neutered" | "female_neutered"
      guardian_role: "primary_guardian" | "guardian" | "viewer"
      invite_status: "pending" | "accepted" | "expired" | "revoked"
      membership_status: "pending" | "active" | "revoked" | "left"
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
  api: {
    Enums: {},
  },
  public: {
    Enums: {
      agent_command_status: [
        "queued",
        "processing",
        "approved",
        "rejected",
        "completed",
        "failed",
        "expired",
      ],
      analysis_result_status: ["normal", "caution", "risk"],
      analysis_status: ["queued", "processing", "completed", "failed"],
      approval_status: [
        "proposed",
        "approved",
        "rejected",
        "executed",
        "expired",
      ],
      automation_mode: ["manual", "assisted", "auto"],
      dog_sex: ["male", "female", "male_neutered", "female_neutered"],
      guardian_role: ["primary_guardian", "guardian", "viewer"],
      invite_status: ["pending", "accepted", "expired", "revoked"],
      membership_status: ["pending", "active", "revoked", "left"],
    },
  },
} as const
