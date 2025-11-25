import React, { useState } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Check } from 'lucide-react';

export default function Integrations() {
  const [connected, setConnected] = useState(['Slack', 'Zapier']);

  const integrations = [
    { name: 'Slack', icon: '💬', description: 'Get impact notifications' },
    { name: 'Zapier', icon: '⚡', description: 'Automate workflows' },
    { name: 'Google Analytics', icon: '📊', description: 'Track impact analytics' },
    { name: 'Stripe', icon: '💳', description: 'Payment processing' },
  ];

  const handleConnect = (name) => {
    setConnected((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold">Integrations</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {integrations.map((integration, i) => {
            const isConnected = connected.includes(integration.name);

            return (
              <Card key={integration.name} className="p-6 flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xl">
                    <span aria-hidden="true">{integration.icon}</span>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-medium">{integration.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {integration.description}
                        </p>
                      </div>

                      {isConnected && (
                        <div className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-600" />
                          <span className="text-sm text-green-700">Connected</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <Button
                    variant={isConnected ? 'outline' : 'primary'}
                    fullWidth
                    onClick={() => handleConnect(integration.name)}
                    aria-pressed={isConnected}
                    size="sm"
                  >
                    {isConnected ? 'Disconnect' : 'Connect'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
