// Central API client for the MongoDB/Express backend
// All requests go through Vite proxy → /api/* → http://localhost:5000/api/*

const BASE = '/api';

// ── Token storage (access token only — refresh token is httpOnly cookie) ──────
export const tokenStore = {
  get: () => localStorage.getItem('token'),
  set: (t: string) => localStorage.setItem('token', t),
  clear: () => localStorage.removeItem('token'),
};

// ── Auto-refresh on 401 TOKEN_EXPIRED ────────────────────────────────────────
let isRefreshing = false;
let refreshQueue: Array<(token: string) => void> = [];

async function tryRefresh(): Promise<string | null> {
  try {
    const res = await fetch(`${BASE}/auth/refresh`, {
      method: 'POST',
      credentials: 'include', // sends httpOnly cookie
    });
    if (!res.ok) { tokenStore.clear(); return null; }
    const data = await res.json();
    tokenStore.set(data.token);
    return data.token;
  } catch {
    tokenStore.clear();
    return null;
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = tokenStore.get();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${endpoint}`, { ...options, headers, credentials: 'include' });
  const data = await res.json();

  // Auto-refresh on expired access token
  if (res.status === 401 && data.code === 'TOKEN_EXPIRED') {
    if (!isRefreshing) {
      isRefreshing = true;
      const newToken = await tryRefresh();
      isRefreshing = false;
      refreshQueue.forEach(cb => newToken && cb(newToken));
      refreshQueue = [];
      if (!newToken) throw new Error('Session expired. Please log in again.');
      // Retry original request with new token
      return request<T>(endpoint, options);
    } else {
      return new Promise((resolve, reject) => {
        refreshQueue.push(async (newToken) => {
          try { resolve(await request<T>(endpoint, { ...options, headers: { ...headers, Authorization: `Bearer ${newToken}` } })); }
          catch (e) { reject(e); }
        });
      });
    }
  }

  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data as T;
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export interface AuthUser {
  _id: string;
  fullName: string;
  email: string;
  role: 'donor' | 'volunteer' | 'ngo_admin';
  bio: string;
  phone: string;
  location: string;
  avatarUrl: string;
  totalDonated: number;
  volunteerHours: number;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export const authAPI = {
  register: (data: { fullName: string; email: string; password: string; role: string }) =>
    request<AuthResponse>('/auth/register', { method: 'POST', body: JSON.stringify(data) }),

  login: (data: { email: string; password: string }) =>
    request<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify(data) }),

  refresh: () =>
    request<AuthResponse>('/auth/refresh', { method: 'POST' }),

  logout: () =>
    request<{ message: string }>('/auth/logout', { method: 'POST' }),

  getMe: () => request<{ user: AuthUser }>('/auth/me'),

  updateMe: (data: Partial<AuthUser>) =>
    request<{ user: AuthUser }>('/auth/me', { method: 'PATCH', body: JSON.stringify(data) }),

  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    request<{ message: string }>('/auth/change-password', { method: 'PATCH', body: JSON.stringify(data) }),

  forgotPassword: (email: string) =>
    request<{ message: string; devResetUrl?: string }>('/auth/forgot-password', {
      method: 'POST', body: JSON.stringify({ email }),
    }),

  resetPassword: (data: { token: string; newPassword: string }) =>
    request<AuthResponse>('/auth/reset-password', { method: 'POST', body: JSON.stringify(data) }),

  verifyEmail: (token: string) =>
    request<{ message: string }>('/auth/verify-email', { method: 'POST', body: JSON.stringify({ token }) }),
};

// ── Campaigns ─────────────────────────────────────────────────────────────────

export interface APICampaign {
  _id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  raised: number;
  goal: number;
  donorsCount: number;
  isActive: boolean;
  progressPercent: number;
  createdBy: { fullName: string };
  ngo?: { name: string; logoUrl: string };
  createdAt: string;
}

export const campaignsAPI = {
  getAll: (params?: { category?: string; search?: string; page?: number }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return request<{ campaigns: APICampaign[]; total: number; pages: number }>(`/campaigns${qs ? `?${qs}` : ''}`);
  },

  getById: (id: string) => request<{ campaign: APICampaign }>(`/campaigns/${id}`),

  create: (data: Partial<APICampaign>) =>
    request<{ campaign: APICampaign }>('/campaigns', { method: 'POST', body: JSON.stringify(data) }),

  update: (id: string, data: Partial<APICampaign>) =>
    request<{ campaign: APICampaign }>(`/campaigns/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),

  delete: (id: string) => request<{ message: string }>(`/campaigns/${id}`, { method: 'DELETE' }),
};

