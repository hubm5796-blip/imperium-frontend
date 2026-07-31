'use client';

import { useEffect, useState } from 'react';

interface ServerStatus {
  online: boolean;
  playerCount: number;
  maxPlayers: number;
}

const SERVER_IP = 'play.imperiummc.net';

export default function LiveStats() {
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch('/api/server/status', { cache: 'no-store' });
        if (!res.ok) throw new Error('status failed');
        const data = await res.json();
        if (!cancelled) setStatus(data);
      } catch {
        if (!cancelled) setStatus({ online: false, playerCount: 0, maxPlayers: 200 });
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const copyIp = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const online = status?.online ?? false;

  return (
    <div className="live">
      <div className={`live-dot ${online ? 'on' : 'off'}`} aria-hidden />
      <div className="live-meta">
        <span className="live-status">
          {status ? (online ? 'Server Online' : 'Launching Soon') : 'Checking…'}
        </span>
        <span className="live-count">
          {online ? `${status?.playerCount} / ${status?.maxPlayers} patricians` : 'Coming late 2026'}
        </span>
      </div>
      <button
        type="button"
        className="live-ip"
        onClick={copyIp}
        title="Copy server IP"
        aria-label={`Copy server IP ${SERVER_IP}`}
      >
        <span className="live-ip-label">IP</span>
        <span className="live-ip-value">{SERVER_IP}</span>
        <span className="live-ip-action">{copied ? 'Copied!' : 'Copy'}</span>
      </button>

      <style jsx>{`
        .live {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1.25rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 999px;
          backdrop-filter: blur(16px);
          flex-wrap: wrap;
          justify-content: center;
        }
        .live-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .live-dot.on {
          background: #10b981;
          box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6);
          animation: ping 2s infinite;
        }
        .live-dot.off {
          background: #f59e0b;
        }
        .live-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.3;
        }
        .live-status {
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--text);
        }
        .live-count {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .live-ip {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid var(--border-strong);
          border-radius: 999px;
          padding: 0.4rem 0.9rem;
          cursor: pointer;
          font-family: var(--font-mono);
          color: var(--imperium-gold);
          font-size: 0.82rem;
          transition: var(--transition);
        }
        .live-ip:hover {
          background: rgba(212, 175, 55, 0.18);
          transform: translateY(-1px);
        }
        .live-ip-label {
          font-size: 0.68rem;
          opacity: 0.7;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .live-ip-value {
          font-weight: 600;
        }
        .live-ip-action {
          opacity: 0.7;
          font-size: 0.74rem;
        }
        @keyframes ping {
          0% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5);
          }
          70% {
            box-shadow: 0 0 0 8px rgba(16, 185, 129, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
          }
        }
        @media (max-width: 480px) {
          .live {
            flex-direction: column;
            gap: 0.6rem;
            border-radius: var(--radius-lg);
            padding: 1rem 1.25rem;
          }
          .live-meta {
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
}
