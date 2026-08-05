'use client';

import { useState } from 'react';
import SiteLayout from '@/components/SiteLayout';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import { DISCORD_URL } from '@/lib/site';

interface Ticket {
  id: string;
  category: string;
  subject: string;
  status: string;
  staff_response?: string;
  responded_at?: string;
  created_at: string;
}

const CATEGORIES = ['general', 'billing', 'bug', 'account', 'appeal', 'other'] as const;

export default function TicketsClient() {
  const { user } = useAuth();
  const [category, setCategory] = useState<string>('general');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [showMyTickets, setShowMyTickets] = useState(false);
  const [myTickets, setMyTickets] = useState<Ticket[]>([]);
  const [loadingTickets, setLoadingTickets] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      window.location.href = '/login?redirect=/support/tickets';
      return;
    }
    if (!subject.trim() || !body.trim()) return;
    setSubmitting(true);
    setSubmitMsg(null);
    try {
      await apiFetch('/api/tickets/submit', {
        method: 'POST',
        body: JSON.stringify({ category, subject: subject.trim(), body: body.trim() }),
      });
      setSubmitMsg({ ok: true, text: 'Ticket submitted. Our staff will review it as soon as possible. Response times are averages, not guaranteed.' });
      setSubject('');
      setBody('');
    } catch (err) {
      setSubmitMsg({ ok: false, text: err instanceof Error ? err.message : 'Failed to submit ticket.' });
    }
    setSubmitting(false);
  }

  async function loadMyTickets() {
    if (!user) return;
    setShowMyTickets(true);
    setLoadingTickets(true);
    try {
      const data = await apiFetch<{ tickets: Ticket[] }>('/api/tickets/mine');
      setMyTickets(data.tickets ?? []);
    } catch {
      setMyTickets([]);
    }
    setLoadingTickets(false);
  }

  return (
    <SiteLayout>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Support Tickets</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
          Submit a ticket for billing issues, bug reports, account problems, or general help.
          Our staff reviews every ticket. Response times are averages, not guaranteed.
          For urgent issues, join our Discord.
        </p>

        {/* Submit form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: '100%', padding: '0.6rem', fontSize: '0.9rem',
                background: 'var(--bg-card, #111)', color: 'var(--text)',
                border: '1px solid var(--border)', borderRadius: '8px',
              }}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              maxLength={200}
              placeholder="Brief summary of your issue"
              style={{
                width: '100%', padding: '0.6rem', fontSize: '0.9rem',
                background: 'var(--bg-input, rgba(0,0,0,0.2))', color: 'var(--text)',
                border: '1px solid var(--border)', borderRadius: '8px',
              }}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>Description</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              maxLength={5000}
              rows={6}
              placeholder="Describe your issue in detail. Include screenshots in Discord if possible."
              style={{
                width: '100%', padding: '0.6rem', fontSize: '0.9rem', resize: 'vertical',
                background: 'var(--bg-input, rgba(0,0,0,0.2))', color: 'var(--text)',
                border: '1px solid var(--border)', borderRadius: '8px',
              }}
              required
            />
          </div>
          {submitMsg && (
            <div style={{
              padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.85rem',
              background: submitMsg.ok ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
              color: submitMsg.ok ? '#4ade80' : '#fca5a5',
              border: `1px solid ${submitMsg.ok ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
            }}>
              {submitMsg.text}
            </div>
          )}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-gold" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Ticket'}
            </button>
            {user && (
              <button type="button" className="btn btn-outline" onClick={loadMyTickets}>
                {showMyTickets ? 'Refresh my tickets' : 'View my tickets'}
              </button>
            )}
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Join Discord instead
            </a>
          </div>
        </form>

        {/* My tickets */}
        {showMyTickets && (
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem' }}>My Tickets</h2>
            {loadingTickets ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading...</p>
            ) : myTickets.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>You have no tickets yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {myTickets.map((t) => (
                  <div key={t.id} className="card" style={{ padding: '1rem 1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <div>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t.subject}</span>
                        <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', fontWeight: 600, padding: '0.1rem 0.4rem', borderRadius: '4px', background: t.status === 'open' ? 'rgba(239,68,68,0.15)' : 'rgba(34,197,94,0.15)', color: t.status === 'open' ? '#fca5a5' : '#4ade80' }}>
                          {t.status}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(t.created_at).toLocaleDateString()}</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>#{t.id} · {t.category}</div>
                    {t.staff_response && (
                      <div style={{ marginTop: '0.5rem', padding: '0.6rem 0.75rem', background: 'rgba(212,175,55,0.06)', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text)' }}>
                        <strong style={{ color: 'var(--imperium-gold)' }}>Staff response:</strong> {t.staff_response}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!user && (
          <div style={{ marginTop: '2rem', padding: '1rem 1.25rem', borderRadius: '8px', background: 'rgba(212,175,55,0.06)', border: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              You need to be logged in to submit a ticket.
            </p>
            <a href="/login?redirect=/support/tickets" className="btn btn-gold btn-sm">Login</a>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
