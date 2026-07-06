import { supabase } from './supabase';
import type { Database } from './database.types';

type Profile = Database['public']['Tables']['profiles']['Row'];
type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];
type Campaign = Database['public']['Tables']['campaigns']['Row'];
type Donation = Database['public']['Tables']['donations']['Row'];
type Event = Database['public']['Tables']['events']['Row'];
type NGO = Database['public']['Tables']['ngos']['Row'];

// ── Profiles ──────────────────────────────────────────────────────────────────

export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await (supabase
    .from('profiles') as any)
    .select('*')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data as Profile | null;
}

export async function updateProfile(userId: string, updates: ProfileUpdate): Promise<Profile> {
  const { data, error } = await (supabase
    .from('profiles') as any)
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;
  return data as Profile;
}

// ── Campaigns ─────────────────────────────────────────────────────────────────

export async function getCampaigns(category?: string): Promise<Campaign[]> {
  let query = (supabase
    .from('campaigns') as any)
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (category && category !== 'All') {
    query = query.eq('category', category);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Campaign[];
}

export async function getCampaignById(id: string): Promise<Campaign | null> {
  const { data, error } = await (supabase
    .from('campaigns') as any)
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data as Campaign | null;
}

// ── Donations ─────────────────────────────────────────────────────────────────

export async function getDonations(limit = 10): Promise<Donation[]> {
  const { data, error } = await (supabase
    .from('donations') as any)
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as Donation[];
}

export async function getDonationsByUser(userId: string): Promise<Donation[]> {
  const { data, error } = await (supabase
    .from('donations') as any)
    .select('*')
    .eq('donor_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Donation[];
}

export async function createDonation(
  donorId: string,
  campaignId: string,
  amount: number
): Promise<Donation> {
  const { data, error } = await (supabase
    .from('donations') as any)
    .insert({ donor_id: donorId, campaign_id: campaignId, amount, status: 'pending' })
    .select()
    .single();
  if (error) throw error;
  return data as Donation;
}

// ── Events ────────────────────────────────────────────────────────────────────

export async function getEvents(): Promise<Event[]> {
  const { data, error } = await (supabase
    .from('events') as any)
    .select('*')
    .gte('event_date', new Date().toISOString())
    .order('event_date', { ascending: true });
  if (error) throw error;
  return (data ?? []) as Event[];
}

// ── NGOs ──────────────────────────────────────────────────────────────────────

export async function getNGOs(): Promise<NGO[]> {
  const { data, error } = await (supabase
    .from('ngos') as any)
    .select('*')
    .eq('verified', true)
    .order('rating', { ascending: false });
  if (error) throw error;
  return (data ?? []) as NGO[];
}

// ── Dashboard Stats ───────────────────────────────────────────────────────────

export async function getDashboardStats() {
  const [donationsRes, campaignsRes, profilesRes] = await Promise.all([
    (supabase.from('donations') as any).select('amount').eq('status', 'completed'),
    (supabase.from('campaigns') as any).select('id').eq('is_active', true),
    (supabase.from('profiles') as any).select('volunteer_hours'),
  ]);

  const totalRaised = ((donationsRes.data ?? []) as { amount: number }[]).reduce((sum, d) => sum + d.amount, 0);
  const activeCampaigns = ((campaignsRes.data ?? []) as unknown[]).length;
  const totalHours = ((profilesRes.data ?? []) as { volunteer_hours: number }[]).reduce((sum, p) => sum + (p.volunteer_hours ?? 0), 0);
  const totalVolunteers = ((profilesRes.data ?? []) as unknown[]).length;

  return { totalRaised, activeCampaigns, totalHours, totalVolunteers };
}
