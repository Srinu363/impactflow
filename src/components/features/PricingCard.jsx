import React from 'react';
import { Check } from 'lucide-react';
import Button from '../common/Button';

export default function PricingCard({ plan = {}, popular = false }) {
  const features = Array.isArray(plan.features) ? plan.features : [];

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-6">
      {popular && (
        <div className="inline-block px-3 py-1 bg-primary text-white rounded-full text-xs font-semibold mb-4">
          Most Popular
        </div>
      )}

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            {plan.name}
          </h3>
          {plan.description && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {plan.description}
            </p>
          )}
        </div>

        <div className="flex items-baseline gap-2">
          {typeof plan.price === 'number' ? (
            <>
              <span className="text-3xl font-bold">${plan.price}</span>
              <span className="text-sm text-gray-500">/month</span>
            </>
          ) : (
            <span className="text-2xl font-semibold">{plan.price}</span>
          )}
        </div>

        <Button fullWidth variant={popular ? 'primary' : 'outline'} className="mb-4">
          Get Started
        </Button>

        <div className="space-y-2">
          {features.map((feature, i) => (
            <div key={i} className="flex items-start gap-3">
              <Check
                className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
