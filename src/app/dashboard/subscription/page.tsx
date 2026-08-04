'use client';

import { useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import Reveal from '@/components/Reveal';
import { Icon } from '@/components/ui';
import { apiFetch } from '@/lib/api';
import { DONOR_TIERS, type DonorTier } from '@/lib/gamedata';

interface CurrentSubscription {
  subscriptionId?: string;
  productId?: string;
  status?: string;
  subscription?: null;
}

interface SubscriptionChangeAmount {
  currency: string;
  total: number;
}

interface ProratedAmount {
  presentment_currency: string;
  presentment_prorated_amount: number;
}

interface SubscriptionChangeResult {
  subscription_change: {
    status: string;
    prorated_amount: ProratedAmount;
    next_billing_amount: SubscriptionChangeAmount;
  };
}

/** Format an integer minor-unit amount (cents) + ISO currency code as e.g. "$12.50". */
function formatMoney(minorUnits: number, currency: string): string {
  const symbol = currency.toLowerCase() === 'usd' ? '$' : `${currency.toUpperCase()} `;
  return `${symbol}${(minorUnits / 100).toFixed(2)}`;
}

function tierBySubscriptionProductId(productId: string | undefined): DonorTier | null {
  if (!productId) return null;
  return DONOR_TIERS.find((t) => t.paynowSubscriptionProductId === productId) ?? null;
}

export default function SubscriptionPage() {
  return (
    <DashboardShell allowUnlinked>
      <SubscriptionView />
    </DashboardShell>
  );
}

function SubscriptionView() {
  return (
    <div className="sub-page">
      <Styles />
      <header className="page-header">
        <span className="eyebrow">Supporter Status</span>
        <h1>
          Manage Your <span className="text-gradient-gold">Subscription</span>
        </h1>
        <p>Switch tiers at any time. You&apos;re only ever charged the prorated difference.</p>
      </header>

      <AsyncCard load={() => apiFetch<CurrentSubscription>('/api/store/subscription')} bare>
        {(raw) => <SubscriptionContent current={raw as CurrentSubscription} />}
      </AsyncCard>
    </div>
  );
}

function SubscriptionContent({ current }: { current: CurrentSubscription }) {
  const currentTier = tierBySubscriptionProductId(current.productId);

  if (!currentTier || current.status === 'canceled') {
    return (
      <div className="card empty-state">
        <Icon name="crown" size={32} />
        <h2>No active subscription</h2>
        <p>You don&apos;t have an active donor subscription right now. Grab one in the store.</p>
        <a href="/store" className="btn btn-gold">
          Visit the Store
        </a>
      </div>
    );
  }

  const otherTiers = DONOR_TIERS.filter(
    (t) => t.paynowSubscriptionProductId && t.id !== currentTier.id,
  );

  return (
    <>
      <section className="block">
        <div className="card current-tier" style={{ ['--rank-color' as string]: currentTier.color }}>
          <span className="current-tier-icon" aria-hidden>
            {currentTier.icon}
          </span>
          <div>
            <div className="current-tier-label">Current tier</div>
            <div className="current-tier-name">{currentTier.name}</div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Switch Tier</h2>
        </div>
        <div className="tier-grid">
          {otherTiers.map((tier) => (
            <TierChangeCard key={tier.id} tier={tier} currentTier={currentTier} />
          ))}
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Cancel Subscription</h2>
        </div>
        <CancelSubscriptionCard />
      </section>
    </>
  );
}

type CancelState =
  | { step: 'idle' }
  | { step: 'confirming' }
  | { step: 'canceling' }
  | { step: 'done' }
  | { step: 'error'; message: string };

function CancelSubscriptionCard() {
  const [state, setState] = useState<CancelState>({ step: 'idle' });

  async function doCancel() {
    setState({ step: 'canceling' });
    try {
      await apiFetch('/api/store/subscription/cancel', { method: 'POST' });
      setState({ step: 'done' });
    } catch (err) {
      setState({ step: 'error', message: err instanceof Error ? err.message : 'Cancellation failed.' });
    }
  }

  if (state.step === 'done') {
    return (
      <div className="card cancel-card">
        <p>Your subscription has been canceled. You&apos;ll keep access until the end of the current billing period.</p>
        <a href="/store" className="btn btn-outline btn-sm" style={{ width: 'auto' }}>
          Back to Store
        </a>
      </div>
    );
  }

  return (
    <div className="card cancel-card">
      <p>Canceling stops future billing. You keep your current tier until the end of the paid period.</p>
      {state.step === 'idle' && (
        <button type="button" className="btn btn-outline btn-sm cancel-btn" onClick={() => setState({ step: 'confirming' })}>
          Cancel Subscription
        </button>
      )}
      {state.step === 'confirming' && (
        <div className="preview-actions">
          <button type="button" className="btn btn-outline btn-sm cancel-btn" onClick={() => void doCancel()}>
            Yes, cancel it
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setState({ step: 'idle' })}>
            Never mind
          </button>
        </div>
      )}
      {state.step === 'canceling' && (
        <button type="button" className="btn btn-outline btn-sm" disabled>
          Canceling…
        </button>
      )}
      {state.step === 'error' && (
        <>
          <p className="tier-error">{state.message}</p>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setState({ step: 'idle' })}>
            Try Again
          </button>
        </>
      )}
    </div>
  );
}

