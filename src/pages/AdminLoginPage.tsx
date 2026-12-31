import React, { useEffect, useState } from 'react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

interface AuthStatus {
  authenticated: boolean;
  adminEmail: string | null;
  envConfigured: boolean;
  claimed: boolean;
  adminEmailHint: string;
}

export function AdminLoginPage() {
  const { navigate } = useApp();
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch('/api/admin/auth/status', { credentials: 'include' });
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          setError('Administrator sign-in is disabled in this static portfolio demonstration.');
          return;
        }
        const data = (await res.json()) as AuthStatus;
        if (data.authenticated) {
          navigate('/admin/dashboard');
          return;
        }
        setStatus(data);
      } catch {
        setError('Unable to reach authentication service.');
      }
    })();
  }, [navigate]);

  const isFirstRunSetup = status !== null && !status.envConfigured && !status.claimed;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (isFirstRunSetup && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (isFirstRunSetup && password.length < 10) {
      setError('Choose a password with at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = isFirstRunSetup ? '/api/admin/bootstrap' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!data.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }
      navigate('/admin/dashboard');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F1] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-sm text-[#064E3B] hover:text-[#C6A15B] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to public website</span>
        </button>

        <div className="bg-white border border-[#202824]/15 p-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#C6A15B]">
              {isFirstRunSetup ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              <span>{isFirstRunSetup ? 'First-Run Setup' : 'Protected Area'}</span>
            </div>
            <h1 className="font-display text-3xl font-semibold text-[#022C22]">
              {isFirstRunSetup ? 'Initialize Administrator' : 'Administrator Sign In'}
            </h1>
            <p className="text-sm text-[#202824]/70 leading-relaxed">
              {isFirstRunSetup
                ? 'No ADMIN_PASSWORD_HASH is configured in the environment yet. Create the single administrator credential to lock this dashboard.'
                : 'Single-administrator dashboard for AL-HUDAA WAL-FURQAAN Hajj and Umrah Services.'}
            </p>
            {status?.adminEmailHint && !isFirstRunSetup && (
              <p className="text-xs text-[#202824]/55">Account: {status.adminEmailHint}</p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1">
                Administrator Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isFirstRunSetup ? 'new-password' : 'current-password'}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>

            {isFirstRunSetup && (
              <div>
                <label className="block text-sm font-medium text-[#022C22] mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
                />
              </div>
            )}

            {error && (
              <p className="text-sm text-[#991B1B]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || status === null}
              className="w-full py-3 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] disabled:opacity-60 text-sm font-semibold rounded-sm cursor-pointer"
            >
              {submitting
                ? 'Verifying...'
                : isFirstRunSetup
                ? 'Create Administrator & Sign In'
                : 'Sign In'}
            </button>
          </form>

          <p className="text-xs text-[#202824]/55 leading-relaxed pt-2 border-t border-[#202824]/10">
            No public customer registration exists. For production deployments, set{' '}
            <code className="font-mono">ADMIN_EMAIL</code>,{' '}
            <code className="font-mono">ADMIN_PASSWORD_HASH</code>, and{' '}
            <code className="font-mono">AUTH_SECRET</code> as environment variables.
          </p>
        </div>
      </div>
    </div>
  );
}
