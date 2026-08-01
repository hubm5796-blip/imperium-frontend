import { ReactNode } from 'react';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

/**
 * Standard themed chrome for a restored public page: NavBar + Footer via
 * SiteLayout, a centered Roman header (eyebrow / gradient title / lead) and a
 * "coming soon" content card describing what will live here. Keeps the 15+
 * restored pages visually consistent without duplicating markup.
 */
export default function RomanPage({
  eyebrow,
  title,
  titleAccent,
  lead,
  children,
  comingSoon = true,
}: {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  lead: string;
  children?: ReactNode;
  comingSoon?: boolean;
}) {
  return (
    <SiteLayout>
      <Styles
        css={`
          .page-head {
            text-align: center;
            max-width: 760px;
            margin: 0 auto 3rem;
          }
          .page-title {
            font-size: clamp(2.25rem, 6vw, 3.5rem);
            font-weight: 900;
            margin-bottom: 1rem;
          }
          .page-lead {
            font-size: 1.1rem;
            color: var(--text-muted);
            line-height: 1.75;
          }
          .page-body {
            max-width: 820px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 2rem;
          }
          .coming-card {
            text-align: center;
            padding: clamp(2rem, 5vw, 3.25rem);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.85rem;
          }
          .coming-mark {
            font-size: 2.4rem;
            color: var(--imperium-gold);
          }
          .coming-card h2 {
            font-size: clamp(1.4rem, 3vw, 1.9rem);
            font-weight: 900;
          }
          .coming-card p {
            color: var(--text-muted);
            max-width: 560px;
            line-height: 1.75;
          }
          .coming-cta {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
            justify-content: center;
            margin-top: 0.6rem;
          }
        `}
      />

      <section className="page-head">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            {title}{' '}
            {titleAccent ? <span className="text-gradient-gold">{titleAccent}</span> : null}
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">{lead}</p>
        </Reveal>
      </section>

      <div className="page-body">
        {children}

        {comingSoon ? (
          <Reveal>
            <section className="card coming-card">
              <div className="coming-mark" aria-hidden>
                ✦
              </div>
              <h2>Arriving with the realm launch</h2>
              <p>
                This section is being forged as we approach the 2026 launch. Join the Discord to be
                the first to know when it goes live — and to help shape how it turns out.
              </p>
              <div className="coming-cta">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Join the Legion
                </a>
                <Link href="/" className="btn btn-outline">
                  Back to Home
                </Link>
              </div>
            </section>
          </Reveal>
        ) : null}
      </div>
    </SiteLayout>
  );
}

/** A themed feature grid for restored pages that want to preview content. */
export function RomanFeatureGrid({
  items,
}: {
  items: { icon: IconName; title: string; desc: string }[];
}) {
  return (
    <>
      <Styles
        css={`
          .rfg {
            display: grid;
            gap: 1.25rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
          }
          .rfg-card {
            height: 100%;
            display: flex;
            flex-direction: column;
          }
          .rfg-icon {
            font-size: 1.9rem;
            width: 56px;
            height: 56px;
            display: grid;
            place-items: center;
            border-radius: var(--radius-md);
            background: rgba(212, 175, 55, 0.1);
            border: 1px solid var(--border);
            margin-bottom: 1rem;
            color: var(--imperium-gold);
          }
          .rfg-title {
            font-size: 1.15rem;
            margin-bottom: 0.5rem;
          }
          .rfg-desc {
            color: var(--text-muted);
            font-size: 0.92rem;
            line-height: 1.7;
          }
        `}
      />
      <Reveal>
        <div className="rfg">
          {items.map((item) => (
            <article key={item.title} className="card card-hover rfg-card">
              <div className="rfg-icon" aria-hidden>
                <Icon name={item.icon} size={26} />
              </div>
              <h3 className="rfg-title">{item.title}</h3>
              <p className="rfg-desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </>
  );
}