type FlowState =
  | { step: 'idle' }
  | { step: 'previewing' }
  | { step: 'confirming'; preview: SubscriptionChangeResult }
  | { step: 'verifying'; code: string }
  | { step: 'error'; message: string };

function TierChangeCard({ tier, currentTier }: { tier: DonorTier; currentTier: DonorTier }) {
  const [flow, setFlow] = useState<FlowState>({ step: 'idle' });
  const isUpgrade = tier.level > currentTier.level;

  async function startPreview() {
    setFlow({ step: 'previewing' });
    try {
      const preview = await apiFetch<SubscriptionChangeResult>(
        '/api/store/subscription/preview-change',
        { method: 'POST', body: JSON.stringify({ targetProductId: tier.paynowSubscriptionProductId }) },
      );
      setFlow({ step: 'confirming', preview });
    } catch (err) {
      setFlow({ step: 'error', message: err instanceof Error ? err.message : 'Preview failed.' });
    }
  }

  async function confirmChange(verificationCode?: string) {
    try {
      const result = await apiFetch<SubscriptionChangeResult>('/api/store/subscription/change', {
        method: 'POST',
        body: JSON.stringify({
          targetProductId: tier.paynowSubscriptionProductId,
          ...(verificationCode ? { verificationCode } : {}),
        }),
      });
      if (result.subscription_change.status === 'pending_verification') {
        setFlow({ step: 'verifying', code: '' });
        return;
      }
      // Applied (or pending payment/renewal) — reload to pick up the new state.
      window.location.reload();
    } catch (err) {
      setFlow({ step: 'error', message: err instanceof Error ? err.message : 'Change failed.' });
    }
  }

  return (
    <Reveal className="card card-hover tier-change-card" style={{ ['--rank-color' as string]: tier.color }}>
      <div className="tier-change-top">
        <span className="tier-change-icon" aria-hidden>
          {tier.icon}
        </span>
        <div>
          <div className="tier-change-name">{tier.name}</div>
          <div className="tier-change-dir">{isUpgrade ? 'Upgrade' : 'Downgrade'}</div>
        </div>
      </div>

      {flow.step === 'idle' && (
        <button type="button" className="btn btn-outline btn-sm" onClick={() => void startPreview()}>
          Preview Change
        </button>
      )}

      {flow.step === 'previewing' && (
        <button type="button" className="btn btn-outline btn-sm" disabled>
          Loading preview…
        </button>
      )}

      {flow.step === 'confirming' && (
        <div className="preview-box">
          <p>
            Due now:{' '}
            <strong>
              {formatMoney(
                flow.preview.subscription_change.prorated_amount.presentment_prorated_amount,
                flow.preview.subscription_change.prorated_amount.presentment_currency,
              )}
            </strong>
          </p>
          <p>
            Next billing cycle:{' '}
            <strong>
              {formatMoney(
                flow.preview.subscription_change.next_billing_amount.total,
                flow.preview.subscription_change.next_billing_amount.currency,
              )}
            </strong>
          </p>
          <div className="preview-actions">
            <button type="button" className="btn btn-gold btn-sm" onClick={() => void confirmChange()}>
              Confirm
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setFlow({ step: 'idle' })}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {flow.step === 'verifying' && (
        <div className="preview-box">
          <p>Enter the verification code sent to your billing e-mail.</p>
          <input
            type="text"
            className="verify-input"
            value={flow.code}
            onChange={(e) => setFlow({ step: 'verifying', code: e.target.value })}
            placeholder="Verification code"
          />
          <div className="preview-actions">
            <button
              type="button"
              className="btn btn-gold btn-sm"
              onClick={() => void confirmChange(flow.code)}
              disabled={!flow.code}
            >
              Submit
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setFlow({ step: 'idle' })}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {flow.step === 'error' && (
        <div className="preview-box">
          <p className="tier-error">{flow.message}</p>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setFlow({ step: 'idle' })}>
            Try Again
          </button>
        </div>
      )}
    </Reveal>
  );
}

function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: SUBSCRIPTION_CSS }} />;
}

