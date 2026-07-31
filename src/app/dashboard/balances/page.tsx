'use client';

import { useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import Reveal from '@/components/Reveal';
import { Icon, CurrencyGlyph, type IconName } from '@/components/ui';
import { apiFetch, formatAmount } from '@/lib/api';
import type { PlayerBalances } from '@/lib/types';
import { CURRENCIES, type CurrencyKey } from '@/lib/gamedata';

type TxType = 'deposit' | 'withdraw' | 'reward';

interface Transaction {
  id: string;
  currency: CurrencyKey;
  type: TxType;
  amount: number;
  description: string;
  when: string;
}

// Demo ledger (static until the live transaction API ships). 20 entries so the
// history section reads as a real, scrollable treasury record.
const TRANSACTIONS: Transaction[] = [
  { id: 'tx1', currency: 'denarius', type: 'reward', amount: 125000, description: 'Blocks mined payout', when: '2m ago' },
  { id: 'tx2', currency: 'auctoritas', type: 'deposit', amount: 200, description: 'Daily login bonus', when: '1h ago' },
  { id: 'tx3', currency: 'denarius', type: 'withdraw', amount: 50000, description: 'Bought Rank IV unlock', when: '3h ago' },
  { id: 'tx4', currency: 'civitas', type: 'deposit', amount: 35, description: 'Legion weekly payout', when: '5h ago' },
  { id: 'tx5', currency: 'aureus', type: 'withdraw', amount: 8, description: 'Bought Rare crate key', when: '8h ago' },
  { id: 'tx6', currency: 'denarius', type: 'reward', amount: 84000, description: 'PvP arena winnings', when: '1d ago' },
  { id: 'tx7', currency: 'auctoritas', type: 'reward', amount: 150, description: 'Quest completion', when: '1d ago' },
  { id: 'tx8', currency: 'civitas', type: 'withdraw', amount: 20, description: 'Donated to legion bank', when: '2d ago' },
  { id: 'tx9', currency: 'denarius', type: 'deposit', amount: 250000, description: 'Sold netherite on exchange', when: '2d ago' },
  { id: 'tx10', currency: 'aureus', type: 'reward', amount: 3, description: 'Voting streak milestone', when: '3d ago' },
  { id: 'tx11', currency: 'denarius', type: 'reward', amount: 62000, description: 'Boss raid spoils', when: '3d ago' },
  { id: 'tx12', currency: 'auctoritas', type: 'withdraw', amount: 750, description: 'Unlocked Vulcan\u2019s Wake trail', when: '4d ago' },
  { id: 'tx13', currency: 'civitas', type: 'deposit', amount: 50, description: 'Built a public monument', when: '4d ago' },
  { id: 'tx14', currency: 'denarius', type: 'withdraw', amount: 180000, description: 'Purchased plot of land', when: '5d ago' },
  { id: 'tx15', currency: 'aureus', type: 'deposit', amount: 5, description: 'Mythic crate reward', when: '6d ago' },
  { id: 'tx16', currency: 'denarius', type: 'reward', amount: 95000, description: 'Mob grind session', when: '6d ago' },
  { id: 'tx17', currency: 'auctoritas', type: 'reward', amount: 300, description: 'Achievement unlocked', when: '7d ago' },
  { id: 'tx18', currency: 'denarius', type: 'withdraw', amount: 40000, description: 'Repair all gear', when: '8d ago' },
  { id: 'tx19', currency: 'civitas', type: 'deposit', amount: 28, description: 'Held a senate seat', when: '9d ago' },
  { id: 'tx20', currency: 'aureus', type: 'withdraw', amount: 12, description: 'Bought Legendary crate key', when: '10d ago' },
];

const TX_SIGN: Record<TxType, string> = {
  deposit: '+',
  reward: '+',
  withdraw: '\u2212',
};

const QUICK_ACTIONS: { href: string; icon: IconName; label: string; desc: string }[] = [
  { href: '/dashboard', icon: 'star', label: 'Vote', desc: 'Earn daily Denarius' },
  { href: '/dashboard/balances', icon: 'landmark', label: 'Bank', desc: 'Store your treasury' },
  { href: '/dashboard/stats', icon: 'trending-up', label: 'Trade Exchange', desc: 'Marketplace rates' },
];

export default function BalancesPage() {
  return (
    <DashboardShell>
      <BalancesView />
    </DashboardShell>
  );
}

function BalancesView() {
  return (
    <div className="balances">
      <Styles />

      <header className="page-header">
        <span className="eyebrow">Imperial Treasury</span>
        <h1>
          Your <span className="text-gradient-gold">Balances</span>
        </h1>
        <p>The four currencies that power the empire &mdash; and where they go.</p>
      </header>

      {/* ───────────── QUICK ACTIONS ───────────── */}
      <section className="block">
        <div className="quick-actions">
          {QUICK_ACTIONS.map((a, i) => (
            <Reveal key={a.label} as="a" className="card card-hover quick-action" delay={i * 60}>
              <a href={a.href} className="quick-action-link">
                <span className="quick-action-icon" aria-hidden>
                  <Icon name={a.icon} size={20} />
                </span>
                <span className="quick-action-body">
                  <span className="quick-action-label">{a.label}</span>
                  <span className="quick-action-desc">{a.desc}</span>
                </span>
                <span className="quick-action-arrow" aria-hidden>
                  <Icon name="arrow-right" size={16} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <AsyncCard load={() => apiFetch<PlayerBalances>('/api/player/balances')} bare>
        {(raw) => {
          const b = raw as PlayerBalances;
          return (
            <>
              {/* ───────────── LARGE CURRENCY CARDS ───────────── */}
              <section className="block">
                <div className="block-head">
                  <h2>The Four Currencies</h2>
                </div>
                <div className="currency-grid">
                  {CURRENCIES.map((cur, i) => (
                    <Reveal
                      key={cur.key}
                      className="card card-hover currency-card"
                      delay={i * 70}
                      style={{ ['--cur-color' as string]: cur.accent }}
                    >
                      <div className="currency-glow" aria-hidden />
                      <div className="currency-top">
                        <span className="currency-icon" aria-hidden>
                          <CurrencyGlyph currency={cur.key} size={28} />
                        </span>
                        <span className="currency-name">{cur.name}</span>
                      </div>
                      <div className="currency-value">{formatAmount(b[cur.key])}</div>
                      <p className="currency-desc">{cur.description}</p>
                    </Reveal>
                  ))}
                </div>
              </section>

              {/* ───────────── TRANSACTION HISTORY ───────────── */}
              <section className="block">
                <div className="block-head">
                  <h2>Transaction History</h2>
                  <span className="block-sub">Last 20 transactions</span>
                </div>
                <div className="card tx-card">
                  <div className="tx-list">
                    {TRANSACTIONS.map((tx) => {
                      const cur = CURRENCIES.find((c) => c.key === tx.currency)!;
                      const positive = tx.type !== 'withdraw';
                      return (
                        <div key={tx.id} className="tx-row">
                          <span className="tx-icon" style={{ color: cur.accent }} aria-hidden>
                            <CurrencyGlyph currency={cur.key} size={20} />
                          </span>
                          <div className="tx-body">
                            <div className="tx-desc">{tx.description}</div>
                            <div className="tx-meta">
                              <span className="tx-cur">{cur.name}</span>
                              <span className="tx-sep">·</span>
                              <span className="tx-when">{tx.when}</span>
                              <span className="tx-type-tag" data-type={tx.type}>
                                {tx.type}
                              </span>
                            </div>
                          </div>
                          <div className={`tx-amount ${positive ? 'pos' : 'neg'}`}>
                            {TX_SIGN[tx.type]}
                            {formatAmount(tx.amount)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </>
          );
        }}
      </AsyncCard>
    </div>
  );
}

/** Scoped <style> — matches the dashboard page's Styles() pattern. */
function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: BALANCES_CSS }} />;
}

const BALANCES_CSS = `
.balances {
  /* container */
}
.page-header {
  margin-bottom: 2rem;
}
.page-header h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  font-weight: 900;
  margin: 0.35rem 0 0.25rem;
  line-height: 1.1;
}
.page-header p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* ─── BLOCK ─── */
.block {
  margin-bottom: 2.25rem;
}
.block-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  gap: 1rem;
}
.block-head h2 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
}
.block-sub {
  font-size: 0.78rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ─── QUICK ACTIONS ─── */
.quick-actions {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
}
.quick-action {
  padding: 0;
  overflow: hidden;
}
.quick-action-link {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1.1rem 1.25rem;
  text-decoration: none;
}
.quick-action-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid var(--border);
  color: var(--imperium-gold);
}
.quick-action-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}
.quick-action-label {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--imperium-gold);
  font-size: 1rem;
}
.quick-action-desc {
  font-size: 0.78rem;
  color: var(--text-muted);
}
.quick-action-arrow {
  color: var(--text-dim);
  transition: var(--transition);
}
.quick-action:hover .quick-action-arrow {
  color: var(--imperium-gold);
  transform: translateX(3px);
}

/* ─── CURRENCY CARDS ─── */
.currency-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
}
.currency-card {
  position: relative;
  padding: 1.6rem;
  border-top: 2px solid var(--cur-color, var(--imperium-gold));
  overflow: hidden;
}
.currency-glow {
  position: absolute;
  top: -40%;
  right: -15%;
  width: 60%;
  height: 120%;
  background: radial-gradient(circle, color-mix(in srgb, var(--cur-color, var(--imperium-gold)) 16%, transparent), transparent 65%);
  pointer-events: none;
}
.currency-card > * {
  position: relative;
  z-index: 1;
}
.currency-top {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}
.currency-icon {
  width: 54px;
  height: 54px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--cur-color, var(--imperium-gold)) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--cur-color, var(--imperium-gold)) 40%, transparent);
  color: var(--cur-color, var(--imperium-gold));
}
.currency-name {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--cur-color, var(--imperium-gold));
}
.currency-value {
  font-size: 2.1rem;
  font-weight: 900;
  font-family: var(--font-mono);
  color: var(--imperium-marble);
  margin-bottom: 0.5rem;
  text-shadow: 0 0 24px color-mix(in srgb, var(--cur-color, var(--imperium-gold)) 30%, transparent);
}
.currency-desc {
  color: var(--text-muted);
  font-size: 0.84rem;
  line-height: 1.55;
}

/* ─── TRANSACTION HISTORY ─── */
.tx-card {
  padding: 0.5rem;
}
.tx-list {
  display: flex;
  flex-direction: column;
}
.tx-row {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.85rem 1.1rem;
  border-bottom: 1px solid rgba(212, 175, 55, 0.07);
  transition: background var(--transition);
}
.tx-row:last-child {
  border-bottom: none;
}
.tx-row:hover {
  background: rgba(212, 175, 55, 0.04);
}
.tx-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.03);
}
.tx-body {
  flex: 1;
  min-width: 0;
}
.tx-desc {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--imperium-marble);
}
.tx-meta {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.76rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
  margin-top: 0.15rem;
  flex-wrap: wrap;
}
.tx-cur {
  color: var(--text-muted);
}
.tx-amount {
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 1rem;
  white-space: nowrap;
  flex-shrink: 0;
}
.tx-amount.pos {
  color: #6ee7b7;
}
.tx-amount.neg {
  color: #fca5a5;
}
.tx-type-tag {
  margin-left: 0.3rem;
  padding: 0.05rem 0.4rem;
  border-radius: 4px;
  font-size: 0.66rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 1px solid transparent;
}
.tx-type-tag[data-type="deposit"] {
  color: #6ee7b7;
  background: rgba(16, 185, 129, 0.12);
  border-color: rgba(16, 185, 129, 0.3);
}
.tx-type-tag[data-type="reward"] {
  color: var(--imperium-gold-light);
  background: rgba(212, 175, 55, 0.12);
  border-color: rgba(212, 175, 55, 0.3);
}
.tx-type-tag[data-type="withdraw"] {
  color: #fca5a5;
  background: rgba(239, 68, 68, 0.12);
  border-color: rgba(239, 68, 68, 0.3);
}

@media (max-width: 560px) {
  .tx-row {
    gap: 0.6rem;
    padding: 0.75rem 0.85rem;
  }
  .tx-icon {
    width: 34px;
    height: 34px;
  }
  .tx-amount {
    font-size: 0.9rem;
  }
}
`;
