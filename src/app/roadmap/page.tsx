import type { Metadata } from 'next';
import RomanPage from '@/components/RomanPage';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Roadmap',
  description:
    'The Imperium development roadmap: where we are, what is next, and what is planned as we forge toward the 2026 launch of the Rome-themed OP prison server.',
  alternates: { canonical: '/roadmap' },
};

const PHASES = [
  {
    status: 'Now',
    title: 'Foundation & Design',
    desc: 'Core systems design, the ten-rank ladder, currency model, and the visual identity you see on this site.',
    state: 'active',
  },
  {
    status: 'Next',
    title: 'Closed Beta',
    desc: 'Invite-only testing of progression, the marketplace, and skill-based PvP. Join Discord for a chance at access.',
    state: 'next',
  },
  {
    status: 'Later',
    title: 'Open Beta & Polish',
    desc: 'Broader testing, balancing passes, cosmetics rollout, and the branching faction story.',
    state: 'later',
  },
  {
    status: '2026',
    title: 'Launch',
    desc: 'The full Rome-themed OP prison experience goes live — free to play, zero pay-to-win.',
    state: 'later',
  },
];

export default function RoadmapPage() {
  return (
    <RomanPage
      eyebrow="Roadmap"
      title="The road to"
      titleAccent="launch"
      lead="A transparent look at where Imperium stands today and what we are forging next. Dates evolve with player feedback."
    >
      <Reveal>
        <ol className="roadmap">
          {PHASES.map((phase) => (
            <li key={phase.title} className={`card phase phase-${phase.state}`}>
              <span className="phase-status">{phase.status}</span>
              <h3 className="phase-title">{phase.title}</h3>
              <p className="phase-desc">{phase.desc}</p>
            </li>
          ))}
        </ol>
      </Reveal>
      <style>{`
        .roadmap { list-style: none; display: flex; flex-direction: column; gap: 1.25rem; counter-reset: phase; }
        .phase { padding: 1.5rem 1.75rem; display: flex; flex-direction: column; gap: 0.4rem; border-left: 3px solid var(--border); }
        .phase-active { border-left-color: var(--imperium-gold); }
        .phase-next { border-left-color: var(--imperium-gold-light); }
        .phase-later { border-left-color: var(--border); opacity: 0.85; }
        .phase-status { font-family: var(--font-display); font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--imperium-gold); }
        .phase-title { font-size: 1.25rem; }
        .phase-desc { color: var(--text-muted); line-height: 1.7; font-size: 0.93rem; }
      `}</style>
    </RomanPage>
  );
}
