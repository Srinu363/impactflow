import React, { useState } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Check } from 'lucide-react';

export default function Billing() {
  const [subscription] = useState({
    plan: 'Business',
    price: 49,
    period: 'month',
    nextBilling: '2024-12-23',
    status: 'active',
  });

  const invoices = [
    { id: '1', date: '2024-11-23', amount: '$49.00', status: 'Paid' },
    { id: '2', date: '2024-10-23', amount: '$49.00', status: 'Paid' },
    { id: '3', date: '2024-09-23', amount: '$49.00', status: 'Paid' },
  ];

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold">Billing</h1>

        <Card className="p-8 mb-8">
          <h2 className="text-lg font-medium mb-4">Current Subscription</h2>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-500">Plan</p>
              <p className="font-semibold">{subscription.plan}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Price</p>
              <p className="font-semibold">
                ${subscription.price}/{subscription.period}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className={`font-semibold ${subscription.status === 'active' ? 'text-green-600' : 'text-gray-600'}`}>
                {subscription.status === 'active' ? (
                  <span className="inline-flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    Active
                  </span>
                ) : (
                  subscription.status
                )}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Next Billing</p>
              <p className="font-semibold">{subscription.nextBilling}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="primary">Upgrade Plan</Button>
            <Button variant="outline">Cancel Subscription</Button>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-lg font-medium mb-4">Invoice History</h2>

          <div className="space-y-3">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800">
                <div>
                  <p className="text-sm text-gray-500">{invoice.date}</p>
                  <p className="font-medium">Invoice #{invoice.id}</p>
                </div>

                <div className="text-right">
                  <p className="font-semibold">{invoice.amount}</p>
                  <p className={`text-sm ${invoice.status === 'Paid' ? 'text-green-600' : 'text-gray-500'}`}>{invoice.status}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
