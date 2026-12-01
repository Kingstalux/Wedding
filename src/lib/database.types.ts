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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      admins: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      checkins: {
        Row: {
          checked_in_at: string
          event_id: string
          guest_id: string
        }
        ComputedFields: never
        Insert: {
          checked_in_at?: string
          event_id: string
          guest_id: string
        }
        Update: {
          checked_in_at?: string
          event_id?: string
          guest_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "checkins_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checkins_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guest_list"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checkins_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          created_at: string
          ends_at: string | null
          id: string
          maps_url: string | null
          sort: number
          starts_at: string
          title_en: string
          title_fr: string
          venue: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at?: string | null
          id?: string
          maps_url?: string | null
          sort?: number
          starts_at: string
          title_en: string
          title_fr?: string
          venue?: string
          visible?: boolean
        }
        Update: {
          created_at?: string
          ends_at?: string | null
          id?: string
          maps_url?: string | null
          sort?: number
          starts_at?: string
          title_en?: string
          title_fr?: string
          venue?: string
          visible?: boolean
        }
        Relationships: []
      }
      gallery_photos: {
        Row: {
          created_at: string
          height: number | null
          id: string
          path: string
          sort: number
          width: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          height?: number | null
          id?: string
          path: string
          sort?: number
          width?: number | null
        }
        Update: {
          created_at?: string
          height?: number | null
          id?: string
          path?: string
          sort?: number
          width?: number | null
        }
        Relationships: []
      }
      gift_announcements: {
        Row: {
          amount_fcfa: number | null
          created_at: string
          guest_id: string
          id: string
          message: string
          method: Database["public"]["Enums"]["gift_method"]
          received: boolean
        }
        ComputedFields: never
        Insert: {
          amount_fcfa?: number | null
          created_at?: string
          guest_id: string
          id?: string
          message?: string
          method: Database["public"]["Enums"]["gift_method"]
          received?: boolean
        }
        Update: {
          amount_fcfa?: number | null
          created_at?: string
          guest_id?: string
          id?: string
          message?: string
          method?: Database["public"]["Enums"]["gift_method"]
          received?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "gift_announcements_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guest_list"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_announcements_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
        ]
      }
      gift_categories: {
        Row: {
          created_at: string
          id: string
          name_en: string
          name_fr: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name_en: string
          name_fr?: string
          sort?: number
        }
        Update: {
          created_at?: string
          id?: string
          name_en?: string
          name_fr?: string
          sort?: number
        }
        Relationships: []
      }
      gift_reservations: {
        Row: {
          created_at: string
          gift_id: string
          guest_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gift_id: string
          guest_id: string
        }
        Update: {
          created_at?: string
          gift_id?: string
          guest_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gift_reservations_gift_id_fkey"
            columns: ["gift_id"]
            isOneToOne: false
            referencedRelation: "registry_gifts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_reservations_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guest_list"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_reservations_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
        ]
      }
      guests: {
        Row: {
          created_at: string
          deleted_at: string | null
          first_opened_at: string | null
          id: string
          invite_sent_at: string | null
          lang: string | null
          last_opened_at: string | null
          late_reply: boolean
          name: string
          open_count: number
          partner_name: string | null
          partner_phone: string | null
          pass_code: string
          phone: string | null
          table_locked: boolean
          table_no: number | null
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          first_opened_at?: string | null
          id?: string
          invite_sent_at?: string | null
          lang?: string | null
          last_opened_at?: string | null
          late_reply?: boolean
          name: string
          open_count?: number
          partner_name?: string | null
          partner_phone?: string | null
          pass_code?: string
          phone?: string | null
          table_locked?: boolean
          table_no?: number | null
          token?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          first_opened_at?: string | null
          id?: string
          invite_sent_at?: string | null
          lang?: string | null
          last_opened_at?: string | null
          late_reply?: boolean
          name?: string
          open_count?: number
          partner_name?: string | null
          partner_phone?: string | null
          pass_code?: string
          phone?: string | null
          table_locked?: boolean
          table_no?: number | null
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      registry_gifts: {
        Row: {
          category_id: string
          created_at: string
          description_en: string
          description_fr: string
          id: string
          photo_path: string | null
          sort: number
          title_en: string
          title_fr: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string
          description_en?: string
          description_fr?: string
          id?: string
          photo_path?: string | null
          sort?: number
          title_en: string
          title_fr?: string
        }
        Update: {
          category_id?: string
          created_at?: string
          description_en?: string
          description_fr?: string
          id?: string
          photo_path?: string | null
          sort?: number
          title_en?: string
          title_fr?: string
        }
        Relationships: [
          {
            foreignKeyName: "registry_gifts_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "gift_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      reservations: {
        Row: {
          created_at: string
          id: string
          label: string
          note: string
          seats: number
          table_no: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label: string
          note?: string
          seats: number
          table_no: number
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          note?: string
          seats?: number
          table_no?: number
        }
        Relationships: []
      }
      rsvps: {
        Row: {
          attending: boolean
          days: string
          guest_id: string
          responded_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attending: boolean
          days?: string
          guest_id: string
          responded_at?: string
          updated_at?: string
        }
        Update: {
          attending?: boolean
          days?: string
          guest_id?: string
          responded_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rsvps_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: true
            referencedRelation: "guest_list"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rsvps_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: true
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
        ]
      }
      settings: {
        Row: {
          bride: string
          city: string
          close_replies: boolean
          countdown_at: string
          dress_en: string
          dress_fr: string
          gift_box_note_en: string
          gift_box_note_fr: string
          groom: string
          hero_mobile_path: string | null
          hero_path: string | null
          hero_text_side: string
          id: boolean
          momo_name: string | null
          momo_number: string | null
          music_path: string | null
          music_title: string | null
          om_name: string | null
          om_number: string | null
          rsvp_deadline: string | null
          show_dress: boolean
          show_gallery: boolean
          show_gift_box: boolean
          show_gifts: boolean
          show_momo: boolean
          show_om: boolean
          show_tables: boolean
          show_wishes: boolean
          show_word: boolean
          table_capacity: number
          table_count: number
          updated_at: string
          wa_template_couple_en: string
          wa_template_couple_fr: string
          wa_template_en: string
          wa_template_fr: string
          word_en: string
          word_fr: string
          word_photo_path: string | null
        }
        ComputedFields: never
        Insert: {
          bride?: string
          city?: string
          close_replies?: boolean
          countdown_at?: string
          dress_en?: string
          dress_fr?: string
          gift_box_note_en?: string
          gift_box_note_fr?: string
          groom?: string
          hero_mobile_path?: string | null
          hero_path?: string | null
          hero_text_side?: string
          id?: boolean
          momo_name?: string | null
          momo_number?: string | null
          music_path?: string | null
          music_title?: string | null
          om_name?: string | null
          om_number?: string | null
          rsvp_deadline?: string | null
          show_dress?: boolean
          show_gallery?: boolean
          show_gift_box?: boolean
          show_gifts?: boolean
          show_momo?: boolean
          show_om?: boolean
          show_tables?: boolean
          show_wishes?: boolean
          show_word?: boolean
          table_capacity?: number
          table_count?: number
          updated_at?: string
          wa_template_couple_en?: string
          wa_template_couple_fr?: string
          wa_template_en?: string
          wa_template_fr?: string
          word_en?: string
          word_fr?: string
          word_photo_path?: string | null
        }
        Update: {
          bride?: string
          city?: string
          close_replies?: boolean
          countdown_at?: string
          dress_en?: string
          dress_fr?: string
          gift_box_note_en?: string
          gift_box_note_fr?: string
          groom?: string
          hero_mobile_path?: string | null
          hero_path?: string | null
          hero_text_side?: string
          id?: boolean
          momo_name?: string | null
          momo_number?: string | null
          music_path?: string | null
          music_title?: string | null
          om_name?: string | null
          om_number?: string | null
          rsvp_deadline?: string | null
          show_dress?: boolean
          show_gallery?: boolean
          show_gift_box?: boolean
          show_gifts?: boolean
          show_momo?: boolean
          show_om?: boolean
          show_tables?: boolean
          show_wishes?: boolean
          show_word?: boolean
          table_capacity?: number
          table_count?: number
          updated_at?: string
          wa_template_couple_en?: string
          wa_template_couple_fr?: string
          wa_template_en?: string
          wa_template_fr?: string
          word_en?: string
          word_fr?: string
          word_photo_path?: string | null
        }
        Relationships: []
      }
      table_seats: {
        Row: {
          seats: number
          table_no: number
        }
        ComputedFields: never
        Insert: {
          seats: number
          table_no: number
        }
        Update: {
          seats?: number
          table_no?: number
        }
        Relationships: []
      }
      wishes: {
        Row: {
          created_at: string
          guest_id: string
          hidden: boolean
          id: string
          message: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          guest_id: string
          hidden?: boolean
          id?: string
          message: string
        }
        Update: {
          created_at?: string
          guest_id?: string
          hidden?: boolean
          id?: string
          message?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishes_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guest_list"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wishes_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      guest_list: {
        Row: {
          attending: boolean | null
          created_at: string | null
          days: string | null
          deleted_at: string | null
          first_opened_at: string | null
          id: string | null
          invite_sent_at: string | null
          lang: string | null
          last_checked_in_at: string | null
          last_opened_at: string | null
          late_reply: boolean | null
          name: string | null
          open_count: number | null
          partner_name: string | null
          partner_phone: string | null
          pass_code: string | null
          phone: string | null
          responded_at: string | null
          seats: number | null
          table_locked: boolean | null
          table_no: number | null
          token: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      announce_gift: {
        Args: {
          p_amount?: number
          p_message?: string
          p_method: Database["public"]["Enums"]["gift_method"]
          p_token: string
        }
        Returns: undefined
      }
      cancel_gift_reservation: {
        Args: { p_gift_id: string; p_token: string }
        Returns: undefined
      }
      check_in: { Args: { p_code: string; p_event_id: string }; Returns: Json }
      dashboard_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      delete_own_wish: {
        Args: { p_token: string; p_wish_id: string }
        Returns: boolean
      }
      get_invitation: {
        Args: { p_preview?: boolean; p_token: string }
        Returns: Json
      }
      get_registry: { Args: { p_token: string }; Returns: Json }
      import_guests: {
        Args: { p_apply?: boolean; p_remove_missing?: boolean; p_rows: Json }
        Returns: Json
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      mark_invite_sent: { Args: { p_guest_id: string }; Returns: undefined }
      move_guest: {
        Args: { p_guest_id: string; p_table: number }
        Returns: undefined
      }
      read_pass: { Args: { p_code: string }; Returns: Json }
      regenerate_token: { Args: { p_guest_id: string }; Returns: string }
      reserve_gift: {
        Args: { p_gift_id: string; p_token: string }
        Returns: undefined
      }
      restore_guest: { Args: { p_guest_id: string }; Returns: boolean }
      seat_waiting: { Args: Record<PropertyKey, never>; Returns: number }
      set_language: {
        Args: { p_lang: string; p_token: string }
        Returns: undefined
      }
      submit_rsvp: {
        Args: {
          p_attending: boolean
          p_days?: string
          p_token: string
          p_wish?: string
        }
        Returns: Json
      }
    }
    Enums: {
      gift_method: "momo" | "orange" | "cash"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      gift_method: ["momo", "orange", "cash"],
    },
  },
} as const