// ── Donations ─────────────────────────────────────────────────────────────────

export interface APIDonation {
  _id: string;
  donor: { fullName: string; email: string; avatarUrl: string };
  campaign: { title: string; imageUrl: string };
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  anonymous: boolean;
  createdAt: string;
}

export const donationsAPI = {
  getAll: (page = 1) =>
    request<{ donations: APIDonation[]; total: number; pages: number }>(`/donations?page=${page}`),

  getStats: () =>
    request<{ totalRaised: number; activeCampaigns: number; recentDonations: APIDonation[] }>('/donations/stats'),

  create: (data: { campaignId: string; amount: number; message?: string; anonymous?: boolean }) =>
    request<{ donation: APIDonation }>('/donations', { method: 'POST', body: JSON.stringify(data) }),
};

// ── Events ────────────────────────────────────────────────────────────────────

export interface APIEvent {
  _id: string;
  title: string;
  description: string;
  eventDate: string;
  location: string;
  type: string;
  spotsAvailable: number;
  spotsTotal: number;
  imageUrl: string;
  ngo?: { name: string; logoUrl: string };
  registrations: string[];
  createdAt: string;
}

export const eventsAPI = {
  getAll: (params?: { search?: string; type?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return request<{ events: APIEvent[] }>(`/events${qs ? `?${qs}` : ''}`);
  },

  getById: (id: string) => request<{ event: APIEvent }>(`/events/${id}`),

  create: (data: Partial<APIEvent>) =>
    request<{ event: APIEvent }>('/events', { method: 'POST', body: JSON.stringify(data) }),

  register: (id: string) =>
    request<{ message: string; event: APIEvent }>(`/events/${id}/register`, { method: 'POST' }),

  unregister: (id: string) =>
    request<{ message: string }>(`/events/${id}/register`, { method: 'DELETE' }),
};

// ── Volunteers ────────────────────────────────────────────────────────────────

export interface APIVolunteer {
  _id: string;
  user: string;
  event?: { title: string; eventDate: string; location: string };
  ngo?: { name: string; logoUrl: string };
  hoursLogged: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  skills: string[];
  notes: string;
  createdAt: string;
}

export const volunteersAPI = {
  getMyRecords: () => request<{ records: APIVolunteer[] }>('/volunteers'),

  getStats: () => request<{ totalHours: number; totalVolunteers: number }>('/volunteers/stats'),

  register: (data: { eventId?: string; ngoId?: string; skills?: string[]; notes?: string }) =>
    request<{ record: APIVolunteer }>('/volunteers', { method: 'POST', body: JSON.stringify(data) }),

  logHours: (id: string, hoursLogged: number) =>
    request<{ record: APIVolunteer }>(`/volunteers/${id}/hours`, {
      method: 'PATCH',
      body: JSON.stringify({ hoursLogged }),
    }),
};

// ── NGOs ──────────────────────────────────────────────────────────────────────

export interface APINGO {
  _id: string;
  name: string;
  focus: string;
  description: string;
  logoUrl: string;
  volunteersCount: number;
  rating: number;
  verified: boolean;
  website: string;
  email: string;
}

export const ngosAPI = {
  getAll: (params?: { focus?: string; verified?: boolean }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return request<{ ngos: APINGO[] }>(`/ngos${qs ? `?${qs}` : ''}`);
  },

  getById: (id: string) => request<{ ngo: APINGO }>(`/ngos/${id}`),

  create: (data: Partial<APINGO>) =>
    request<{ ngo: APINGO }>('/ngos', { method: 'POST', body: JSON.stringify(data) }),
};
