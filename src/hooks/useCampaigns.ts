import { useState, useEffect } from 'react';
import { getCampaigns } from '../services/dbService';
import type { Database } from '../services/database.types';

type Campaign = Database['public']['Tables']['campaigns']['Row'];

export function useCampaigns(category?: string) {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getCampaigns(category)
      .then(setCampaigns)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [category]);

  return { campaigns, loading, error };
}