const SUBSCRIPTION_CSS = `
.sub-page { }
.page-header { margin-bottom: 2rem; }
.page-header h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  font-weight: 900;
  margin: 0.35rem 0 0.25rem;
  line-height: 1.1;
}
.page-header p { color: var(--text-muted); font-size: 0.95rem; }

.block { margin-bottom: 2.25rem; }
.block-head { margin-bottom: 1rem; }
.block-head h2 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
}

.empty-state {
  text-align: center;
  padding: 3rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  color: var(--imperium-gold);
}
.empty-state p { color: var(--text-muted); font-size: 0.92rem; max-width: 420px; }

.current-tier {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.4rem 1.6rem;
  border-top: 2px solid var(--rank-color, var(--imperium-gold));
}
.current-tier-icon {
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 40%, transparent);
  font-size: 1.4rem;
}
.current-tier-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-dim);
}
.current-tier-name {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--rank-color, var(--imperium-gold));
}

.tier-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
}
.tier-change-card {
  padding: 1.4rem;
  border-top: 2px solid var(--rank-color, var(--imperium-gold));
}
.tier-change-top {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.tier-change-icon { font-size: 1.4rem; }
.tier-change-name {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--rank-color, var(--imperium-gold));
}
.tier-change-dir {
  font-size: 0.75rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.btn-sm { padding: 0.55rem 1rem; font-size: 0.85rem; width: 100%; }

.preview-box { display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.88rem; }
.preview-box p { color: var(--text-muted); margin: 0; }
.preview-box strong { color: var(--imperium-marble); }
.preview-actions { display: flex; gap: 0.5rem; margin-top: 0.4rem; }
.preview-actions .btn-sm { width: auto; flex: 1; }
.tier-error { color: #fca5a5 !important; }
.verify-input {
  padding: 0.55rem 0.75rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: rgba(255,255,255,0.03);
  color: var(--imperium-marble);
  font-size: 0.85rem;
}

.cancel-card {
  padding: 1.4rem 1.6rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}
.cancel-card p { color: var(--text-muted); font-size: 0.88rem; margin: 0; }
.cancel-btn { width: auto; border-color: #fca5a5; color: #fca5a5; }
.cancel-btn:hover { background: color-mix(in srgb, #fca5a5 12%, transparent); }
`;
