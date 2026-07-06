import type { Campaign, Event, NGO, Donation } from './types';

export const campaigns: Campaign[] = [
  {
    id: 1,
    title: 'Clean Water for Rural Communities',
    category: 'Environment',
    image: 'https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?w=400&h=220&fit=crop',
    raised: 42500,
    goal: 60000,
    donors: 312,
  },
  {
    id: 2,
    title: 'Education for Underprivileged Children',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=220&fit=crop',
    raised: 28900,
    goal: 50000,
    donors: 198,
  },
  {
    id: 3,
    title: 'Hunger Relief Food Drive 2025',
    category: 'Food & Nutrition',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=220&fit=crop',
    raised: 15200,
    goal: 25000,
    donors: 145,
  },
];

export const events: Event[] = [
  {
    id: 1,
    title: 'Community Tree Plantation Drive',
    date: 'Jan 25, 2025',
    location: 'Central Park, New York',
    type: 'Environment',
    spots: 45,
  },
  {
    id: 2,
    title: 'Annual Charity Gala Dinner',
    date: 'Feb 10, 2025',
    location: 'Grand Ballroom, Chicago',
    type: 'Fundraiser',
    spots: 120,
  },
  {
    id: 3,
    title: 'Youth Skill Development Workshop',
    date: 'Feb 18, 2025',
    location: 'Community Center, Austin',
    type: 'Education',
    spots: 30,
  },
];

export const ngos: NGO[] = [
  { id: 1, name: 'GreenEarth Foundation', focus: 'Environment', volunteers: 1240, rating: 4.9, logo: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=80&h=80&fit=crop' },
  { id: 2, name: 'Hope Education Trust', focus: 'Education', volunteers: 890, rating: 4.8, logo: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=80&h=80&fit=crop' },
  { id: 3, name: 'FeedTheWorld NGO', focus: 'Hunger Relief', volunteers: 2100, rating: 4.7, logo: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=80&h=80&fit=crop' },
  { id: 4, name: 'HealthBridge Initiative', focus: 'Healthcare', volunteers: 670, rating: 4.9, logo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=80&h=80&fit=crop' },
];

export const donations: Donation[] = [
  { id: 1, donor: 'Sarah Johnson', campaign: 'Clean Water Project', amount: 250, date: 'Jan 15, 2025', status: 'Completed' },
  { id: 2, donor: 'Michael Chen', campaign: 'Education Fund', amount: 500, date: 'Jan 14, 2025', status: 'Completed' },
  { id: 3, donor: 'Emily Rodriguez', campaign: 'Hunger Relief', amount: 150, date: 'Jan 13, 2025', status: 'Pending' },
  { id: 4, donor: 'David Kim', campaign: 'Clean Water Project', amount: 1000, date: 'Jan 12, 2025', status: 'Completed' },
  { id: 5, donor: 'Lisa Thompson', campaign: 'Tree Plantation', amount: 75, date: 'Jan 11, 2025', status: 'Failed' },
];
