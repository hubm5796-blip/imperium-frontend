'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { theme } from '@/utils/theme';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import type { AuthMeResponse } from '@/lib/types';

const c = theme.colors;

export default function LinkPage() {
  // Allow viewing this page even when not yet linked - that's its whole point.
  return (
    <DashboardShell allowUnlinked>
      <LinkAccountForm />
    </DashboardShell>
  );
}

function LinkAccountForm() {
  const { user, isLinked, refreshUser } = useAuth();
  const router = useRouter();
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) return;

    setStatus('submitting');
    setMessage('');
    try {
      await apiFetch('/api/link/confirm', {
        method: 'POST',
        body: JSON.stringify({ code: trimmed }),
      });
      setStatus('success');
      setMessage('Account linked successfully!');
      // Refresh auth state so minecraft becomes populated, then go to dashboard.
      await refreshUser();
      setTimeout(() => router.push('/dashboard'), 1200);
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Failed to link account.');
    }
  };

  return (
    <div>
      <header style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 900, color: c.gold, marginBottom: '0.25rem' }}>
          Link your Minecraft account
        </h1>
        <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>
          Connect your in-game character to your Discord: <strong>{user?.discord.username}</strong>
        </p>
      </header>

      {isLinked ? (
        <div style={{ ...cardStyle, borderColor: `${c.status.success}55`, textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }} aria-hidden>✓</div>
          <h3 style={{ color: c.status.success, marginBottom: '0.5rem' }}>Already linked</h3>
          <p style={{ color: c.cream, opacity: 0.85, marginBottom: '1.25rem' }}>
            Your Minecraft account <strong>{user?.minecraft?.username}</strong> is connected.
          </p>
          <Link
            href="/dashboard"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: c.gold,
              color: c.charcoal,
              padding: '0.7rem 1.75rem',
              borderRadius: theme.radius.md,
              textDecoration: 'none',
              fontWeight: 700,
              minHeight: '44px',
            }}
          >
            Back to dashboard
          </Link>
        </div>
      ) : (
        <>
          {/* Step 1: instructions */}
          <div style={{ ...cardStyle, marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, marginBottom: '1rem' }}>
              Step 1 — Get your link code in-game
            </h2>
            <ol style={{ margin: 0, paddingLeft: '1.25rem', color: c.cream, opacity: 0.9, lineHeight: 1.9, fontSize: '0.92rem' }}>
              <li>Join the Imperium Minecraft server.</li>
              <li>
                Run the command{' '}
                <code style={{ backgroundColor: c.darkCharcoal, padding: '0.15rem 0.4rem', borderRadius: theme.radius.sm, fontFamily: theme.fonts.mono, color: c.gold }}>
                  /discord link
                </code>{' '}
                in chat.
              </li>
              <li>A short link code will be sent to you. Copy it below.</li>
            </ol>
          </div>

          {/* Step 2: confirm */}
          <form style={cardStyle} onSubmit={handleSubmit}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, marginBottom: '1rem' }}>
              Step 2 — Enter your code
            </h2>

            {status === 'success' && (
              <div style={{ backgroundColor: '#143d2b', border: `1px solid ${c.status.success}55`, color: '#86efac', padding: '0.85rem', borderRadius: theme.radius.md, fontSize: '0.9rem', marginBottom: '1rem' }}>
                {message}
              </div>
            )}
            {status === 'error' && (
              <div style={{ backgroundColor: '#3d1414', border: `1px solid ${c.status.error}55`, color: '#fca5a5', padding: '0.85rem', borderRadius: theme.radius.md, fontSize: '0.9rem', marginBottom: '1rem' }}>
                {message}
              </div>
            )}

            <label htmlFor="link-code" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: c.gold }}>
              Link code
            </label>
            <input
              id="link-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. IMP-7K2-9QX"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              disabled={status === 'submitting' || status === 'success'}
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                backgroundColor: c.darkCharcoal,
                border: `1px solid ${c.border}`,
                borderRadius: theme.radius.md,
                color: c.cream,
                fontFamily: theme.fonts.mono,
                fontSize: '1rem',
                letterSpacing: '0.05em',
                boxSizing: 'border-box',
                minHeight: '48px',
                opacity: status === 'submitting' || status === 'success' ? 0.6 : 1,
              }}
            />

            <button
              type="submit"
              disabled={status === 'submitting' || status === 'success' || !code.trim()}
              style={{
                marginTop: '1.25rem',
                width: '100%',
                backgroundColor: c.gold,
                color: c.charcoal,
                padding: '0.85rem 1.5rem',
                borderRadius: theme.radius.md,
                border: 'none',
                fontWeight: 700,
                fontSize: '1rem',
                cursor: status === 'submitting' || status === 'success' ? 'not-allowed' : 'pointer',
                opacity: status === 'submitting' || status === 'success' || !code.trim() ? 0.6 : 1,
                minHeight: '48px',
              }}
            >
              {status === 'submitting' ? 'Linking...' : status === 'success' ? 'Linked!' : 'Confirm link'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  backgroundColor: c.charcoal,
  border: `1px solid ${c.border}`,
  borderRadius: theme.radius.lg,
  padding: '1.75rem',
};
