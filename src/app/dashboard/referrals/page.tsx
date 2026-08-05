'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon } from '@/components/ui';
import { apiFetch } from '@/lib/api';

interface Referral {
  id: string;
  referred_username: string;
  status: string;
  referrer_rewarded: boolean;
  referred_rewarded: boolean;
  created_at: string;
  completed_at: string | null;
}

interface ReferralStats {
  total: number;
  completed: number;
  pending: number;
}

export default function ReferralsPage() {
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [stats, setStats] = useState<ReferralStats>({ total: 0, completed: 0, pending: 0 });
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function load() {
    setLoading(true);
    try {
      const data = await apiFetch<{ referrals: Referral[]; stats: ReferralStats }>('/api/referrals/mine');
      setReferrals(data.referrals ?? []);
      setStats(data.stats ?? { total: 0, completed: 0, pending: 0 });
    } catch { /* ignore */ }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim()) return;
    setSubmitting(true);
    setMsg(null);
    try {
      const data = await apiFetch<{ ok?: boolean; message?: string; error?: string }>('/api/referrals/create', {
        method: 'POST', body: JSON.stringify({ referredUsername: username.trim() }),
      });
      setMsg({ ok: !!data.ok, text: data.message ?? data.error ?? 'Done.' });
      if (data.ok) { setUsername(''); load(); }
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : 'Failed.' });
    }
    setSubmitting(false);
  }

  return (
    <DashboardShell>
      <div className="overview">
        <header className="page-header">
          <div>
            <span className="eyebrow">Growth</span>
            <h1>Referral <span className="text-gradient-gold">Program</span></h1>
            <p>Invite friends to Imperium MC. When they reach Rank V, you both earn a bonus.</p>
          </div>
        </header>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--imperium-gold)' }}>{stats.total}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Referrals</div>
          </div>
          <div className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#4ade80' }}>{stats.completed}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Completed</div>
          </div>
          <div className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fbbf24' }}>{stats.pending}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Pending</div>
          </div>
        </div>

        {/* Submit form */}
        <section className="block">
          <div className="block-head"><h2>Refer a Friend</h2></div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <input
              type="text" value={username} onChange={(e) => setUsername(e.target.value)}
              placeholder="Friend's Minecraft username" maxLength={32}
              style={{ flex: '1', minWidth: '200px', padding: '0.6rem 0.8rem', fontSize: '0.9rem',
                background: 'var(--bg-input, rgba(0,0,0,0.2))', color: 'var(--text)',
                border: '1px solid var(--border)', borderRadius: '8px' }}
            />
            <button type="submit" className="btn btn-gold" disabled={submitting || !username.trim()}>
              {submitting ? 'Creating...' : 'Create Referral'}
            </button>
          </form>
          {msg && (
            <div style={{
              padding: '0.6rem 0.9rem', borderRadius: '8px', fontSize: '0.85rem',
              background: msg.ok ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
              color: msg.ok ? '#4ade80' : '#fca5a5',
              border: `1px solid ${msg.ok ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
            }}>{msg.text}</div>
          )}
          <div style={{ marginTop: '0.75rem', padding: '0.75rem 1rem', background: 'rgba(212,175,55,0.06)', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--imperium-gold)' }}>How it works:</strong> Enter your friend's username.
            When they join and reach Rank V (Plebeian), you both receive a bonus reward.
            Each player can only be referred once. You can refer as many friends as you want.
          </div>
        </section>

        {/* Referral list */}
        <section className="block">
          <div className="block-head"><h2>Your Referrals</h2></div>
          {loading ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading...</p>
          ) : referrals.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No referrals yet. Invite a friend above!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {referrals.map((r) => (
                <div key={r.id} className="card" style={{ padding: '0.85rem 1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{r.referred_username}</span>
                    <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', fontWeight: 600, padding: '0.1rem 0.4rem', borderRadius: '4px',
                      background: r.status === 'completed' ? 'rgba(34,197,94,0.15)' : 'rgba(251,191,36,0.15)',
                      color: r.status === 'completed' ? '#4ade80' : '#fbbf24' }}>
                      {r.status}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                    {new Date(r.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardShell>
  );
}
