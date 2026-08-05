'use client';

import { useEffect, useState, useCallback } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Reveal from '@/components/Reveal';
import { Icon, type IconName } from '@/components/ui';
import { useAdmin } from '@/context/AdminContext';
import { checkAdminPermissions, type AdminPermissions } from '@/lib/admin';
import { apiFetch, formatAmount } from '@/lib/api';

// ──────────────────────────────────────────────────────────────────────────
// Types — match the backend admin contract (and degrade gracefully when the
// backend returns partial / "not yet implemented" payloads).
// ──────────────────────────────────────────────────────────────────────────

interface AdminPlayerProfile {
  username: string;
  uuid: string;
  rank?: number;
  rankRoman?: string;
  prestige?: number;
  faction?: string | null;
  joinedAt?: string | null;
  denarius?: number;
  auctoritas?: number;
  civitas?: number;
  aureus?: number;
  playtimeHours?: number;
  kills?: number;
  deaths?: number;
  online?: boolean;
  lastSeen?: string | null;
}

interface AdminServerStatus {
  online: boolean;
  playerCount: number;
  maxPlayers: number;
  tps?: number | null;
  memoryUsedMb?: number | null;
  memoryMaxMb?: number | null;
  players?: { name: string; uuid?: string; ping?: number }[];
  source?: string;
}

type PunishAction = 'warn' | 'mute' | 'kick' | 'ban';

interface ActionMeta {
  action: PunishAction;
  label: string;
  icon: IconName;
  destructive: boolean;
  needsReason: boolean;
  needsDuration: boolean;
}

const ACTIONS: ActionMeta[] = [
  { action: 'warn', label: 'Warn', icon: 'alert', destructive: false, needsReason: true, needsDuration: false },
  { action: 'mute', label: 'Mute', icon: 'mute', destructive: true, needsReason: true, needsDuration: true },
  { action: 'kick', label: 'Kick', icon: 'log-out', destructive: true, needsReason: true, needsDuration: false },
  { action: 'ban', label: 'Ban', icon: 'ban', destructive: true, needsReason: true, needsDuration: true },
];

export default function AdminPage() {
  return (
    <DashboardShell allowUnlinked>
      <AdminGate />
    </DashboardShell>
  );
}

/** Gate the whole panel behind confirmed admin privileges. */
function AdminGate() {
  // The client-side perms come from the shared AdminContext (used by the
  // sidebar too). But the page also re-checks on load directly so the gate
  // can't be spoofed by a stale cache — and the API routes verify again
  // server-side, so even this is just a UX layer.
  const { perms: ctxPerms, loading } = useAdmin();
  const [perms, setPerms] = useState<AdminPermissions>(ctxPerms);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let cancelled = false;
    checkAdminPermissions()
      .then((p) => {
        if (!cancelled) {
          setPerms(p);
          setChecking(false);
        }
      })
      .catch(() => {
        if (!cancelled) setChecking(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (checking || loading) return <AdminLoading />;
  if (!(perms.isAdmin || perms.isMod || perms.isHelper)) return <AccessDenied />;
  return <AdminPanel perms={perms} />;
}

function AdminLoading() {
  return (
    <div className="admin-loading">
      <div className="skeleton" style={{ height: '2.5rem', width: '16rem', marginBottom: '1.5rem' }} />
      <div className="loading-grid">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton" style={{ height: '7rem' }} />
        ))}
      </div>
      <style jsx>{`
        .admin-loading {
          padding: 1rem 0;
        }
        .loading-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        }
      `}</style>
    </div>
  );
}

