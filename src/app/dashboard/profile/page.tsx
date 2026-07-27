'use client';

import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import { apiFetch } from '@/lib/api';
import type { PlayerProfile } from '@/lib/types';
import { toRoman, ERAS } from '@/lib/gamedata';

export default function ProfilePage() {
  return (
    <DashboardShell>
      <div className="profile">
        <header className="page-header">
          <h1>Profile</h1>
          <p>The full record of your citizen of Rome.</p>
        </header>

        <AsyncCard load={() => apiFetch<PlayerProfile>('/api/player/profile')} deps={[]}>
          {(raw) => {
            const p = raw as PlayerProfile;
            const era = ERAS[p.prestige] ?? ERAS[0];
            return (
              <>
                <div className="card hero-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://mc-heads.net/avatar/${p.uuid}/${96}`}
                    alt={p.username}
                    className="hero-avatar"
                  />
                  <div className="hero-info">
                    <h2 className="hero-name">{p.username}</h2>
                    <div className="hero-badges">
                      <span className="chip">Rank {toRoman(p.rank)}</span>
                      <span className="chip">Prestige {p.prestige}</span>
                      {p.faction ? <span className="chip">{p.faction}</span> : null}
                    </div>
                    <p className="hero-uuid">{p.uuid}</p>
                  </div>
                </div>

                <div className="fields">
                  <Field label="Prestige tier" value={`${p.prestige}`} />
                  <Field label="Current era" value={`${era.name} (${era.year})`} />
                  <Field label="Faction" value={p.faction || 'Unaligned'} />
                  <Field
                    label="Joined"
                    value={p.joinedAt ? new Date(p.joinedAt).toLocaleDateString() : '—'}
                  />
                  <Field label="Rank numeral" value={toRoman(p.rank)} />
                  <Field label="Rank id" value={`${p.rank} / 10`} />
                </div>
              </>
            );
          }}
        </AsyncCard>

        <p className="placeholder">
          Detailed progression history, faction reputation, and era unlocks arrive with the full
          dashboard.
        </p>
      </div>
      <style jsx>{`
        .page-header {
          margin-bottom: 1.5rem;
        }
        .page-header h1 {
          font-size: clamp(1.6rem, 4vw, 2rem);
          font-weight: 900;
        }
        .page-header p {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-top: 0.25rem;
        }
        .hero-card {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.75rem;
          margin-bottom: 1.5rem;
        }
        .hero-avatar {
          width: 96px;
          height: 96px;
          border-radius: var(--radius-md);
          border: 2px solid var(--border-strong);
          flex-shrink: 0;
        }
        .hero-name {
          font-size: 1.6rem;
          font-weight: 900;
          margin-bottom: 0.5rem;
        }
        .hero-badges {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 0.6rem;
        }
        .hero-uuid {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-dim);
          word-break: break-all;
        }
        .fields {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
        }
        .placeholder {
          margin-top: 1.5rem;
          color: var(--text-dim);
          font-size: 0.85rem;
        }
        @media (max-width: 480px) {
          .hero-card {
            flex-direction: column;
            text-align: center;
          }
          .hero-badges {
            justify-content: center;
          }
        }
      `}</style>
    </DashboardShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="card field">
      <div className="field-label">{label}</div>
      <div className="field-value">{value}</div>
      <style jsx>{`
        .field {
          padding: 1.25rem;
        }
        .field-label {
          font-family: var(--font-display);
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--imperium-gold);
          opacity: 0.85;
          margin-bottom: 0.4rem;
        }
        .field-value {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text);
          word-break: break-word;
        }
      `}</style>
    </div>
  );
}
