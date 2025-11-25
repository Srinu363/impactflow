import React, { useState, useEffect } from 'react';
import { TrendingUp, Activity, Trophy, Zap } from 'lucide-react';
import StatCard from '../components/features/StatCard';
import Card from '../components/common/Card';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis } from 'recharts';
import Loader from '../components/common/Loader';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  const [stats] = useState({
    totalImpact: '125.3K',
    treesPlanted: '45.2K',
    plasticRescued: '23.5K',
    carbonOffset: '156.7K',
  });

  useEffect(() => {
    // simulate loading
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const chartData = [
    { month: 'Jan', value: 4000 },
    { month: 'Feb', value: 5200 },
    { month: 'Mar', value: 6100 },
    { month: 'Apr', value: 7800 },
    { month: 'May', value: 8500 },
    { month: 'Jun', value: 9800 },
  ];

  if (loading) return <Loader fullScreen />;

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Your Dashboard</h1>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Impact" value={stats.totalImpact} change={12} icon={Trophy} color="primary" />
        <StatCard title="Trees Planted" value={stats.treesPlanted} change={8} icon={TrendingUp} color="green" />
        <StatCard title="Plastic Rescued" value={stats.plasticRescued} change={15} icon={Activity} color="blue" />
        <StatCard title="Carbon Offset" value={stats.carbonOffset} change={10} icon={Zap} color="purple" />
      </div>

      {/* Chart */}
      <Card className="p-6">
        <h2 className="text-lg font-medium mb-4">Impact Trend</h2>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Line type="monotone" dataKey="value" stroke="#21808D" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
