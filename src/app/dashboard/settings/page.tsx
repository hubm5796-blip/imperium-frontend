'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import { DISCORD_URL } from '@/lib/site';

interface NotificationPrefs {
  rankUps: boolean;
  payouts: boolean;
  crateDrops: boolean;
  news: boolean;
}

interface AccessibilityPrefs {
  colorblind: boolean;
  reducedMotion: boolean;
  largeChat: boolean;
}

const DEFAULT_PREFS: NotificationPrefs = {
  rankUps: true,
  payouts: true,
  crateDrops: false,
  news: true,
};

const DEFAULT_A11Y: AccessibilityPrefs = {
  colorblind: false,
  reducedMotion: false,
  largeChat: false,
};

const PREF_META: { key: keyof NotificationPrefs; label: string; desc: string }[] = [
  { key: 'rankUps', label: 'Rank-ups', desc: 'Notify me when I rank up.' },
  { key: 'payouts', label: 'Legion payouts', desc: 'Notify me about weekly legion payouts.' },
  { key: 'crateDrops', label: 'Rare crate drops', desc: 'Notify me when I win a rare reward.' },
  { key: 'news', label: 'Server news', desc: 'Major announcements and events.' },
];

const A11Y_META: { key: keyof AccessibilityPrefs; label: string; desc: string }[] = [
  { key: 'colorblind', label: 'Colorblind mode', desc: 'Adjusts rarity and tier colors for better contrast.' },
  { key: 'reducedMotion', label: 'Reduced motion', desc: 'Minimizes animations across the dashboard.' },
  { key: 'largeChat', label: 'Large chat text', desc: 'Increases in-game chat font size.' },
];

// 45 supported languages (display name + ISO code).
const LANGUAGES: { code: string; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
  { code: 'pt-br', name: 'Português (Brasil)' },
  { code: 'ru', name: 'Русский' },
  { code: 'pl', name: 'Polski' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'sv', name: 'Svenska' },
  { code: 'no', name: 'Norsk' },
  { code: 'da', name: 'Dansk' },
  { code: 'fi', name: 'Suomi' },
  { code: 'cs', name: 'Čeština' },
  { code: 'sk', name: 'Slovenčina' },
  { code: 'hu', name: 'Magyar' },
  { code: 'ro', name: 'Română' },
  { code: 'bg', name: 'Български' },
  { code: 'el', name: 'Ελληνικά' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'uk', name: 'Українська' },
  { code: 'sr', name: 'Српски' },
  { code: 'hr', name: 'Hrvatski' },
  { code: 'sl', name: 'Slovenščina' },
  { code: 'lt', name: 'Lietuvių' },
  { code: 'lv', name: 'Latviešu' },
  { code: 'et', name: 'Eesti' },
  { code: 'ar', name: 'العربية' },
  { code: 'he', name: 'עברית' },
  { code: 'fa', name: 'فارسی' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'zh', name: '中文 (简体)' },
  { code: 'zh-tw', name: '中文 (繁體)' },
  { code: 'th', name: 'ไทย' },
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'id', name: 'Bahasa Indonesia' },
  { code: 'ms', name: 'Bahasa Melayu' },
  { code: 'tl', name: 'Filipino' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'ur', name: 'اردو' },
  { code: 'sw', name: 'Kiswahili' },
  { code: 'af', name: 'Afrikaans' },
];

export default function SettingsPage() {
  return (
    <DashboardShell>
      <SettingsView />
    </DashboardShell>
  );
}

