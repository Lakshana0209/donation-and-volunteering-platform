export interface Campaign {
  id: number;
  title: string;
  category: string;
  image: string;
  raised: number;
  goal: number;
  donors: number;
}

export interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  type: string;
  spots: number;
}

export interface NGO {
  id: number;
  name: string;
  focus: string;
  volunteers: number;
  rating: number;
  logo: string;
}

export interface Donation {
  id: number;
  donor: string;
  campaign: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface StatCard {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
}
