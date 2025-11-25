import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import api from '../utils/api';

export default function VerifyEmail() {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = useRef([]);

  // countdown timer
  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer((s) => s - 1), 1000);
      return () => clearTimeout(t);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  // focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (e, index) => {
    const val = (e.target.value || '').slice(-1);
    if (!/^[0-9]?$/.test(val)) return; // allow only digits or empty
    setCode((prev) => {
      const next = [...prev];
      next[index] = val;
      return next;
    });

    if (val && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    const key = e.key;

    if (key === 'Backspace') {
      if (code[index]) {
        // clear current
        setCode((prev) => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        setCode((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
      }
    } else if (key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    } else if (key === 'Enter') {
      // let form submit handler handle it
    }
  };

  // support paste (paste 6-digit code)
  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').trim();
    if (!/^\d{6}$/.test(pasted)) return;
    const arr = pasted.split('');
    setCode(arr);
    // focus last
    setTimeout(() => inputRefs.current[5]?.focus(), 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const fullCode = code.join('');
    if (fullCode.length !== 6 || !/^\d{6}$/.test(fullCode)) {
      setError('Please enter the 6-digit code.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/auth/verify-email', { code: fullCode });
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    try {
      await api.post('/auth/resend-code');
      setTimer(60);
      setCanResend(false);
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch (err) {
      setError('Failed to resend code. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold">Verify Email</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Enter the 6-digit code sent to your email</p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6" onPaste={handlePaste} noValidate>
            {error && (
              <div role="alert" className="rounded-md bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">
                {error}
              </div>
            )}

            <div className="flex items-center justify-center gap-3" aria-label="Verification code">
              {code.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => (inputRefs.current[idx] = el)}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e, idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="w-12 h-12 text-center text-2xl font-bold border-2 border-gray-200 dark:border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label={`Digit ${idx + 1}`}
                />
              ))}
            </div>

            <Button type="submit" fullWidth size="lg" loading={loading} variant="primary">
              Verify Email
            </Button>

            <div className="text-center">
              {canResend ? (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-sm text-primary hover:text-primary-hover font-medium"
                >
                  Resend Code
                </button>
              ) : (
                <p className="text-sm text-gray-500">Resend in {timer}s</p>
              )}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