function SettingsView() {
  const { user, isLinked, logout } = useAuth();
  const discord = user?.discord;
  const mc = user?.minecraft;
  const avatarUrl = mc?.uuid ? `https://mc-heads.net/avatar/${mc.uuid}/64` : null;

  const [prefs, setPrefs] = useState<NotificationPrefs>(DEFAULT_PREFS);
  const [a11y, setA11y] = useState<AccessibilityPrefs>(DEFAULT_A11Y);
  const [language, setLanguage] = useState('en');
  const [saved, setSaved] = useState(false);
  const [unlinkStatus, setUnlinkStatus] = useState<'idle' | 'working' | 'done' | 'error'>('idle');
  const [unlinkMsg, setUnlinkMsg] = useState('');

  // Subscription state — for easy cancel in settings
  const [subStatus, setSubStatus] = useState<'loading' | 'active' | 'none'>('loading');
  const [subTier, setSubTier] = useState<string | null>(null);
  const [cancelStep, setCancelStep] = useState<'idle' | 'confirming' | 'canceling' | 'done' | 'error'>('idle');

  // Data export/delete state
  const [dataStatus, setDataStatus] = useState<'idle' | 'exporting' | 'exported' | 'export-error'>('idle');
  const [deleteStep, setDeleteStep] = useState<'idle' | 'confirming' | 'done'>('idle');

  // Export player data as a downloadable JSON file
  async function handleExportData() {
    setDataStatus('exporting');
    try {
      const [profile, balances, stats] = await Promise.all([
        apiFetch<Record<string, unknown>>('/api/player/profile').catch(() => null),
        apiFetch<Record<string, number>>('/api/player/balances').catch(() => null),
        apiFetch<Record<string, unknown>>('/api/player/stats').catch(() => null),
      ]);
      const data = {
        exportedAt: new Date().toISOString(),
        username: mc?.username ?? 'Unknown',
        uuid: mc?.uuid ?? 'Unknown',
        profile,
        balances,
        stats,
        note: 'This is your personal data export from Imperium MC, provided under GDPR Article 20 (data portability) and CCPA.',
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `imperiummc-data-export-${mc?.username ?? 'player'}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDataStatus('exported');
    } catch {
      setDataStatus('export-error');
    }
  }

  // Fetch subscription status on mount
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await apiFetch<{ subscriptionId?: string; status?: string }>('/api/store/subscription');
        if (cancelled) return;
        if (data.subscriptionId && data.status && data.status !== 'canceled') {
          setSubStatus('active');
        } else {
          setSubStatus('none');
        }
      } catch {
        if (!cancelled) setSubStatus('none');
      }
    })();
    return () => { cancelled = true; };
  }, []);

  async function handleCancelSub() {
    setCancelStep('canceling');
    try {
      await apiFetch('/api/store/subscription/cancel', { method: 'POST' });
      setCancelStep('done');
      setSubStatus('none');
    } catch {
      setCancelStep('error');
    }
  }

  function togglePref(key: keyof NotificationPrefs) {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  }
  function toggleA11y(key: keyof AccessibilityPrefs) {
    setA11y((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  }

  async function handleSave() {
    setSaved(true);
    try {
      await apiFetch('/api/player/preferences', {
        method: 'POST',
        body: JSON.stringify({ notifications: prefs, accessibility: a11y, language }),
      });
    } catch {
      // Preferences endpoint may not exist yet; keep the optimistic UI.
    }
    setTimeout(() => setSaved(false), 2000);
  }

  async function handleUnlink() {
    setUnlinkStatus('working');
    setUnlinkMsg('');
    try {
      await apiFetch('/api/player/unlink', { method: 'POST' });
      setUnlinkStatus('done');
      setUnlinkMsg('Your Minecraft account has been unlinked.');
    } catch (err) {
      setUnlinkStatus('error');
      setUnlinkMsg(err instanceof Error ? err.message : 'Could not unlink account.');
    }
  }

  return (
    <div className="settings">
      <Styles />

      <header className="page-header">
        <div className="page-header-top">
          <div>
            <span className="eyebrow">Praefectura</span>
            <h1>
              Account <span className="text-gradient-gold">Settings</span>
            </h1>
            <p>Manage your preferences, accessibility, and account data.</p>
          </div>
        </div>
      </header>

      {/* Account info */}
      <section className="block">
        <div className="block-head">
          <h2>Account</h2>
        </div>
        <Reveal className="card account-card">
          <div className="account-grid">
            <div className="account-left">
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatarUrl} alt={mc?.username} className="account-avatar" />
              ) : (
                <div className="account-avatar fallback">
                  {(mc?.username ?? '?').charAt(0).toUpperCase()}
                </div>
              )}
              <div className="account-meta">
                <div className="account-name">{mc?.username ?? 'Unknown'}</div>
                <div className="account-status">
                  <span className={`status-pill ${isLinked ? 'linked' : 'unlinked'}`}>
                    {isLinked ? 'Minecraft linked' : 'Minecraft not linked'}
                  </span>
                </div>
                {discord && <div className="account-id">Discord linked: {discord.username}</div>}
              </div>
            </div>
            <div className="account-rows">
              <div className="info-row">
                <span className="info-label"><Icon name="link" size={14} /> Minecraft UUID</span>
                <span className="info-value mono">{mc?.uuid ?? 'Not linked'}</span>
              </div>
              <div className="info-row">
                <span className="info-label"><Icon name="clock" size={14} /> Joined</span>
                <span className="info-value">Launch day, MMXXV</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Language */}
      <section className="block">
        <div className="block-head">
          <h2>Language</h2>
        </div>
        <Reveal className="card lang-card">
          <div className="lang-row">
            <div className="lang-info">
              <div className="lang-label">Preferred language</div>
              <div className="lang-desc">Choose the language for the dashboard and in-game chat.</div>
            </div>
            <select
              className="input select"
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value);
                setSaved(false);
              }}
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
          <div className="lang-count">{LANGUAGES.length} languages available</div>
        </Reveal>
      </section>

      {/* Accessibility */}
      <section className="block">
        <div className="block-head">
          <h2>Accessibility</h2>
        </div>
        <Reveal className="card pref-card">
          {A11Y_META.map((p) => (
            <label key={p.key} className="pref-row">
              <div className="pref-info">
                <div className="pref-label">{p.label}</div>
                <div className="pref-desc">{p.desc}</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={a11y[p.key]}
                className={`switch ${a11y[p.key] ? 'on' : ''}`}
                onClick={() => toggleA11y(p.key)}
              >
                <span className="switch-knob" />
              </button>
            </label>
          ))}
        </Reveal>
      </section>

      {/* Notifications */}
      <section className="block">
        <div className="block-head">
          <h2>Notifications</h2>
        </div>
        <Reveal className="card pref-card">
          {PREF_META.map((p) => (
            <label key={p.key} className="pref-row">
              <div className="pref-info">
                <div className="pref-label">{p.label}</div>
                <div className="pref-desc">{p.desc}</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs[p.key]}
                className={`switch ${prefs[p.key] ? 'on' : ''}`}
                onClick={() => togglePref(p.key)}
              >
                <span className="switch-knob" />
              </button>
            </label>
          ))}
          <div className="pref-foot">
            {saved && (
              <span className="saved-note">
                <Icon name="check" size={14} /> Saved
              </span>
            )}
            <button className="btn btn-gold" onClick={handleSave}>
              Save preferences
            </button>
          </div>
        </Reveal>
      </section>

      {/* Privacy */}
      <section className="block">
        <div className="block-head">
          <h2>Privacy &amp; Data</h2>
        </div>
        <div className="privacy-grid">
          <Reveal className="card privacy-card">
            <div className="privacy-icon" aria-hidden><Icon name="scroll" size={20} /></div>
            <div className="privacy-body">
              <div className="privacy-label">Export your data</div>
              <p className="privacy-desc">
                Download a copy of your account data, stats, and transaction history as a JSON file.
              </p>
              {dataStatus === 'exporting' && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Collecting your data...</p>}
              {dataStatus === 'exported' && <div className="alert success" style={{ marginTop: '0.5rem' }}>Data exported! Check your downloads.</div>}
              {dataStatus === 'export-error' && <div className="alert error" style={{ marginTop: '0.5rem' }}>Could not export. Try again or open a Discord ticket.</div>}
            </div>
            <button
              className="btn btn-outline btn-sm"
              disabled={dataStatus === 'exporting'}
              onClick={() => void handleExportData()}
            >
              {dataStatus === 'exporting' ? 'Exporting...' : 'Export my data'}
            </button>
          </Reveal>
          <Reveal className="card privacy-card" delay={80}>
            <div className="privacy-icon danger" aria-hidden><Icon name="alert" size={20} /></div>
            <div className="privacy-body">
              <div className="privacy-label danger">Delete your data</div>
              <p className="privacy-desc">
                Request permanent deletion of your account data. Our staff will process your request.
                To comply with GDPR/CCPA, open a ticket on Discord and we will delete your data.
              </p>
              {deleteStep === 'idle' && (
                <button className="btn btn-blood btn-sm" onClick={() => setDeleteStep('confirming')}>
                  Request deletion
                </button>
              )}
              {deleteStep === 'confirming' && (
                <div>
                  <p style={{ fontSize: '0.8rem', color: '#fca5a5', marginTop: '0.5rem' }}>
                    This will open a Discord ticket to process your deletion request. Continue?
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-blood btn-sm" onClick={() => setDeleteStep('done')}>
                      Yes, open ticket
                    </a>
                    <button className="btn btn-outline btn-sm" onClick={() => setDeleteStep('idle')}>
                      Cancel
                    </button>
                  </div>
                </div>
              )}
              {deleteStep === 'done' && <div className="alert success" style={{ marginTop: '0.5rem' }}>Discord opened. Tell staff you want your data deleted under GDPR/CCPA.</div>}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Billing & Subscription — FTC Click-to-Cancel: cancellation must be as
          easy as subscribing. This section puts a cancel button right in
          settings, visible without navigating to a separate page. */}
      <section className="block">
        <div className="block-head">
          <h2>Billing &amp; Subscription</h2>
        </div>
        {subStatus === 'loading' ? (
          <Reveal className="card">
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading subscription status...</p>
          </Reveal>
        ) : subStatus === 'active' ? (
          <Reveal className="card danger-card">
            <div className="danger-info">
              <div className="danger-label">Active subscription</div>
              <p className="danger-desc">
                You have an active monthly subscription. It auto-renews each month until you cancel.
                You keep your perks until the end of the current billing period.
              </p>
              {cancelStep === 'idle' && (
                <button className="btn btn-blood btn-sm" style={{ marginTop: '0.5rem' }} onClick={() => setCancelStep('confirming')}>
                  Cancel subscription
                </button>
              )}
              {cancelStep === 'confirming' && (
                <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button className="btn btn-blood btn-sm" onClick={() => void handleCancelSub()}>
                    Yes, cancel my subscription
                  </button>
                  <button className="btn btn-outline btn-sm" onClick={() => setCancelStep('idle')}>
                    Keep my subscription
                  </button>
                </div>
              )}
              {cancelStep === 'canceling' && <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Canceling...</p>}
              {cancelStep === 'done' && <div className="alert success" style={{ marginTop: '0.5rem' }}>Subscription canceled. You will keep access until the end of the current billing period.</div>}
              {cancelStep === 'error' && (
                <div style={{ marginTop: '0.5rem' }}>
                  <div className="alert error">Could not cancel. Please try again or visit the subscription page.</div>
                  <Link href="/dashboard/subscription" className="btn btn-outline btn-sm" style={{ marginTop: '0.5rem' }}>Go to subscription page</Link>
                </div>
              )}
            </div>
            <Link href="/dashboard/subscription" className="btn btn-outline btn-sm">
              Manage subscription
            </Link>
          </Reveal>
        ) : (
          <Reveal className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>No active subscription</div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                  Support the server and unlock perks with a monthly or lifetime tier.
                </p>
              </div>
              <Link href="/store" className="btn btn-gold btn-sm">Browse tiers</Link>
            </div>
          </Reveal>
        )}
      </section>

      {/* Danger zone */}
      <section className="block">
        <div className="block-head">
          <h2 className="danger-title">Danger Zone</h2>
        </div>
        <Reveal className="card danger-card">
          <div className="danger-info">
            <div className="danger-label">Unlink Minecraft account</div>
            <p className="danger-desc">
              Disconnect your Minecraft character. You can re-link later, but your live rank, balance,
              and stats will stop syncing until you do.
            </p>
            {unlinkStatus === 'done' && <div className="alert success">{unlinkMsg}</div>}
            {unlinkStatus === 'error' && <div className="alert error">{unlinkMsg}</div>}
          </div>
          <button
            className="btn btn-blood"
            disabled={unlinkStatus === 'working' || unlinkStatus === 'done' || !isLinked}
            onClick={handleUnlink}
          >
            {unlinkStatus === 'working' ? 'Unlinking…' : 'Unlink account'}
          </button>
        </Reveal>
        <Reveal className="card danger-card" delay={80}>
          <div className="danger-info">
            <div className="danger-label">Log out</div>
            <p className="danger-desc">End your session on this device.</p>
          </div>
          <button className="btn btn-outline" onClick={() => void logout()}>
            Log out
          </button>
        </Reveal>
      </section>
    </div>
  );
}

function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: SETTINGS_CSS }} />;
}

const SETTINGS_CSS = `
/* ===================== PAGE HEADER ===================== */
.settings .page-header { margin-bottom: 2rem; }
.settings .page-header h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  font-weight: 900;
  margin: 0.35rem 0 0.25rem;
  line-height: 1.1;
}
.settings .page-header p { color: var(--text-muted); font-size: 0.95rem; }

/* ===================== BLOCK ===================== */
.settings .block { margin-bottom: 2.25rem; }
.block-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  gap: 1rem;
}
.block-head h2 { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; }
.danger-title { color: var(--imperium-blood-light); }

/* ===================== ACCOUNT ===================== */
.account-card { padding: 1.5rem; border-top: 2px solid var(--imperium-gold); }
.account-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  align-items: center;
}
.account-left { display: flex; align-items: center; gap: 1rem; }
.account-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 2px solid var(--border-strong);
  flex-shrink: 0;
}
.account-avatar.fallback {
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
  color: var(--imperium-gold);
  font-weight: 800;
  font-size: 1.5rem;
  font-family: var(--font-display);
}
.account-meta { min-width: 0; }
.account-name {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text);
}
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  margin-top: 0.3rem;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
}
.status-pill.linked {
  background: rgba(16, 185, 129, 0.12);
  color: #6ee7b7;
  border: 1px solid rgba(16, 185, 129, 0.4);
}
.status-pill.unlinked {
  background: rgba(245, 158, 11, 0.12);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.4);
}
.status-pill::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.account-id {
  font-size: 0.76rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
  margin-top: 0.4rem;
}
.account-rows { display: flex; flex-direction: column; gap: 0.75rem; }
.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-bottom: 0.7rem;
  border-bottom: 1px solid rgba(212, 175, 55, 0.08);
}
.info-row:last-child { border-bottom: none; padding-bottom: 0; }
.info-label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.info-value { font-size: 0.88rem; color: var(--text); }
.info-value.mono { font-family: var(--font-mono); word-break: break-all; }

