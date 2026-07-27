'use client';

import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import { apiFetch, formatAmount } from '@/lib/api';
import type { PlayerBalances } from '@/lib/types';
import { CURRENCIES } from '@/lib/gamedata';

export default function BalancesPage() {
  return (
    <DashboardShell>
      <div className="balances">
        <header className="page-header">
          <h1>Balances</h1>
          <p>The four currencies that power the empire.</p>
        </header>

        <AsyncCard load={() => apiFetch<PlayerBalances>('/api/player/balances')} bare>
          {(raw) => {
            const b = raw as PlayerBalances;
            return (
              <div className="grid">
                {CURRENCIES.map((cur) => (
                  <article
                    key={cur.key}
                    className="card card-hover currency"
                    style={{ borderTopColor: cur.accent }}
                  >
                    <div className="currency-top">
                      <span className="currency-icon" aria-hidden>
                        {cur.icon}
                      </span>
                      <span className="currency-name" style={{ color: cur.accent }}>
                        {cur.name}
                      </span>
                    </div>
                    <div className="currency-value">{formatAmount(b[cur.key])}</div>
                    <p className="currency-desc">{cur.description}</p>
                  </article>
                ))}
              </div>
            );
          }}
        </AsyncCard>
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
        .grid {
          display: grid;
          gap: 1.25rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
        }
        .currency {
          border-top: 3px solid var(--imperium-gold);
        }
        .currency-top {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          margin-bottom: 0.85rem;
        }
        .currency-icon {
          font-size: 1.6rem;
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          border-radius: var(--radius-md);
          background: rgba(212, 175, 55, 0.08);
          border: 1px solid var(--border);
        }
        .currency-name {
          font-family: var(--font-display);
          font-size: 1.2rem;
          font-weight: 700;
        }
        .currency-value {
          font-size: 2rem;
          font-weight: 900;
          font-family: var(--font-mono);
          color: var(--text);
          margin-bottom: 0.6rem;
        }
        .currency-desc {
          color: var(--text-muted);
          font-size: 0.86rem;
          line-height: 1.6;
        }
      `}</style>
    </DashboardShell>
  );
}
