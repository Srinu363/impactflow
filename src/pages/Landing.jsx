import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TreePine, Droplet, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis } from 'recharts';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

export default function Landing() {
  const [stats, setStats] = useState({ trees: 0, plastic: 0, co2: 0 });

  useEffect(() => {
    const targets = { trees: 3_600_000, plastic: 1_900_000, co2: 39_300_000 };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let current = { trees: 0, plastic: 0, co2: 0 };
    const increments = {
      trees: targets.trees / steps,
      plastic: targets.plastic / steps,
      co2: targets.co2 / steps,
    };

    const timer = setInterval(() => {
      current = {
        trees: Math.min(current.trees + increments.trees, targets.trees),
        plastic: Math.min(current.plastic + increments.plastic, targets.plastic),
        co2: Math.min(current.co2 + increments.co2, targets.co2),
      };

      setStats({
        trees: Math.floor(current.trees),
        plastic: Math.floor(current.plastic),
        co2: Math.floor(current.co2),
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const chartData = [
    { month: 'Jan', impact: 4000 },
    { month: 'Feb', impact: 5200 },
    { month: 'Mar', impact: 6100 },
    { month: 'Apr', impact: 7800 },
    { month: 'May', impact: 8500 },
    { month: 'Jun', impact: 9800 },
  ];

  const impactItems = [
    { icon: TreePine, color: 'green', label: 'Trees Planted', value: stats.trees },
    { icon: Droplet, color: 'blue', label: 'Plastic Bottles Rescued', value: stats.plastic },
    { icon: Cloud, color: 'purple', label: 'kg CO2 Offset', value: stats.co2 },
  ];

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary/10 via-white to-green-50 dark:from-primary/20 dark:to-green-900/5 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4"
            >
              Verified Impact.
              <br />
              <span className="text-primary">Visible Growth.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg text-gray-600 dark:text-gray-300 mb-6"
            >
              Bring climate action into every customer touch-point with real-time,
              data-backed environmental impact tracking and verification.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4">
              <Link to="/signup">
                <Button size="lg" className="gap-2" variant="primary">
                  Join the Mission
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>

              <Link to="/pricing">
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-semibold">Our Community Impact</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Real numbers from verified projects worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {impactItems.map((item, i) => {
              const Icon = item.icon;
              const value = item.value ?? 0;
              // show in millions if large
              const display =
                value >= 1_000_000 ? `${(value / 1_000_000).toFixed(1)}M` : value.toLocaleString();

              return (
                <Card key={item.label} className="p-8 text-center">
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold">{display}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.label}</div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Growth Chart */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-semibold mb-6">Impact Growth</h2>

          <Card className="p-6">
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Line type="monotone" dataKey="impact" stroke="#21808D" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-4">Ready to Make an Impact?</h2>
          <p className="max-w-2xl mx-auto mb-6 text-sm opacity-90">
            Start tracking your organization's verified impact today and share it with your customers.
          </p>

          <Link to="/signup">
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