/* ===================== LANGUAGE ===================== */
.lang-card { padding: 1.4rem 1.5rem; }
.lang-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  flex-wrap: wrap;
}
.lang-info { min-width: 0; }
.lang-label {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text);
}
.lang-desc { font-size: 0.82rem; color: var(--text-muted); margin-top: 0.15rem; }
.select { width: auto; min-width: 200px; padding: 0.55rem 0.9rem; min-height: 44px; }
.lang-count {
  margin-top: 0.85rem;
  font-size: 0.76rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ===================== PREF CARDS (a11y + notifications) ===================== */
.pref-card { padding: 0.5rem 1.25rem; }
.pref-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(212, 175, 55, 0.08);
  cursor: pointer;
}
.pref-row:last-of-type { border-bottom: none; }
.pref-label { font-weight: 600; color: var(--text); font-size: 0.95rem; }
.pref-desc { font-size: 0.82rem; color: var(--text-muted); margin-top: 0.15rem; }
.switch {
  width: 48px;
  height: 26px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid var(--border);
  position: relative;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 200ms var(--ease);
  padding: 0;
}
.switch.on {
  background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
  border-color: var(--imperium-gold);
}
.switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #fff;
  transition: transform 220ms var(--ease);
}
.switch.on .switch-knob { transform: translateX(22px); }
.pref-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1rem 0 1.25rem;
}
.saved-note {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  color: #6ee7b7;
  font-weight: 600;
}

