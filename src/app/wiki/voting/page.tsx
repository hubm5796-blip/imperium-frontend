import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['voting'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const FEATURED_SITES: string[] = [
  'MinecraftServers.org',
  'TopG',
  'Minecraft-MP',
  'PlanetMinecraft',
  'Minecraft Server List',
  'MinecraftPocket-Servers',
  'Minecraft-Server.net',
  'ServerPact',
];

const MILESTONES: { votes: string; reward: string }[] = [
  { votes: '10', reward: '5,000 Denarius + 1 Vote Crate Key' },
  { votes: '25', reward: '10,000 Denarius + 100 Tokens + 2 Keys' },
  { votes: '50', reward: '25,000 Denarius + 500 Tokens + 5 Keys' },
  { votes: '100', reward: '100,000 Denarius + 2,000 Tokens + 10 Keys + Voter cosmetic' },
  { votes: '150', reward: '150,000 Denarius + 3,000 Tokens + 15 Keys' },
  { votes: '200', reward: '250,000 Denarius + 5,000 Tokens + 20 Keys + Voter title' },
  { votes: '300', reward: '500,000 Denarius + 10,000 Tokens + 30 Keys + "Civic Duty" title' },
  { votes: '500', reward: '1,000,000 Denarius + 25,000 Tokens + 50 Keys + "Eternal Citizen" title' },
];

const VOTE_TOP: { place: string; prize: string }[] = [
  { place: '1st', prize: '2,500 Aureus' },
  { place: '2nd', prize: '1,500 Aureus' },
  { place: '3rd', prize: '1,000 Aureus' },
  { place: '4th', prize: '500 Aureus' },
  { place: '5th', prize: '250 Aureus' },
];

export default function VotingPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Voting is the best <strong>free</strong> way to get rewards. You click a link, vote for the
        server on a list, and we give you money, tokens, and a crate key. It takes 30 seconds and
        you can do it every day.
      </p>

      <section>
        <h2>How to Vote</h2>
        <ol>
          <li>Type <code>/vote</code> in-game. A list of vote sites appears.</li>
          <li>Click each site link. A website opens.</li>
          <li>Enter your <strong>Minecraft username</strong> on the site and click Vote.</li>
          <li>After a few seconds, your rewards arrive automatically in-game.</li>
        </ol>
        <p>
          You can vote on <strong>every site, every day</strong>. The more sites you vote on, the
          more rewards you get.
        </p>
        <WikiNote icon="gift">
          <p>
            Direct link: <strong>imperiummc.net/vote</strong>
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Vote Rewards (Every Single Vote)</h2>
        <p>Every time you vote on any site, you get all of this:</p>
        <WikiTable head={['Reward', 'Amount']}>
          <tr><td><strong>Denarius</strong></td><td>A nice chunk of money</td></tr>
          <tr><td><strong>Auctoritas</strong></td><td>Tokens for enchants</td></tr>
          <tr><td><strong>Vote Crate Key</strong></td><td>One key for the Vote Crate</td></tr>
        </WikiTable>
        <p>
          So if you vote on 8 sites in one day, you get <strong>8 Vote Crate Keys</strong> plus
          money and tokens — all for free.
        </p>
      </section>

      <section>
        <h2>Featured Vote Sites</h2>
        <p>The 8 biggest vote sites are shown by <code>/vote</code>:</p>
        <ol>
          {FEATURED_SITES.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p>
          Type <code>/vote all</code> to see even more sites (40+ total). Every one of them gives you
          the full reward.
        </p>
      </section>

      <section>
        <h2>Monthly Vote Milestones (Guaranteed)</h2>
        <p>
          Your votes add up over each calendar month. When you hit a milestone, you get a{' '}
          <strong>bonus reward</strong> — guaranteed, not random. Everyone who reaches the threshold
          gets it.
        </p>
        <WikiTable head={['Votes', 'Reward']}>
          {MILESTONES.map((m) => (
            <tr key={m.votes}>
              <td><strong>{m.votes}</strong></td>
              <td>{m.reward}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Milestones reset on the <strong>1st of each month</strong>, so you can earn them all again
          every month.
        </p>
      </section>

      <section>
        <h2>Monthly Vote Top (Aureus Prizes)</h2>
        <p>
          The <strong>top 5 voters</strong> each month win <strong>Aureus</strong> — the premium
          currency. This is competitive (only the top 5 get paid).
        </p>
        <WikiTable head={['Place', 'Aureus Prize']}>
          {VOTE_TOP.map((v) => (
            <tr key={v.place}>
              <td><strong>{v.place}</strong></td>
              <td><code>{v.prize}</code></td>
            </tr>
          ))}
        </WikiTable>
        <ul>
          <li>You need at least <strong>10 votes</strong> to qualify.</li>
          <li>Payouts happen on the <strong>1st of each month</strong>.</li>
          <li>If you are online, you get the Aureus immediately. If you are offline, it is waiting for you next time you log in.</li>
        </ul>
        <p>
          Aureus is normally only available from the store or rare crates, so vote top is one of the
          few <strong>free</strong> ways to get it. Voting every day on every site is how you reach
          the top.
        </p>
      </section>

      <section>
        <h2>Vote Party</h2>
        <p>
          When the <strong>whole server</strong> reaches a combined vote goal, a{' '}
          <strong>Vote Party</strong> triggers.
        </p>
        <ul>
          <li>Everyone online at the moment of the vote party gets <strong>free keys</strong>.</li>
          <li>A broadcast announces when the party happens.</li>
          <li>The more the community votes, the more parties trigger.</li>
        </ul>
        <p>
          Watch chat for vote-party countdowns and make sure you are online when one is close.
        </p>
      </section>

      <section>
        <h2>Tips for Maximizing Votes</h2>
        <ol>
          <li><strong>Vote every day.</strong> Set a daily reminder. The monthly milestones and vote top are won by consistency.</li>
          <li><strong>Vote on every site, not just one.</strong> More sites = more rewards.</li>
          <li><strong>Use <code>/vote all</code></strong> to see all 40+ sites. The extra sites add up fast.</li>
          <li><strong>Save your Vote Crate Keys</strong> for bulk opening — the pity system makes bulk opens more reliable.</li>
          <li><strong>Be online for vote parties.</strong> Free keys just for being there.</li>
          <li><strong>Check <code>/vote</code> stats</strong> to see how many votes you have this month.</li>
        </ol>
      </section>

      <section>
        <h2>Quick Command Reference</h2>
        <WikiTable head={['Command', 'What it does']}>
          <tr><td><code>/vote</code></td><td>See featured vote sites and vote.</td></tr>
          <tr><td><code>/vote all</code></td><td>See all 40+ vote sites.</td></tr>
        </WikiTable>
      </section>
    </WikiArticle>
  );
}
