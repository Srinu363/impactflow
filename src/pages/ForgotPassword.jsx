import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import api from '../utils/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/auth/forgot-password', { email });
      setSubmitted(true);
    } catch (err) {
      const message = err?.response?.data?.message || err.message || 'Failed to send reset link. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold">Reset Password</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Enter your email to receive a reset link
          </p>
        </div>

        <Card className="p-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6" aria-describedby={error ? 'forgot-error' : undefined}>
              {error && (
                <div id="forgot-error" role="alert" className="rounded-md bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">
                  {error}
                </div>
              )}

              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                icon={<Mail className="w-5 h-5" />}
                name="email"
                required
              />

              <Button type="submit" fullWidth size="lg" loading={loading} variant="primary">
                Send Reset Link
              </Button>

              <div className="text-center">
                <Link to="/login" className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-primary">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Login
                </Link>
              </div>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                <Mail className="w-6 h-6 text-green-600" />
              </div>

              <h2 className="text-lg font-semibold">Check your email</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                We've sent a password reset link to <strong>{email}</strong>. Please check your inbox and follow the instructions.
              </p>

              <Link to="/login">
                <Button fullWidth size="lg" variant="outline">
                  Back to Login
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
