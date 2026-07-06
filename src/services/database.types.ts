export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          bio: string | null;
          phone: string | null;
          location: string | null;
          role: 'donor' | 'volunteer' | 'ngo_admin';
          avatar_url: string | null;
          total_donated: number;
          volunteer_hours: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          bio?: string | null;
          phone?: string | null;
          location?: string | null;
          role?: 'donor' | 'volunteer' | 'ngo_admin';
          avatar_url?: string | null;
          total_donated?: number;
          volunteer_hours?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string | null;
          bio?: string | null;
          phone?: string | null;
          location?: string | null;
          role?: 'donor' | 'volunteer' | 'ngo_admin';
          avatar_url?: string | null;
          total_donated?: number;
          volunteer_hours?: number;
          updated_at?: string;
        };
      };
      campaigns: {
        Row: {
          id: string;
          title: string;
          category: string;
          description: string | null;
          image_url: string | null;
          raised: number;
          goal: number;
          donors_count: number;
          is_active: boolean;
          created_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          category: string;
          description?: string | null;
          image_url?: string | null;
          raised?: number;
          goal: number;
          donors_count?: number;
          is_active?: boolean;
          created_by: string;
          created_at?: string;
        };
        Update: {
          title?: string;
          category?: string;
          description?: string | null;
          image_url?: string | null;
          raised?: number;
          goal?: number;
          donors_count?: number;
          is_active?: boolean;
        };
      };
      donations: {
        Row: {
          id: string;
          donor_id: string;
          campaign_id: string;
          amount: number;
          status: 'completed' | 'pending' | 'failed';
          created_at: string;
        };
        Insert: {
          id?: string;
          donor_id: string;
          campaign_id: string;
          amount: number;
          status?: 'completed' | 'pending' | 'failed';
          created_at?: string;
        };
        Update: {
          status?: 'completed' | 'pending' | 'failed';
        };
      };
      events: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          event_date: string;
          location: string;
          type: string;
          spots_available: number;
          created_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          event_date: string;
          location: string;
          type: string;
          spots_available?: number;
          created_by: string;
          created_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          event_date?: string;
          location?: string;
          type?: string;
          spots_available?: number;
        };
      };
      ngos: {
        Row: {
          id: string;
          name: string;
          focus: string;
          description: string | null;
          logo_url: string | null;
          volunteers_count: number;
          rating: number;
          verified: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          focus: string;
          description?: string | null;
          logo_url?: string | null;
          volunteers_count?: number;
          rating?: number;
          verified?: boolean;
          created_at?: string;
        };
        Update: {
          name?: string;
          focus?: string;
          description?: string | null;
          logo_url?: string | null;
          volunteers_count?: number;
          rating?: number;
          verified?: boolean;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: 'donor' | 'volunteer' | 'ngo_admin';
      donation_status: 'completed' | 'pending' | 'failed';
    };
  };
}