function AccessDenied() {
  return (
    <div className="access-denied card">
      <div className="ad-icon" aria-hidden>
        <Icon name="lock" size={44} />
      </div>
      <h1>Access Denied</h1>
      <p>
        You don&apos;t have permission to view the admin panel. This area is restricted to staff with
        in-game admin, moderator, or helper privileges (verified via LuckPerms).
      </p>
      <p className="ad-hint">
        If you believe this is an error, ensure your Discord account is linked to a Minecraft account
        that holds a staff rank.
      </p>
      <Styles />
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Main panel
// ──────────────────────────────────────────────────────────────────────────

function AdminPanel({ perms }: { perms: AdminPermissions }) {
  const [selected, setSelected] = useState<AdminPlayerProfile | null>(null);
  const [status, setStatus] = useState<AdminServerStatus | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);
  const [broadcastOpen, setBroadcastOpen] = useState(false);

  const refreshStatus = useCallback(async () => {
    setStatusLoading(true);
    try {
      const data = await apiFetch<AdminServerStatus>('/api/admin/status');
      setStatus(data);
    } catch {
      setStatus({
        online: false,
        playerCount: 0,
        maxPlayers: 200,
        tps: null,
        memoryUsedMb: null,
        memoryMaxMb: null,
        players: [],
        source: 'fallback',
      });
    } finally {
      setStatusLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshStatus();
  }, [refreshStatus]);

  const roleBadge = perms.isAdmin ? 'Admin' : perms.isMod ? 'Moderator' : 'Helper';

  return (
    <div className="admin">
      <Styles />

      <header className="page-header">
        <span className="eyebrow">Imperial Command</span>
        <h1>
          <span className="text-gradient-gold">Admin</span> Panel
        </h1>
        <p>
          Manage players, monitor the realm, and execute staff commands. Signed in as{' '}
          <span className="role-badge" data-role={roleBadge.toLowerCase()}>
            {roleBadge}
          </span>
        </p>
      </header>

      {/* ───────────── SERVER STATUS ───────────── */}
      <ServerStatus status={status} loading={statusLoading} onRefresh={refreshStatus} />

      {/* ───────────── PLAYER LOOKUP + MANAGEMENT ───────────── */}
      <section className="block">
        <div className="block-head">
          <h2>Player Lookup</h2>
          <span className="block-sub">Search by username or UUID</span>
        </div>
        <PlayerLookup onSelect={setSelected} selected={selected} />
      </section>

      {selected && (
        <section className="block">
          <div className="block-head">
            <h2>Player Management</h2>
            <span className="block-sub">{selected.username}</span>
          </div>
          <PlayerManagement profile={selected} perms={perms} />
        </section>
      )}

      {/* ───────────── QUICK ACTIONS ───────────── */}
      <section className="block">
        <div className="block-head">
          <h2>Quick Actions</h2>
          <span className="block-sub">Server-wide commands</span>
        </div>
        <QuickActions
          perms={perms}
          broadcastOpen={broadcastOpen}
          setBroadcastOpen={setBroadcastOpen}
        />
      </section>

      {/* ───────────── SUPPORT TICKETS ───────────── */}
      <TicketManager />
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Server Status
// ──────────────────────────────────────────────────────────────────────────

function ServerStatus({
  status,
  loading,
  onRefresh,
}: {
  status: AdminServerStatus | null;
  loading: boolean;
  onRefresh: () => void;
}) {
  const tps = status?.tps;
  const tpsColor =
    tps == null ? 'var(--text-dim)' : tps >= 19 ? '#6ee7b7' : tps >= 15 ? '#f5e1a4' : '#fca5a5';

  const memPct =
    status?.memoryUsedMb != null && status?.memoryMaxMb && status.memoryMaxMb > 0
      ? Math.min(100, Math.round((status.memoryUsedMb / status.memoryMaxMb) * 100))
      : null;

  return (
    <Reveal className="card status-card">
      <div className="status-head">
        <div className="status-title">
          <span className={`status-dot ${status?.online ? 'on' : 'off'}`} aria-hidden />
          <h3>{status?.online ? 'Realm Online' : 'Realm Offline'}</h3>
        </div>
        <button
          className="btn btn-ghost btn-refresh"
          onClick={onRefresh}
          disabled={loading}
          aria-label="Refresh server status"
        >
          <span aria-hidden className={loading ? 'spin' : ''}>
            <Icon name="reload" size={16} />
          </span>
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      <div className="status-grid">
        <div className="status-stat">
          <span className="ss-icon" aria-hidden>
            <Icon name="users" size={18} />
          </span>
          <div className="ss-body">
            <div className="ss-value">
              {loading ? '—' : `${formatAmount(status?.playerCount ?? 0)}`}
              <span className="ss-max"> / {formatAmount(status?.maxPlayers ?? 200)}</span>
            </div>
            <div className="ss-label">Players Online</div>
          </div>
        </div>

        <div className="status-stat">
          <span className="ss-icon" aria-hidden>
            <Icon name="activity" size={18} />
          </span>
          <div className="ss-body">
            <div className="ss-value" style={{ color: tpsColor }}>
              {tps == null ? '—' : tps.toFixed(1)}
            </div>
            <div className="ss-label">TPS</div>
          </div>
        </div>

        <div className="status-stat">
          <span className="ss-icon" aria-hidden>
            <Icon name="hammer" size={18} />
          </span>
          <div className="ss-body">
            <div className="ss-value">
              {memPct == null
                ? '—'
                : `${formatAmount(status?.memoryUsedMb ?? 0)} MB`}
            </div>
            <div className="ss-label">
              {memPct == null
                ? 'Memory'
                : `Memory · ${memPct}% of ${formatAmount(status?.memoryMaxMb ?? 0)} MB`}
            </div>
            {memPct != null && (
              <div className="ss-bar" aria-hidden>
                <span style={{ width: `${memPct}%` }} />
              </div>
            )}
          </div>
        </div>
      </div>

      {status?.players && status.players.length > 0 && (
        <div className="status-players">
          <div className="sp-head">Online Players</div>
          <div className="sp-chips">
            {status.players.slice(0, 40).map((p) => (
              <span key={p.uuid || p.name} className="sp-chip">
                {p.name}
              </span>
            ))}
            {status.players.length > 40 && (
              <span className="sp-more">+{status.players.length - 40} more</span>
            )}
          </div>
        </div>
      )}

      {status?.source === 'fallback' && (
        <div className="status-note">
          <Icon name="alert" size={14} /> Detailed server metrics unavailable — showing fallback
          data. The backend may not be connected yet.
        </div>
      )}
    </Reveal>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Player Lookup
// ──────────────────────────────────────────────────────────────────────────

function PlayerLookup({
  selected,
  onSelect,
}: {
  selected: AdminPlayerProfile | null;
  onSelect: (p: AdminPlayerProfile | null) => void;
}) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notImplemented, setNotImplemented] = useState(false);

  const runSearch = useCallback(
    async (q: string) => {
      const trimmed = q.trim();
      if (!trimmed) return;
      setLoading(true);
      setError(null);
      setNotImplemented(false);
      try {
        const data = await apiFetch<AdminPlayerProfile & { notImplemented?: boolean }>(
          `/api/admin/player?query=${encodeURIComponent(trimmed)}`
        );
        if ((data as { notImplemented?: boolean }).notImplemented) {
          setNotImplemented(true);
          onSelect(null);
        } else if (data && data.uuid) {
          onSelect(data);
        } else {
          setError('No profile returned for that player.');
          onSelect(null);
        }
      } catch (err) {
        const e = err as Error & { status?: number };
        if (e.status === 501) {
          setNotImplemented(true);
        } else if (e.status === 404) {
          setError('No player matched that name or UUID.');
        } else {
          setError(e.message || 'Lookup failed.');
        }
        onSelect(null);
      } finally {
        setLoading(false);
      }
    },
    [onSelect]
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runSearch(query);
  };

  return (
    <Reveal className="card lookup-card">
      <form className="lookup-form" onSubmit={onSubmit}>
        <div className="lookup-input-wrap">
          <span className="lookup-icon" aria-hidden>
            <Icon name="search" size={18} />
          </span>
          <input
            className="input lookup-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Username or UUID (e.g. CaesarAugustus)"
            aria-label="Player name or UUID"
            autoFocus
          />
        </div>
        <button type="submit" className="btn btn-gold" disabled={loading || !query.trim()}>
          {loading ? 'Searching…' : 'Search'}
        </button>
      </form>

      {error && (
        <div className="lookup-msg error">
          <Icon name="alert" size={16} /> {error}
        </div>
      )}
      {notImplemented && (
        <div className="lookup-msg warn">
          <Icon name="alert" size={16} /> Player lookup isn&apos;t connected to the backend yet.
          Once the WebPanelCommandHandler exposes GET_PLAYER_PROFILE, results will appear here.
        </div>
      )}

      {selected && !error && !notImplemented && <PlayerProfileCard profile={selected} />}
    </Reveal>
  );
}

function PlayerProfileCard({ profile }: { profile: AdminPlayerProfile }) {
  const joined = profile.joinedAt ? new Date(profile.joinedAt) : null;
  return (
    <div className="profile-card">
      <div className="profile-head">
        <div className="profile-avatar">
          {(profile.username || '?').charAt(0).toUpperCase()}
        </div>
        <div className="profile-meta">
          <div className="profile-name">
            {profile.username}
            {profile.online && <span className="online-tag">Online</span>}
          </div>
          <div className="profile-uuid">{profile.uuid}</div>
        </div>
        {profile.rankRoman && (
          <div className="profile-rank" title={`Rank ${profile.rankRoman}`}>
            <Icon name="crown" size={18} />
            <span>{profile.rankRoman}</span>
          </div>
        )}
      </div>

      <div className="profile-grid">
        <Stat label="Prestige" value={profile.prestige != null ? `Era ${profile.prestige}` : '—'} />
        <Stat label="Faction" value={profile.faction || '—'} />
        <Stat label="Playtime" value={profile.playtimeHours != null ? `${formatAmount(profile.playtimeHours)} h` : '—'} />
        <Stat label="Joined" value={joined ? joined.toLocaleDateString() : '—'} />
        <Stat label="Kills" value={formatAmount(profile.kills ?? 0)} />
        <Stat label="Deaths" value={formatAmount(profile.deaths ?? 0)} />
      </div>

      {(profile.denarius != null ||
        profile.aureus != null ||
        profile.auctoritas != null ||
        profile.civitas != null) && (
        <div className="profile-balances">
          <Balance label="Denarius" value={profile.denarius} color="#d4af37" />
          <Balance label="Aureus" value={profile.aureus} color="#e8c563" />
          <Balance label="Auctoritas" value={profile.auctoritas} color="#c9a227" />
          <Balance label="Civitas" value={profile.civitas} color="#3e7cb1" />
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="pstat">
      <div className="pstat-value">{value}</div>
      <div className="pstat-label">{label}</div>
    </div>
  );
}

function Balance({ label, value, color }: { label: string; value: number | undefined; color: string }) {
  return (
    <div className="pbal" style={{ ['--bal-color' as string]: color }}>
      <div className="pbal-value">{formatAmount(value ?? 0)}</div>
      <div className="pbal-label">{label}</div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Player Management
// ──────────────────────────────────────────────────────────────────────────

function PlayerManagement({
  profile,
  perms,
}: {
  profile: AdminPlayerProfile;
  perms: AdminPermissions;
}) {
  const [pending, setPending] = useState<ActionMeta | null>(null);
  const [reason, setReason] = useState('');
  const [duration, setDuration] = useState('1h');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  const canModerate = perms.isMod || perms.isAdmin;

  const openAction = (meta: ActionMeta) => {
    if (!canModerate) return;
    setResult(null);
    setReason('');
    setDuration('1h');
    setPending(meta);
  };

  const confirm = async () => {
    if (!pending) return;
    setSubmitting(true);
    setResult(null);
    try {
      const data = await apiFetch<{ ok?: boolean; notImplemented?: boolean; error?: string }>(
        '/api/admin/punish',
        {
          method: 'POST',
          body: JSON.stringify({
            target: profile.uuid || profile.username,
            action: pending.action,
            reason: reason.trim(),
            duration: pending.needsDuration ? duration : undefined,
          }),
        }
      );
      if (data.notImplemented) {
        setResult({ ok: false, message: data.error || 'Action not connected to the backend yet.' });
      } else {
        setResult({
          ok: true,
          message: `${pending.label} issued to ${profile.username}.`,
        });
      }
    } catch (err) {
      const e = err as Error & { status?: number };
      if (e.status === 501) {
        setResult({ ok: false, message: 'Punishment forwarding is not available on the backend yet.' });
      } else if (e.status === 403) {
        setResult({ ok: false, message: 'You do not have permission to do that.' });
      } else {
        setResult({ ok: false, message: e.message || 'Action failed.' });
      }
    } finally {
      setSubmitting(false);
      setPending(null);
    }
  };

  return (
    <Reveal className="card mgmt-card">
      {!canModerate ? (
        <div className="mgmt-locked">
          <Icon name="lock" size={20} />
          <span>Your role ({perms.isHelper ? 'Helper' : 'Unknown'}) can view profiles but cannot issue moderation actions.</span>
        </div>
      ) : (
        <>
          <div className="mgmt-actions">
            {ACTIONS.map((a) => (
              <button
                key={a.action}
                className={`btn action-btn ${a.destructive ? 'btn-blood' : 'btn-outline'}`}
                onClick={() => openAction(a)}
              >
                <span aria-hidden>
                  <Icon name={a.icon} size={16} />
                </span>
                {a.label}
              </button>
            ))}
          </div>
          <p className="mgmt-hint">
            Actions are logged with your account and forwarded to the in-game WebPanelCommandHandler.
          </p>
        </>
      )}

      {result && (
        <div className={`mgmt-result ${result.ok ? 'ok' : 'err'}`}>
          <Icon name={result.ok ? 'check' : 'alert'} size={16} /> {result.message}
        </div>
      )}

      {pending && (
        <ConfirmDialog
          title={`${pending.label} ${profile.username}?`}
          destructive={pending.destructive}
          confirmLabel={pending.label}
          onCancel={() => setPending(null)}
          onConfirm={confirm}
          submitting={submitting}
        >
          <p className="cd-text">
            You are about to <strong>{pending.label}</strong>{' '}
            <strong>{profile.username}</strong>.
            {pending.destructive && ' This is a disruptive action.'}
          </p>
          <label className="cd-field">
            <span className="cd-label">Reason</span>
            <textarea
              className="input cd-textarea"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={pending.needsReason ? 'Required' : 'Optional context'}
              rows={2}
            />
          </label>
          {pending.needsDuration && (
            <label className="cd-field">
              <span className="cd-label">Duration</span>
              <select
                className="input cd-select"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="10m">10 minutes</option>
                <option value="1h">1 hour</option>
                <option value="6h">6 hours</option>
                <option value="1d">1 day</option>
                <option value="7d">7 days</option>
                <option value="30d">30 days</option>
                <option value="permanent">Permanent</option>
              </select>
            </label>
          )}
        </ConfirmDialog>
      )}
    </Reveal>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Quick Actions
// ──────────────────────────────────────────────────────────────────────────

function QuickActions({
  perms,
  broadcastOpen,
  setBroadcastOpen,
}: {
  perms: AdminPermissions;
  broadcastOpen: boolean;
  setBroadcastOpen: (v: boolean) => void;
}) {
  const isAdmin = perms.isAdmin;
  const [reloadState, setReloadState] = useState<{ ok: boolean; message: string } | null>(null);
  const [reloading, setReloading] = useState(false);

  const doReload = async () => {
    setReloading(true);
    setReloadState(null);
    try {
      const data = await apiFetch<{ ok?: boolean; notImplemented?: boolean; error?: string }>(
        '/api/admin/reload',
        { method: 'POST', body: JSON.stringify({}) }
      );
      if (data.notImplemented) {
        setReloadState({ ok: false, message: data.error || 'Not available on the backend yet.' });
      } else {
        setReloadState({ ok: true, message: 'Config reload requested.' });
      }
    } catch (err) {
      const e = err as Error & { status?: number };
      setReloadState({
        ok: false,
        message: e.status === 403 ? 'You do not have permission.' : e.message || 'Reload failed.',
      });
    } finally {
      setReloading(false);
    }
  };

  const items: {
    key: string;
    label: string;
    desc: string;
    icon: IconName;
    destructive: boolean;
    disabled: boolean;
    onClick: () => void;
    loading?: boolean;
  }[] = [
    {
      key: 'broadcast',
      label: 'Broadcast',
      desc: 'Send a server-wide message',
      icon: 'megaphone',
      destructive: false,
      disabled: !isAdmin,
      onClick: () => setBroadcastOpen(true),
    },
    {
      key: 'reload',
      label: 'Reload Config',
      desc: 'Reload plugin/server config',
      icon: 'reload',
      destructive: true,
      disabled: !isAdmin,
      onClick: doReload,
      loading: reloading,
    },
  ];

  return (
    <>
      <div className="qa-grid">
        {items.map((it) => (
          <Reveal
            key={it.key}
            className={`card card-hover qa-card ${it.disabled ? 'disabled' : ''}`}
          >
            <button
              className="qa-btn"
              onClick={it.onClick}
              disabled={it.disabled || it.loading}
            >
              <span className={`qa-icon ${it.destructive ? 'danger' : ''}`} aria-hidden>
                <Icon name={it.icon} size={22} />
              </span>
              <span className="qa-body">
                <span className="qa-label">
                  {it.label}
                  {it.loading && <span className="qa-spinner" aria-hidden>…</span>}
                </span>
                <span className="qa-desc">
                  {it.disabled ? 'Admin role required' : it.desc}
                </span>
              </span>
              <span className="qa-arrow" aria-hidden>
                <Icon name="arrow-right" size={16} />
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {reloadState && (
        <div className={`qa-result ${reloadState.ok ? 'ok' : 'err'}`}>
          <Icon name={reloadState.ok ? 'check' : 'alert'} size={16} /> {reloadState.message}
        </div>
      )}

      {broadcastOpen && (
        <BroadcastDialog onClose={() => setBroadcastOpen(false)} />
      )}
    </>
  );
}

function BroadcastDialog({ onClose }: { onClose: () => void }) {
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  const submit = async () => {
    const msg = message.trim();
    if (!msg) return;
    setSubmitting(true);
    setResult(null);
    try {
      const data = await apiFetch<{ ok?: boolean; notImplemented?: boolean; error?: string }>(
        '/api/admin/broadcast',
        { method: 'POST', body: JSON.stringify({ message: msg }) }
      );
      if (data.notImplemented) {
        setResult({ ok: false, message: data.error || 'Not available on the backend yet.' });
      } else {
        setResult({ ok: true, message: 'Broadcast sent.' });
        setMessage('');
        setTimeout(onClose, 1200);
      }
    } catch (err) {
      const e = err as Error & { status?: number };
      setResult({
        ok: false,
        message: e.status === 403 ? 'You do not have permission.' : e.message || 'Broadcast failed.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ConfirmDialog
      title="Broadcast Message"
      destructive={false}
      confirmLabel="Send"
      onCancel={onClose}
      onConfirm={submit}
      submitting={submitting}
    >
      <p className="cd-text">This message will be shown to every player on the realm.</p>
      <label className="cd-field">
        <span className="cd-label">Message ({message.length}/256)</span>
        <textarea
          className="input cd-textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, 256))}
          placeholder="Hail, citizens of Imperium…"
          rows={3}
          autoFocus
        />
      </label>
      {result && (
        <div className={`cd-result ${result.ok ? 'ok' : 'err'}`}>
          <Icon name={result.ok ? 'check' : 'alert'} size={16} /> {result.message}
        </div>
      )}
    </ConfirmDialog>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Reusable confirm dialog
// ──────────────────────────────────────────────────────────────────────────

function ConfirmDialog({
  title,
  destructive,
  confirmLabel,
  onCancel,
  onConfirm,
  submitting,
  children,
}: {
  title: string;
  destructive: boolean;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
  submitting?: boolean;
  children?: React.ReactNode;
}) {
  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel, submitting]);

  return (
    <div className="cd-overlay" role="dialog" aria-modal="true" aria-label={title}>
      <div className={`cd-modal card ${destructive ? 'danger' : ''}`}>
        <div className="cd-head">
          <h3>{title}</h3>
        </div>
        <div className="cd-body">{children}</div>
        <div className="cd-actions">
          <button className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
          <button
            className={`btn ${destructive ? 'btn-blood' : 'btn-gold'}`}
            onClick={onConfirm}
            disabled={submitting}
          >
            {submitting ? 'Working…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Scoped styles
// ──────────────────────────────────────────────────────────────────────────

function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: ADMIN_CSS }} />;
}

const ADMIN_CSS = `
.admin {
  /* container */
}
.page-header { margin-bottom: 2rem; }
.page-header h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  font-weight: 900;
  margin: 0.35rem 0 0.25rem;
  line-height: 1.1;
}
.page-header p { color: var(--text-muted); font-size: 0.95rem; }
.role-badge {
  display: inline-block;
  padding: 0.05rem 0.5rem;
  border-radius: 6px;
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--imperium-gold-light);
  background: rgba(212, 175, 55, 0.12);
  border: 1px solid rgba(212, 175, 55, 0.35);
}
.role-badge[data-role="admin"] {
  color: #fda4a4;
  background: rgba(139, 0, 0, 0.18);
  border-color: rgba(139, 0, 0, 0.45);
}

/* ─── ACCESS DENIED ─── */
.access-denied {
  padding: 3rem 2.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.ad-icon {
  color: var(--imperium-blood-light);
  margin-bottom: 1rem;
  font-size: 2.5rem;
}
.access-denied h1 { font-size: 2rem; margin-bottom: 0.75rem; }
.access-denied p { color: var(--text-muted); max-width: 520px; line-height: 1.7; }
.ad-hint { margin-top: 0.75rem; font-size: 0.85rem; color: var(--text-dim); }

/* ─── BLOCK ─── */
.block { margin-bottom: 2.25rem; }
.block-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  gap: 1rem;
}
.block-head h2 { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; }
.block-sub {
  font-size: 0.78rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ─── SERVER STATUS ─── */
.status-card {
  padding: 1.5rem 1.75rem;
  margin-bottom: 2.25rem;
  border-top: 2px solid var(--imperium-gold);
}
.status-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}
.status-title { display: flex; align-items: center; gap: 0.6rem; }
.status-title h3 { font-size: 1.15rem; }
.status-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
}
.status-dot.on {
  background: #6ee7b7;
  box-shadow: 0 0 10px rgba(110, 231, 183, 0.7);
}
.status-dot.off {
  background: #fca5a5;
  box-shadow: 0 0 8px rgba(252, 165, 165, 0.5);
}
.btn-refresh { min-height: 40px; padding: 0.5rem 1rem; font-size: 0.85rem; }
.spin { display: inline-flex; animation: ad-spin 0.9s linear infinite; }
@keyframes ad-spin { to { transform: rotate(360deg); } }
.status-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
}
.status-stat {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}
.ss-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-sm);
  background: rgba(212, 175, 55, 0.1);
  color: var(--imperium-gold);
}
.ss-body { min-width: 0; flex: 1; }
.ss-value {
  font-family: var(--font-mono);
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--imperium-marble);
  line-height: 1.1;
}
.ss-max { font-size: 0.9rem; color: var(--text-dim); }
.ss-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-top: 2px;
}
.ss-bar {
  margin-top: 0.4rem;
  height: 4px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
}
.ss-bar span {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--imperium-gold-light), var(--imperium-gold-dark));
}
.status-players { margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px solid var(--border); }
.sp-head {
  font-family: var(--font-display);
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--imperium-gold);
  margin-bottom: 0.6rem;
}
.sp-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.sp-chip {
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  background: rgba(212, 175, 55, 0.08);
  border: 1px solid var(--border);
  color: var(--imperium-marble);
  font-size: 0.8rem;
  font-family: var(--font-mono);
}
.sp-more { color: var(--text-dim); font-size: 0.8rem; align-self: center; }
.status-note {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: var(--text-dim);
}

/* ─── LOOKUP ─── */
.lookup-card { padding: 1.5rem 1.75rem; }
.lookup-form {
  display: flex;
  gap: 0.75rem;
  align-items: stretch;
}
.lookup-input-wrap { position: relative; flex: 1; }
.lookup-icon {
  position: absolute;
  left: 0.9rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-dim);
  pointer-events: none;
}
.lookup-input { padding-left: 2.5rem; }
.lookup-form .btn { flex-shrink: 0; }
.lookup-msg {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.88rem;
}
.lookup-msg.error {
  color: #fca5a5;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
}
.lookup-msg.warn {
  color: var(--imperium-gold-light);
  background: rgba(212, 175, 55, 0.08);
  border: 1px solid var(--border-strong);
}

/* ─── PLAYER PROFILE CARD ─── */
.profile-card {
  margin-top: 1.25rem;
  padding: 1.4rem;
  border-radius: var(--radius-md);
  background: rgba(12, 11, 10, 0.5);
  border: 1px solid var(--border);
}
.profile-head {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
}
.profile-avatar {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.5rem;
  color: var(--imperium-gold);
  background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
}
.profile-meta { flex: 1; min-width: 0; }
.profile-name {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--imperium-marble);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.online-tag {
  padding: 0.05rem 0.45rem;
  border-radius: 4px;
  font-size: 0.65rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6ee7b7;
  background: rgba(16, 185, 129, 0.15);
  border: 1px solid rgba(16, 185, 129, 0.35);
  font-family: var(--font-body);
}
.profile-uuid {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-dim);
  margin-top: 2px;
  word-break: break-all;
}
.profile-rank {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.75rem;
  border-radius: var(--radius-sm);
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid var(--border-strong);
  color: var(--imperium-gold-light);
  font-family: var(--font-display);
  font-weight: 800;
  flex-shrink: 0;
}
.profile-grid {
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 130px), 1fr));
  margin-bottom: 1.1rem;
}
.pstat {
  padding: 0.6rem 0.8rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(212, 175, 55, 0.1);
  border-radius: var(--radius-sm);
}
.pstat-value {
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--imperium-marble);
  font-size: 0.95rem;
}
.pstat-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-dim);
  margin-top: 1px;
}
.profile-balances {
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 120px), 1fr));
}
.pbal {
  padding: 0.6rem 0.8rem;
  border-left: 3px solid var(--bal-color, var(--imperium-gold));
  background: rgba(255, 255, 255, 0.02);
  border-radius: var(--radius-sm);
}
.pbal-value {
  font-family: var(--font-mono);
  font-weight: 800;
  color: var(--bal-color, var(--imperium-gold-light));
}
.pbal-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-dim);
}

/* ─── MANAGEMENT ─── */
.mgmt-card { padding: 1.5rem 1.75rem; }
.mgmt-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
.action-btn { flex: 1 1 auto; min-width: 110px; }
.mgmt-hint {
  margin-top: 1rem;
  font-size: 0.8rem;
  color: var(--text-dim);
}
.mgmt-locked {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--text-muted);
  font-size: 0.88rem;
}
.mgmt-locked svg { color: var(--text-dim); }
.mgmt-result {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.88rem;
}
.mgmt-result.ok { color: #6ee7b7; background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); }
.mgmt-result.err { color: #fca5a5; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); }

/* ─── QUICK ACTIONS ─── */
.qa-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
}
.qa-card { padding: 0; overflow: hidden; }
.qa-card.disabled { opacity: 0.55; }
.qa-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1.1rem 1.25rem;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  color: inherit;
  font: inherit;
}
.qa-btn:disabled { cursor: not-allowed; }
.qa-icon {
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
.qa-icon.danger {
  background: rgba(139, 0, 0, 0.14);
  border-color: rgba(139, 0, 0, 0.4);
  color: var(--imperium-blood-light);
}
.qa-body { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.qa-label {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--imperium-gold);
}
.qa-desc { font-size: 0.78rem; color: var(--text-muted); }
.qa-arrow { color: var(--text-dim); transition: var(--transition); }
.qa-btn:not(:disabled):hover .qa-arrow { color: var(--imperium-gold); transform: translateX(3px); }
.qa-result {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.88rem;
}
.qa-result.ok { color: #6ee7b7; background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); }
.qa-result.err { color: #fca5a5; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); }

/* ─── CONFIRM DIALOG ─── */
.cd-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(8, 7, 6, 0.78);
  backdrop-filter: blur(4px);
  display: grid;
  place-items: center;
  padding: 1.5rem;
  animation: cd-fade 200ms var(--ease);
}
@keyframes cd-fade { from { opacity: 0; } to { opacity: 1; } }
.cd-modal {
  width: 100%;
  max-width: 480px;
  padding: 1.75rem;
  border-top: 2px solid var(--imperium-gold);
  animation: cd-rise 240ms var(--ease);
}
.cd-modal.danger { border-top-color: var(--imperium-blood-light); }
@keyframes cd-rise { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.cd-head { margin-bottom: 1rem; }
.cd-head h3 { font-size: 1.3rem; }
.cd-body { display: flex; flex-direction: column; gap: 0.9rem; }
.cd-text { color: var(--text-muted); font-size: 0.92rem; line-height: 1.6; }
.cd-field { display: flex; flex-direction: column; gap: 0.4rem; }
.cd-label {
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--imperium-gold);
  font-family: var(--font-display);
}
.cd-textarea { resize: vertical; min-height: 60px; }
.cd-select { cursor: pointer; }
.cd-actions { display: flex; justify-content: flex-end; gap: 0.6rem; margin-top: 1.5rem; }
.cd-result {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.9rem;
  border-radius: var(--radius-md);
  font-size: 0.85rem;
}
.cd-result.ok { color: #6ee7b7; background: rgba(16, 185, 129, 0.1); }
.cd-result.err { color: #fca5a5; background: rgba(239, 68, 68, 0.1); }

@media (max-width: 600px) {
  .lookup-form { flex-direction: column; }
  .profile-head { flex-wrap: wrap; }
}
`;

// ──────────────────────────────────────────────────────────────────────────
// Support Tickets — shows all tickets, allows staff to respond
// ──────────────────────────────────────────────────────────────────────────

interface AdminTicket {
  id: string;
  uuid: string;
  username: string;
  category: string;
  subject: string;
  status: string;
  priority: string;
  staff_response: string | null;
  responded_at: string | null;
  created_at: string;
}

function TicketManager() {
  const [tickets, setTickets] = useState<AdminTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [response, setResponse] = useState('');
  const [responding, setResponding] = useState(false);
  const [filter, setFilter] = useState<'all' | 'open' | 'responded' | 'closed'>('all');

  const loadTickets = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch<{ tickets: AdminTicket[] }>('/api/tickets/list' + (filter !== 'all' ? `?status=${filter}` : ''));
      setTickets(data.tickets ?? []);
    } catch {
      setTickets([]);
    }
    setLoading(false);
  }, [filter]);

  useEffect(() => { loadTickets(); }, [loadTickets]);

  async function handleRespond(ticketId: string) {
    if (!response.trim()) return;
    setResponding(true);
    try {
      await apiFetch('/api/tickets/respond', {
        method: 'POST',
        body: JSON.stringify({ id: ticketId, response: response.trim(), status: 'responded' }),
      });
      setResponse('');
      setExpanded(null);
      loadTickets();
    } catch {
      // ignore
    }
    setResponding(false);
  }

  const openCount = tickets.filter((t) => t.status === 'open').length;

  return (
    <section className="block">
      <div className="block-head">
        <h2>Support Tickets</h2>
        <span className="block-sub">
          {openCount > 0 ? `${openCount} open` : 'All handled'}
          <button onClick={loadTickets} style={{ marginLeft: '0.75rem', fontSize: '0.8rem', background: 'none', border: '1px solid var(--border)', color: 'var(--text-muted)', borderRadius: '6px', padding: '0.2rem 0.5rem', cursor: 'pointer' }}>
            Refresh
          </button>
        </span>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {(['all', 'open', 'responded', 'closed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '0.3rem 0.75rem', fontSize: '0.8rem', borderRadius: '6px', cursor: 'pointer',
              background: filter === f ? 'rgba(212,175,55,0.15)' : 'transparent',
              color: filter === f ? 'var(--imperium-gold)' : 'var(--text-muted)',
              border: `1px solid ${filter === f ? 'rgba(212,175,55,0.4)' : 'var(--border)'}`,
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading tickets...</p>
      ) : tickets.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No tickets found.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {tickets.map((t) => (
            <div key={t.id} className="card" style={{ padding: '1rem 1.25rem' }}>
              <div
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', cursor: 'pointer' }}
                onClick={() => { setExpanded(expanded === t.id ? null : t.id); setResponse(''); }}
              >
                <div>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t.subject}</span>
                  <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', fontWeight: 600, padding: '0.1rem 0.4rem', borderRadius: '4px', background: t.status === 'open' ? 'rgba(239,68,68,0.15)' : 'rgba(34,197,94,0.15)', color: t.status === 'open' ? '#fca5a5' : '#4ade80' }}>
                    {t.status}
                  </span>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                  <div>{t.username}</div>
                  <div>{new Date(t.created_at).toLocaleDateString()}</div>
                </div>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>#{t.id} · {t.category}</div>

              {expanded === t.id && (
                <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
                  {t.staff_response && (
                    <div style={{ marginBottom: '0.75rem', padding: '0.6rem 0.75rem', background: 'rgba(212,175,55,0.06)', borderRadius: '6px', fontSize: '0.85rem' }}>
                      <strong style={{ color: 'var(--imperium-gold)' }}>Previous response:</strong> {t.staff_response}
                    </div>
                  )}
                  <textarea
                    value={response}
                    onChange={(e) => setResponse(e.target.value)}
                    placeholder="Type your response..."
                    rows={3}
                    style={{ width: '100%', padding: '0.5rem', fontSize: '0.85rem', background: 'var(--bg-input, rgba(0,0,0,0.2))', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '6px', resize: 'vertical' }}
                  />
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <button onClick={() => handleRespond(t.id)} className="btn btn-gold btn-sm" disabled={responding || !response.trim()}>
                      {responding ? 'Sending...' : 'Respond & mark handled'}
                    </button>
                    <button onClick={() => setExpanded(null)} className="btn btn-ghost btn-sm">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
