'use client';

import { useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import { apiFetch, formatAmount } from '@/lib/api';
import type { PlayerBalances } from '@/lib/types';
import { CURRENCIES } from '@/lib/gamedata';

type TxType = 'deposit' | 'withdraw' | 'reward';

interface Transaction {
  id: string;
  currency: keyof PlayerBalances;
  type: TxType;
  amount: number;
  description: string;
  when: string;
}

// Demo transaction history (static until the ledger API is live).
const TRANSACTIONS: Transaction[] = [
  { id: 'tx1', currency: 'denarius', type: 'reward', amount: 125000, description: 'Blocks mined payout', when: '2m ago' },
  { id: 'tx2', currency: 'auctoritas', type: 'deposit', amount: 200, description: 'Daily login bonus', when: '1h ago' },
  { id: 'tx3', currency: 'denarius', type: 'withdraw', amount: 50000, description: 'Bought Rank IV unlock', when: '3h ago' },
  { id: 'tx4', currency: 'civitas', type: 'deposit', amount: 35, description: 'Legion weekly payout', when: '5h ago' },
  { id: 'tx5', currency: 'aureus', type: 'withdraw', amount: 8, description: 'Bought Rare crate key', when: '8h ago' },
  { id: 'tx6', currency: 'denarius', type: 'reward', amount: 84000, description: 'PvP arena winnings', when: '1d ago' },
  { id: 'tx7', currency: 'auctoritas', type: 'reward', amount: 150, description: 'Quest completion', when: '1d ago' },
  { id: 'tx8', currency: 'civitas', type: 'withdraw', amount: 20, description: 'Donated to legion bank', when: '2d ago' },
];

const TX_SIGN: Record<TxType, string> = {
  deposit: '+',
  reward: '+',
  withdraw: '−',
};

export default function BalancesPage() {
  return (
    <DashboardShell>
      <div className="balances">
        <header className="page-header">
          <h1>Balances</h1>
          <p>The four currencies that power the empire — and where they go.</p>
        </header>

        <AsyncCard load={() => apiFetch<PlayerBalances>('/api/player/balances')} bare>
          {(raw) => {
            const b = raw as PlayerBalances;
            return (
              <>
                {/* Large currency cards */}
                <div className="grid">
                  {CURRENCIES.map((cur) => (
                    <article
                      key={cur.key}
                      className="card card-hover currency"
                      style={{ borderTopColor: cur.accent }}
                    >
                      <div className="currency-top">
                        <span className="currency-icon" style={{ color: cur.accent }} aria-hidden>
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

                {/* Transaction history */}
                <section className="tx-section">
                  <div className="tx-head">
                    <h2>Transaction History</h2>
                    <span className="chip">Recent activity</span>
                  </div>
                  <div className="tx-list card">
                    {TRANSACTIONS.map((tx) => {
                      const cur = CURRENCIES.find((c) => c.key === tx.currency)!;
                      const positive = tx.type !== 'withdraw';
                      return (
                        <div key={tx.id} className="tx-row">
                          <span className="tx-icon" style={{ color: cur.accent }} aria-hidden>
                            {cur.icon}
                          </span>
                          <div className="tx-body">
                            <div className="tx-desc">{tx.description}</div>
                            <div className="tx-meta">
                              {cur.name} · {tx.when}
                            </div>
                          </div>
                          <div className={`tx-amount ${positive ? 'pos' : 'neg'}`}>
                            {TX_SIGN[tx.type]}{formatAmount(tx.amount)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </>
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
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
          margin-bottom: 2rem;
        }
        .currency {
          border-top: 3px solid var(--imperium-gold);
          padding: 1.5rem;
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

        .tx-head {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        .tx-head h2 {
          font-size: 1.3rem;
          font-weight: 800;
        }
        .tx-list {
          padding: 0.5rem 0;
        }
        .tx-row {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          padding: 0.85rem 1.25rem;
          border-bottom: 1px solid rgba(212, 175, 55, 0.08);
        }
        .tx-row:last-child {
          border-bottom: none;
        }
        .tx-icon {
          font-size: 1.2rem;
          width: 36px;
          text-align: center;
          flex-shrink: 0;
        }
        .tx-body {
          flex: 1;
          min-width: 0;
        }
        .tx-desc {
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--text);
        }
        .tx-meta {
          font-size: 0.76rem;
          color: var(--text-dim);
          font-family: var(--font-mono);
        }
        .tx-amount {
          font-family: var(--font-mono);
          font-weight: 800;
          font-size: 0.98rem;
          white-space: nowrap;
        }
        .tx-amount.pos {
          color: #6ee7b7;
        }
        .tx-amount.neg {
          color: #fca5a5;
        }
      `}</style>
    </DashboardShell>
  );
}