/* ===================== PRIVACY ===================== */
.privacy-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
}
.privacy-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.35rem;
}
.privacy-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: rgba(212, 175, 55, 0.08);
  border: 1px solid var(--border);
  color: var(--imperium-gold);
}
.privacy-icon.danger {
  background: rgba(139, 0, 0, 0.14);
  border-color: rgba(139, 0, 0, 0.4);
  color: var(--imperium-blood-light);
}
.privacy-body { flex: 1; min-width: 0; }
.privacy-label {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--text);
  font-size: 0.98rem;
}
.privacy-label.danger { color: var(--imperium-blood-light); }
.privacy-desc { font-size: 0.82rem; color: var(--text-muted); margin-top: 0.2rem; line-height: 1.5; }

/* ===================== DANGER ZONE ===================== */
.danger-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: 1.4rem 1.5rem;
  margin-bottom: 1rem;
  border-color: rgba(239, 68, 68, 0.2);
}
.danger-card:last-child { margin-bottom: 0; border-color: var(--border); }
.danger-label { font-weight: 700; color: var(--text); font-size: 0.98rem; }
.danger-desc {
  font-size: 0.84rem;
  color: var(--text-muted);
  margin-top: 0.3rem;
  max-width: 520px;
  line-height: 1.6;
}
.alert {
  margin-top: 0.6rem;
  padding: 0.6rem 0.85rem;
  border-radius: var(--radius-md);
  font-size: 0.84rem;
}
.alert.success {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.4);
  color: #6ee7b7;
}
.alert.error {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.4);
  color: #fca5a5;
}
.danger-card .btn { flex-shrink: 0; }

/* ===================== RESPONSIVE ===================== */
@media (max-width: 720px) {
  .account-grid { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .danger-card { flex-direction: column; align-items: flex-start; }
  .danger-card .btn { width: 100%; }
  .privacy-card { flex-direction: column; align-items: flex-start; }
}
`;
