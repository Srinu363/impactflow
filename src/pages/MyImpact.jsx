import React, { useState } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Download, Share2 } from 'lucide-react';

export default function MyImpact() {
  const [impactData] = useState({
    total: '125.3K',
    trees: '45.2K',
    plastic: '23.5K',
    carbon: '156.7K',
    startDate: '2024-01-15',
    projects: 5,
    certificates: 3,
  });

  const timeline = [
    { date: '2024-06-15', action: 'Reached 125K impact points', icon: '⭐' },
    { date: '2024-05-10', action: 'Planted 45K trees', icon: '🌳' },
    { date: '2024-04-01', action: 'Joined 5 projects', icon: '🤝' },
  ];

  const stats = [
    { label: 'Total Impact', value: impactData.total },
    { label: 'Trees Planted', value: impactData.trees },
    { label: 'Plastic Rescued', value: impactData.plastic },
    { label: 'Carbon Offset', value: impactData.carbon },
  ];

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-2xl font-semibold">My Impact</h1>

        {/* Quick stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((item, i) => (
            <Card key={item.label} className="p-6 text-center">
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="text-2xl font-bold mt-2">{item.value}</p>
            </Card>
          ))}
        </div>

        {/* Timeline */}
        <Card className="p-8">
          <h2 className="text-lg font-medium mb-4">Impact Timeline</h2>

          <div className="space-y-4">
            {timeline.map((item, i) => (
              <div key={`${item.date}-${i}`} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-lg">
                  <span aria-hidden="true">{item.icon}</span>
                </div>
                <div>
                  <p className="font-medium">{item.action}</p>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button className="gap-2" onClick={() => {/* implement export */}}>
            <Download className="w-5 h-5" />
            Export Impact Report
          </Button>

          <Button variant="outline" className="gap-2" onClick={() => {/* implement share */}}>
            <Share2 className="w-5 h-5" />
            Share Achievement
          </Button>
        </div>
      </div>
    </div>
  );
}
