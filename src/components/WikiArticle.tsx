import { ReactNode } from 'react';
import Link from 'next/link';
import SiteLayout from './SiteLayout';
import Styles from './Styles';
import { Icon } from './ui';
import { WIKI_ARTICLES, type WikiArticleMeta } from '@/lib/wiki';
import { DISCORD_URL } from '@/lib/site';

/**
 * Shared shell for a single wiki article page. Renders the SiteLayout, a
 * breadcrumb, a two-column layout (sticky sidebar nav + article body), and
 * "next article" / footer CTAs. The article body is passed as children.
 *
 * Server-component safe (no hooks, no event handlers).
 */
export default function WikiArticle({
  article,
  children,
}: {
  article: WikiArticleMeta;
  children: ReactNode;
}) {
  const accent = article.accent;
  const nextArticle = nextAfter(article.slug);

  return (
    <SiteLayout width="wide">
      <Styles
        css={`
          /* ── Breadcrumb ─────────────────────────────────────────── */
          .wk-crumbs {
            display: flex;
            align-items: center;
            gap: 0.4rem;
            flex-wrap: wrap;
            font-size: 0.82rem;
            color: var(--text-dim);
            margin-bottom: 1.75rem;
          }
          .wk-crumbs a {
            color: var(--text-muted);
            text-decoration: none;
            transition: color var(--transition);
          }
          .wk-crumbs a:hover { color: var(--imperium-gold); }
          .wk-crumbs .sep { opacity: 0.5; }
          .wk-crumbs .here { color: var(--imperium-gold); font-weight: 600; }

          /* ── Layout: sidebar + body ────────────────────────────── */
          .wk-layout {
            display: grid;
            grid-template-columns: 280px minmax(0, 1fr);
            gap: 2.5rem;
            align-items: start;
          }
          @media (max-width: 900px) {
            .wk-layout { grid-template-columns: 1fr; gap: 1.5rem; }
          }

          /* ── Sidebar ───────────────────────────────────────────── */
          .wk-sidebar {
            position: sticky;
            top: 90px;
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
          }
          @media (max-width: 900px) {
            .wk-sidebar { position: static; }
          }
          .wk-nav-card { padding: 1.1rem 1.15rem; }
          .wk-nav-title {
            font-family: var(--font-display);
            font-size: 0.72rem;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--text-dim);
            margin-bottom: 0.85rem;
            display: flex;
            align-items: center;
            gap: 0.45rem;
          }
          .wk-nav-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.15rem; }
          .wk-nav-link {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            padding: 0.5rem 0.6rem;
            border-radius: var(--radius-sm);
            color: var(--text-muted);
            text-decoration: none;
            font-size: 0.88rem;
            line-height: 1.3;
            border: 1px solid transparent;
            transition: var(--transition);
          }
          .wk-nav-link:hover {
            color: var(--imperium-marble);
            background: rgba(212, 175, 55, 0.06);
          }
          .wk-nav-link.active {
            color: var(--imperium-gold);
            background: rgba(212, 175, 55, 0.1);
            border-color: var(--border-strong);
            font-weight: 600;
          }
          .wk-nav-link-icon { color: var(--nav-icon, var(--text-dim)); flex-shrink: 0; }
          .wk-nav-link.active .wk-nav-link-icon { color: var(--imperium-gold); }

          /* ── Article body ──────────────────────────────────────── */
          .wk-article {
            min-width: 0;
            max-width: 820px;
            margin: 0 auto;
          }
          .wk-head {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 0.5rem;
          }
          .wk-head-icon {
            width: 60px;
            height: 60px;
            flex-shrink: 0;
            display: grid;
            place-items: center;
            border-radius: var(--radius-md);
            background: color-mix(in srgb, ${accent} 14%, transparent);
            border: 1px solid color-mix(in srgb, ${accent} 38%, transparent);
            color: ${accent};
          }
          .wk-head-meta {
            font-family: var(--font-display);
            font-size: 0.74rem;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: ${accent};
            display: block;
            margin-bottom: 0.2rem;
          }
          .wk-title {
            font-size: clamp(1.9rem, 4vw, 2.7rem);
            font-weight: 900;
            line-height: 1.1;
            margin: 0;
          }
          .wk-lead {
            font-size: 1.08rem;
            color: var(--text-muted);
            line-height: 1.7;
            margin: 1.25rem 0 0;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid var(--border);
          }

          /* ── Prose (children styling hooks) ────────────────────── */
          .wk-prose > section { margin-top: 2.5rem; }
          .wk-prose > section:first-child { margin-top: 2rem; }
          .wk-prose h2 {
            font-family: var(--font-display);
            font-size: clamp(1.4rem, 2.6vw, 1.85rem);
            font-weight: 800;
            margin: 0 0 1rem;
            display: flex;
            align-items: center;
            gap: 0.7rem;
          }
          .wk-prose h2::before {
            content: '';
            display: inline-block;
            width: 4px;
            height: 1.1em;
            border-radius: 2px;
            background: ${accent};
            flex-shrink: 0;
          }
          .wk-prose h3 {
            font-size: 1.12rem;
            font-weight: 700;
            margin: 1.5rem 0 0.6rem;
            color: var(--imperium-marble);
          }
          .wk-prose p {
            color: var(--text-muted);
            line-height: 1.75;
            margin: 0 0 1rem;
            font-size: 0.97rem;
          }
          .wk-prose ul, .wk-prose ol {
            color: var(--text-muted);
            line-height: 1.75;
            margin: 0 0 1.25rem;
            padding-left: 1.4rem;
            font-size: 0.97rem;
          }
          .wk-prose ul { list-style: none; padding-left: 0; }
          .wk-prose ul li {
            position: relative;
            padding-left: 1.3rem;
            margin-bottom: 0.45rem;
          }
          .wk-prose ul li::before {
            content: '◆';
            position: absolute;
            left: 0;
            top: 0.05rem;
            color: ${accent};
            font-size: 0.6rem;
          }
          .wk-prose ol { padding-left: 1.5rem; }
          .wk-prose ol li { margin-bottom: 0.5rem; }
          .wk-prose strong { color: var(--imperium-marble); font-weight: 700; }
          .wk-prose code {
            font-family: var(--font-mono);
            font-size: 0.85em;
            background: rgba(212, 175, 55, 0.1);
            border: 1px solid var(--border);
            color: var(--imperium-gold-light);
            padding: 0.1rem 0.4rem;
            border-radius: var(--radius-xs);
          }
          .wk-prose a { color: var(--imperium-gold); text-decoration: underline; text-underline-offset: 2px; }

          /* ── Tables (shared by every article) ──────────────────── */
          .wk-table-wrap {
            width: 100%;
            overflow-x: auto;
            margin: 0 0 1.5rem;
            border: 1px solid var(--border);
            border-radius: var(--radius-md);
            background: var(--bg-card);
          }
          .wk-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.9rem;
            min-width: 420px;
          }
          .wk-table thead th {
            text-align: left;
            font-family: var(--font-display);
            font-size: 0.72rem;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--imperium-gold);
            padding: 0.85rem 1rem;
            border-bottom: 1px solid var(--border-strong);
            background: rgba(10, 9, 8, 0.5);
            white-space: nowrap;
          }
          .wk-table tbody td {
            padding: 0.75rem 1rem;
            border-bottom: 1px solid var(--border);
            color: var(--text-muted);
            vertical-align: top;
          }
          .wk-table tbody tr:last-child td { border-bottom: none; }
          .wk-table tbody tr:hover td { background: rgba(212, 175, 55, 0.04); }
          .wk-table td strong, .wk-table th strong { color: var(--imperium-marble); }
          .wk-table code { font-size: 0.82em; }

          /* ── Callout / note block ──────────────────────────────── */
          .wk-note {
            display: flex;
            gap: 0.85rem;
            padding: 1rem 1.15rem;
            border-radius: var(--radius-md);
            background: color-mix(in srgb, ${accent} 8%, var(--bg-card));
            border: 1px solid color-mix(in srgb, ${accent} 30%, var(--border));
            margin: 0 0 1.5rem;
          }
          .wk-note-icon { color: ${accent}; flex-shrink: 0; margin-top: 0.1rem; }
          .wk-note p { margin: 0; color: var(--text); font-size: 0.92rem; line-height: 1.65; }
          .wk-note p strong { color: var(--imperium-marble); }

          /* ── Footer: next + help ────────────────────────────────── */
          .wk-foot { margin-top: 3.5rem; display: flex; flex-direction: column; gap: 1.25rem; }
          .wk-next {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            padding: 1.5rem 1.75rem;
            text-decoration: none;
            transition: var(--transition);
          }
          .wk-next:hover { transform: translateY(-3px); border-color: var(--border-strong); }
          .wk-next-label {
            font-family: var(--font-display);
            font-size: 0.72rem;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--text-dim);
            display: block;
            margin-bottom: 0.2rem;
          }
          .wk-next-title { font-size: 1.25rem; font-weight: 800; color: var(--imperium-marble); }
          .wk-next:hover .wk-next-title { color: var(--imperium-gold); }
          .wk-help {
            text-align: center;
            padding: clamp(1.75rem, 4vw, 2.5rem);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.75rem;
          }
          .wk-help h3 { font-size: clamp(1.3rem, 2.5vw, 1.7rem); font-weight: 900; margin: 0; }
          .wk-help p { color: var(--text-muted); max-width: 520px; line-height: 1.7; margin: 0; }
          .wk-help-cta { display: flex; gap: 0.85rem; flex-wrap: wrap; justify-content: center; margin-top: 0.5rem; }
        `}
      />

      {/* Breadcrumb */}
      <nav className="wk-crumbs" aria-label="Breadcrumb">
        <Link href="/" className="">Home</Link>
        <span className="sep" aria-hidden>/</span>
        <Link href="/wiki">Wiki</Link>
        <span className="sep" aria-hidden>/</span>
        <span className="here">{article.title}</span>
      </nav>

      <div className="wk-layout">
        {/* Sticky sidebar nav */}
        <aside className="wk-sidebar" aria-label="Wiki navigation">
          <nav className="card wk-nav-card">
            <span className="wk-nav-title">
              <Icon name="scroll" size={14} /> Wiki Articles
            </span>
            <ul className="wk-nav-list">
              <li>
                <Link
                  href="/wiki"
                  className={`wk-nav-link ${''}`}
                  style={{ ['--nav-icon' as string]: 'var(--imperium-gold)' } as React.CSSProperties}
                >
                  <Icon name="landmark" size={16} className="wk-nav-link-icon" />
                  <span>Wiki Home</span>
                </Link>
              </li>
              {WIKI_ARTICLES.map((a) => {
                const active = a.slug === article.slug;
                return (
                  <li key={a.slug}>
                    <Link
                      href={`/wiki/${a.slug}`}
                      className={`wk-nav-link ${active ? 'active' : ''}`}
                      style={{ ['--nav-icon' as string]: active ? a.accent : 'var(--text-dim)' } as React.CSSProperties}
                      aria-current={active ? 'page' : undefined}
                    >
                      <Icon name={a.icon} size={16} className="wk-nav-link-icon" />
                      <span>{a.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Article body */}
        <article className="wk-article" style={{ ['--wk-accent' as string]: accent } as React.CSSProperties}>
          <header className="wk-head">
            <span className="wk-head-icon" aria-hidden>
              <Icon name={article.icon} size={28} />
            </span>
            <div>
              <span className="wk-head-meta">{article.category}</span>
            </div>
          </header>
          <h1 className="wk-title">{article.title}</h1>
          <p className="wk-lead">{article.blurb}</p>

          <div className="wk-prose">{children}</div>

          {/* Footer: next article + help */}
          <footer className="wk-foot">
            {nextArticle ? (
              <Link href={`/wiki/${nextArticle.slug}`} className="card card-hover card-accent wk-next">
                <span>
                  <span className="wk-next-label">Next Article</span>
                  <span className="wk-next-title">{nextArticle.title}</span>
                </span>
                <span style={{ color: nextArticle.accent }} aria-hidden>
                  <Icon name="arrow-right" size={24} />
                </span>
              </Link>
            ) : (
              <Link href="/wiki" className="card card-hover card-accent wk-next">
                <span>
                  <span className="wk-next-label">Back to</span>
                  <span className="wk-next-title">Wiki Home</span>
                </span>
                <span style={{ color: 'var(--imperium-gold)' }} aria-hidden>
                  <Icon name="arrow-right" size={24} />
                </span>
              </Link>
            )}

            <section className="card wk-help">
              <div className="wk-help-mark" aria-hidden style={{ color: 'var(--imperium-gold)', fontSize: '1.8rem' }}>✦</div>
              <h3>Still need a hand?</h3>
              <p>
                Type <code>/help</code> or <code>/next</code> in-game for instant guidance, or ask the community in our Discord.
              </p>
              <div className="wk-help-cta">
                <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  Ask on Discord
                </a>
                <Link href="/wiki" className="btn btn-outline">
                  All Wiki Articles
                </Link>
              </div>
            </section>
          </footer>
        </article>
      </div>
    </SiteLayout>
  );
}

/** Find the article that follows the given slug, wrapping to the index. */
function nextAfter(slug: string): WikiArticleMeta | null {
  const idx = WIKI_ARTICLES.findIndex((a) => a.slug === slug);
  if (idx === -1) return null;
  return WIKI_ARTICLES[(idx + 1) % WIKI_ARTICLES.length];
}

/** Shared table primitive so article pages stay terse. */
export function WikiTable({
  head,
  children,
}: {
  head: ReactNode[];
  children: ReactNode;
}) {
  return (
    <div className="wk-table-wrap">
      <table className="wk-table">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/** Themed note / callout block. */
export function WikiNote({
  children,
  icon = 'help',
}: {
  children: ReactNode;
  icon?: 'help' | 'gift' | 'sparkles' | 'alert' | 'star' | 'swords' | 'shield';
}) {
  return (
    <div className="wk-note">
      <span className="wk-note-icon" aria-hidden>
        <Icon name={icon} size={18} />
      </span>
      <div>{children}</div>
    </div>
  );
}
