import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['elo'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const ELO_TIERS: { tier: string; range: string; title: string; win: string; lose: string }[] = [
  { tier: 'Bronze', range: '0 – 799', title: 'Plebeian Gladiator', win: '$25,000', lose: '$5,000' },
  { tier: 'Silver', range: '800 – 1,199', title: 'Legionary Champion', win: '$50,000', lose: '$10,000' },
  { tier: 'Gold', range: '1,200 – 1,599', title: "Centurion's Elite", win: '$100,000', lose: '$20,000' },
  { tier: 'Platinum', range: '1,600 – 1,999', title: 'Praetorian Guard', win: '$200,000', lose: '$30,000' },
  { tier: 'Diamond', range: '2,000 – 2,399', title: "Consul's Champion", win: '$300,000', lose: '$50,000' },
  { tier: 'Master', range: '2,400+', title: 'Imperial Invictus', win: '$500,000', lose: '$100,000' },
];

const ELO_CMDS: { cmd: string; desc: string }[] = [
  { cmd: '/elo', desc: 'View your Arena Ranking, tier, and titled rank. (aliases: /elo info, /elo stats)' },
  { cmd: '/elo queue', desc: 'Join the ranked arena queue to be matched with a nearby-rated opponent. (alias: /elo join)' },
  { cmd: '/elo leave', desc: 'Leave the ranked queue without fighting.' },
  { cmd: '/elo top', desc: 'View the Arena Ladder — the top 10 players by Arena Ranking. (alias: /elo leaderboard)' },
  { cmd: '/elo help', desc: 'Show the Arena Ranking command reference.' },
];

export default function EloPage() {
  return (
    <WikiArticle article={article}>
      <p>
        The <strong>Arena Ranking</strong> (ELO) system is Imperium&apos;s ranked 1v1 PvP ladder.
        Queue up, get matched against an opponent within 200 rating points of you, fight, and
        climb six tiers from Bronze to Master. Win and you gain Arena Ranking plus a tier-scaled
        Denarius payout; lose and you drop rating. Everyone starts at 1000, and the top of the
        ladder is reserved for the server&apos;s true gladiators.
      </p>

      <section>
        <h2>The Six Tiers</h2>
        <p>
          Arena Ranking is divided into six tiers, each with a Roman title that broadcasts when
          you promote. Every tier you climb increases the Denarius reward for a win — and the
          prestige. The ladder resets to 1000 at the start of each season, so everyone races from
          the same starting line.
        </p>
        <WikiTable head={['Tier', 'Rating range', 'Title', 'Win reward', 'Loss reward']}>
          {ELO_TIERS.map((t) => (
            <tr key={t.tier}>
              <td><strong>{t.tier}</strong></td>
              <td><code>{t.range}</code></td>
              <td>{t.title}</td>
              <td>{t.win}</td>
              <td>{t.lose}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="alert">
          <p>
            Loss rewards are capped at <strong>$500</strong> regardless of tier. This is by design:
            without the cap, two players could farm wins and losses back and forth to mint
            currency. Losing a ranked match pays a symbolic participation amount only — the real
            money is in winning.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Queueing &amp; Matchmaking</h2>
        <p>
          Joining a ranked duel is as simple as <code>/elo queue</code>. The system immediately
          searches the queue for the closest-rated opponent within <strong>±200 Arena
          Ranking</strong> of you. If a suitable opponent is already queued, you are matched
          instantly; if not, you stay in the queue (it times out after 60 seconds) and get matched
          as soon as someone eligible joins.
        </p>
        <ol>
          <li>Run <code>/elo queue</code> — you see your current rating and tier.</li>
          <li>The system searches for an opponent within ±200 rating.</li>
          <li>When matched, both players are teleported together and the duel begins.</li>
          <li>Whoever lands the killing blow wins; the result is reported automatically.</li>
          <li>Leave the queue any time with <code>/elo leave</code>.</li>
        </ol>
        <p>
          The match is decided wherever the fight happens — typically the PVP Mine or wherever the
          loser is teleported to the winner. There is no separate arena instance; ranked duels are
          integrated into the live world, so other players may see the broadcast and watch.
        </p>
      </section>

      <section>
        <h2>How Rating Changes</h2>
        <p>
          Imperium uses the standard ELO formula with a K-factor of 32. The key insight: beating
          a higher-rated opponent is worth more than beating a lower-rated one, and losing to a
          lower-rated opponent costs you more than losing to a higher-rated one.
        </p>
        <ul>
          <li><strong>Expected score</strong> is computed from the rating gap: a 400-point favorite is expected to win roughly 10 times as often as lose.</li>
          <li><strong>Win:</strong> you gain roughly 0–32 points, more if you were the underdog.</li>
          <li><strong>Loss:</strong> you lose roughly 0–32 points, more if you were the favorite.</li>
        </ul>
        <p>
          Because of this, a Diamond player beating a Bronze player gains almost nothing, while a
          Bronze player beating a Diamond player jumps dramatically. This keeps the ladder
          self-correcting: your rating converges on your true skill level over time.
        </p>
        <WikiNote icon="sparkles">
          <p>
            Your <strong>peak rating</strong> is tracked permanently in the database alongside
            your current rating, wins, and losses. Even after a seasonal reset to 1000, your
            career-best remains as a personal record.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Win &amp; Loss Rewards</h2>
        <p>
          Every ranked duel pays out Denarius based on the tier you are in <em>after</em> the
          result. Win a duel that promotes you from Gold to Platinum and you pocket the Platinum
          win reward ($200,000). The tier promotion itself is also broadcast to the whole server
          with your new title — &quot;Praetorian Guard&quot; or otherwise — and a challenge-complete
          fanfare.
        </p>
        <p>
          On a loss, you drop rating and receive only the capped participation amount. The
          winner hears a victory chime; the loser hears an item-break sound. There is no partial
          credit for close fights — ELO is binary on the outcome.
        </p>
      </section>

      <section>
        <h2>Seasons &amp; the Ladder</h2>
        <p>
          ELO is seasonal. At the start of each season (monthly), ratings reset to the 1000
          baseline, giving everyone a fresh climb. Your peak rating and historical wins/losses
          persist, but the live ladder resets — so the race to Diamond and Master restarts every
          month. The top 10 players at season end earn exclusive rewards.
        </p>
        <p>
          Track the live ladder any time with <code>/elo top</code>, which lists the top 10
          players by current Arena Ranking along with their tier. Because ratings live in memory
          while you are online, the leaderboard reflects the current online population — climb
          high enough and you will see your own name on it.
        </p>
      </section>

      <section>
        <h2>Commands</h2>
        <WikiTable head={['Command', 'What it does']}>
          {ELO_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Climb early in the season.</strong> Right after the monthly reset, everyone is near 1000, so the queue is full and matches are fast.</li>
          <li><strong>Win to earn, don&apos;t farm losses.</strong> Loss rewards are capped at $500 to prevent farming — only winning pays meaningfully.</li>
          <li><strong>Upset wins are huge.</strong> Beating a much higher-rated opponent can gain you near the full 32 points; seek tough matches when you are confident.</li>
          <li><strong>Queue with gear ready.</strong> The duel begins the moment you are matched — have your PvP kit, food, and potions equipped before you queue.</li>
          <li><strong>Watch the /elo top.</strong> Knowing who is rated above you tells you who to practice against and who to avoid until you climb.</li>
          <li><strong>Promotion broadcasts are bragging rights.</strong> Hitting Diamond or Master announces your title to the whole server — time your climb for when your rivals are offline.</li>
          <li><strong>Peak rating is forever.</strong> Even after a reset, your career-high stays on record, so push for a personal best each season.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
