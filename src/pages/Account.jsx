import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import { useForm } from '../hooks/useForm';

export default function Account() {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const form = useForm(
    { name: user?.name || '', email: user?.email || '' },
    async (values) => {
      setLoading(true);
      try {
        await updateProfile(values);
        setMessage('Profile updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        setMessage('Failed to update profile');
        setTimeout(() => setMessage(''), 3000);
      } finally {
        setLoading(false);
      }
    },
    (values) => {
      const errors = {};
      if (!values.name) errors.name = 'Name required';
      if (!values.email) errors.email = 'Email required';
      // simple email pattern (optional)
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = 'Invalid email';
      }
      return errors;
    }
  );

  // tabs for UI
  const tabs = ['profile', 'security', 'notifications'];

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Account Settings</h1>

          <div className="flex gap-3 items-center">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                type="button"
                className={`px-4 py-2 font-medium capitalize border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 dark:text-gray-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {message && (
          <div
            role="status"
            className="rounded-md bg-green-50 border border-green-200 text-green-800 px-4 py-3"
          >
            {message}
          </div>
        )}

        {activeTab === 'profile' && (
          <Card className="p-8">
            <form onSubmit={form.handleSubmit} className="space-y-6">
              <Input
                label="Full Name"
                value={form.values.name}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                name="name"
                error={form.touched.name && form.errors.name}
              />

              <Input
                label="Email"
                type="email"
                value={form.values.email}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                name="email"
                error={form.touched.email && form.errors.email}
              />

              <div className="flex justify-end">
                <Button type="submit" loading={loading} variant="primary" size="md">
                  Save Changes
                </Button>
              </div>
            </form>
          </Card>
        )}

        {activeTab === 'security' && (
          <Card className="p-8">
            <h2 className="text-xl font-semibold mb-2">Security Settings</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Change your password or enable two-factor authentication.
            </p>

            <div className="flex gap-3">
              <Button variant="outline" size="sm">
                Change Password
              </Button>
              <Button size="sm">Enable 2FA</Button>
            </div>
          </Card>
        )}

        {activeTab === 'notifications' && (
          <Card className="p-8">
            <h2 className="text-xl font-semibold mb-4">Notification Preferences</h2>

            <label className="flex items-center gap-2 mb-4">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-sm">Email me about impact milestones</span>
            </label>

            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-sm">Email me about new projects</span>
            </label>
          </Card>
        )}
      </div>
    </div>
  );
}
