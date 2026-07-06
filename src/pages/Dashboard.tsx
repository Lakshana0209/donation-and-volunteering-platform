import HeroBanner from '../components/HeroBanner';
import StatsCards from '../components/StatsCards';
import CampaignCard from '../components/CampaignCard';
import EventCard from '../components/EventCard';
import NGOCard from '../components/NGOCard';
import DonationsTable from '../components/DonationsTable';
import VolunteerHoursCard from '../components/VolunteerHoursCard';
import RoleBadge from '../components/RoleBadge';
import { campaigns, events, ngos, donations } from '../services/mockData';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <HeroBanner />
      <RoleBadge />
      <StatsCards />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-gray-900 text-lg">Popular Campaigns</h2>
            <button className="text-sm text-emerald-600 font-medium hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {campaigns.map(c => <CampaignCard key={c.id} campaign={c} />)}
          </div>
        </div>

        <div className="space-y-4">
          <VolunteerHoursCard />

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-gray-900">Upcoming Events</h2>
              <button className="text-sm text-emerald-600 font-medium hover:underline">View All</button>
            </div>
            <div className="space-y-3">
              {events.map(e => <EventCard key={e.id} event={e} />)}
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-900 text-lg">Trusted NGOs</h2>
          <button className="text-sm text-emerald-600 font-medium hover:underline">Browse All</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ngos.map(n => <NGOCard key={n.id} ngo={n} />)}
        </div>
      </div>

      <DonationsTable donations={donations} />
    </div>
  );
}
