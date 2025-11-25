import React, { useState } from 'react';
import { Check } from 'lucide-react';
import PricingCard from '../components/features/PricingCard';
import Card from '../components/common/Card';

export default function Pricing() {
  const [period, setPeriod] = useState('monthly');

  const plans = [
    {
      id: 'personal',
      name: 'Personal',
      price: period === 'monthly' ? 9 : 89,
      description: 'For individuals',
      features: [
        'Offset your carbon',
        'Plant trees',
        'Rescue plastic',
        'Impact dashboard',
        'Community access',
        'Monthly reports',
      ],
    },
    {
      id: 'business',
      name: 'Business',
      price: period === 'monthly' ? 49 : 489,
      description: 'For businesses',
      popular: true,
      features: [
        'Everything in Personal',
        'Team management',
        'API access',
        'Custom branding',
        'Priority support',
        'Advanced analytics',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      description: 'Custom solution',
      features: [
        'Everything in Business',
        'White-label solution',
        '24/7 support',
        'Dedicated account manager',
        'SLA guarantee',
        'Custom integrations',
      ],
    },
  ];

  const includes = ['Verified Impact', 'Real-time Dashboard', '24/7 Support'];

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">Simple, Transparent Pricing</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan for your impact journey
          </p>
        </div>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setPeriod('monthly')}
            aria-pressed={period === 'monthly'}
            className={`px-6 py-2 rounded-lg font-medium transition-colors focus:outline-none ${
              period === 'monthly'
                ? 'bg-primary text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            Monthly
          </button>

          <button
            type="button"
            onClick={() => setPeriod('yearly')}
            aria-pressed={period === 'yearly'}
            className={`px-6 py-2 rounded-lg font-medium transition-colors focus:outline-none flex items-center gap-2 ${
              period === 'yearly'
                ? 'bg-primary text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            Yearly
            <span className="text-xs bg-white/10 px-2 py-0.5 rounded ml-2">Save 15%</span>
          </button>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} popular={!!plan.popular} />
          ))}
        </div>

        {/* Includes */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">All plans include</h3>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-3">
            {includes.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <Check className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
