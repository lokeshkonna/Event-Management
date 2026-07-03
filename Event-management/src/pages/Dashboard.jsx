import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Users, TrendingUp, Clock } from 'lucide-react';
import { adminApi } from '../services/api';
import { formatDateTime } from '../utils/formatDate';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getDashboard()
      .then((res) => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner className="py-20" />;

  const { stats, recentRegistrations } = data || { stats: {}, recentRegistrations: [] };

  const cards = [
    { label: 'Total Events', value: stats.totalEvents, icon: CalendarDays, color: 'bg-blue-500' },
    { label: 'Upcoming Events', value: stats.upcomingEvents, icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Total Registrations', value: stats.totalRegistrations, icon: Users, color: 'bg-purple-500' },
    { label: "Today's Registrations", value: stats.todayRegistrations, icon: Clock, color: 'bg-orange-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{value ?? 0}</p>
              </div>
              <div className={`${color} p-3 rounded-lg text-white`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Recent Registrations</h2>
          <Link to="/admin/registrations" className="text-sm text-primary-600 hover:text-primary-700">
            View All
          </Link>
        </div>
        {recentRegistrations.length === 0 ? (
          <p className="p-5 text-gray-500 text-sm">No registrations yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                <tr>
                  <th className="px-5 py-3 text-left">Name</th>
                  <th className="px-5 py-3 text-left">Event</th>
                  <th className="px-5 py-3 text-left">Registered At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentRegistrations.map((reg) => (
                  <tr key={reg.id}>
                    <td className="px-5 py-3 font-medium text-gray-900">{reg.fullName}</td>
                    <td className="px-5 py-3 text-gray-600">{reg.event.title}</td>
                    <td className="px-5 py-3 text-gray-500">{formatDateTime(reg.registeredAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
