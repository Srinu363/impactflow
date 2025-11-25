import React from 'react';
import { Users, Globe, Award } from 'lucide-react';
import Card from '../components/common/Card';

export default function About() {
  const stats = [
    { icon: Users, label: 'Team Members', value: '50+' },
    { icon: Globe, label: 'Countries', value: '25+' },
    { icon: Award, label: 'Awards', value: '12' },
  ];

  const team = [
    { name: 'Alice Johnson', role: 'CEO & Founder' },
    { name: 'Bob Smith', role: 'CTO' },
    { name: 'Carol Williams', role: 'COO' },
  ];

  return (
    <div className="container mx-auto px-6 py-16 space-y-20">

      {/* Heading Section */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">About ImpactFlow</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          We're on a mission to make environmental impact visible and accessible to everyone.
        </p>
      </div>

      {/* Mission Section */}
      <div>
        <Card className="p-12 bg-gradient-to-r from-primary/10 to-green-50 dark:from-primary/20 dark:to-green-900/20 text-center">
          <h2 className="text-3xl font-semibold mb-6">Our Mission</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            To empower organizations and individuals to track, showcase, and amplify their positive environmental contributions.
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            We believe that when impact is visible and celebrated, it inspires global change.
          </p>
        </Card>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="p-8 text-center">
              <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
            </Card>
          );
        })}
      </div>

      {/* Team Section */}
      <div>
        <h2 className="text-3xl font-semibold text-center mb-10">Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <Card key={i} className="p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-gray-700 mx-auto mb-4" />
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">{member.role}</p>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}
