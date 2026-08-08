import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['bounties'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const BOUNTY_CMDS: { cmd: string; desc: string }[] = [
  { cmd: '/bounty', desc: 'View the top 10 active bounties on the server (alias /bounty list, /bounty top).' },
  { cmd: '/bounty <player>', desc: 'Check the total bounty currently on a player\'s head.' },
  { cmd: '/bounty place <player> <amount>', desc: 'Place a Denarius bounty on an online player. Broadcasts to the whole server.' },
  { cmd: '/bounty help', desc: 'Show the bounty command reference.' },
];

const CONTRACT_TYPES: { type: string; desc: string }[] = [
  { type: 'MINE_BLOCKS', desc: 'Claimer must mine N blocks of a specific material (e.g. MINE_BLOCKS DIAMOND_ORE 100).' },
  { type: 'BREAK_BLOCKS', desc: 'Claimer must break N blocks of any type.' },
  { type: 'EARN_CURRENCY', desc: 'Claimer must earn N of a currency (Denarius, Auctoritas, or Civitas).' },
  { type: 'KILL_PLAYERS', desc: 'Claimer must kill N players in PvP.' },
];

const CONTRACT_CMDS: { cmd: string; desc: string }[] = [
  { cmd: '/contract', desc: 'Browse the 15 most recent available contracts (alias /contract list).' },
  { cmd: '/contract create <type> <target> <amount> <reward>', desc: 'Post a job. Reward in Denarius is escrowed immediately. Example: /contract create MINE_BLOCKS STONE 1000 50000' },
  { cmd: '/contract claim <id>', desc: 'Accept a contract by its ID. You cannot claim your own.' },
  { cmd: '/contract mine', desc: 'View your accepted contracts and their live progress.' },
  { cmd: '/contract help', desc: 'Show the contract command reference.' },
];

export default function BountiesPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Imperium has two systems for putting a price on a citizen&apos;s effort. <strong>Bounties</strong>{' '}
        let you place Denarius on another player&apos;s head — whoever kills them in PvP claims the
        pot. <strong>Contracts</strong> let you post jobs the whole server can take: mine these
        blocks, kill these players, earn this currency, for a Denarius reward. Both turn the
        economy into a PvP-and-labor marketplace.
      </p>

      <section>
        <h2>Bounties — Money on a Head</h2>
        <p>
          A bounty is money you put up to reward the player who kills a target in PvP. Place one
          on an enemy, a griefer, or a rival legion&apos;s top miner — every bounty stacks, so the
          most-hated players accumulate huge prices on their heads. The killer (in the PVP Mine or
          Colosseum) collects the full bounty when they land the killing blow.
        </p>
        <h3>How bounties work</h3>
        <ol>
          <li>Find a target — they must be <strong>online</strong> when you place the bounty.</li>
          <li>Run <code>/bounty place &lt;player&gt; &lt;amount&gt;</code>. The Denarius is taken from you and added to the pot.</li>
          <li>The whole server is broadcast: <em>&quot;A bounty of $X was placed on &lt;player&gt;!&quot;</em></li>
          <li>Anyone who kills that player in PvP claims the bounty.</li>
        </ol>
        <WikiTable head={['Command', 'What it does']}>
          {BOUNTY_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="swords">
          <p>
            Bounties are rate-limited (1 every couple of seconds) to prevent spam. You can&apos;t
            bounty yourself, and the target must be online — you can&apos;t pre-load a bounty on
            someone who hasn&apos;t logged in yet.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Reading the Bounty Board</h2>
        <p>
          Type <code>/bounty</code> to see the top 10 active bounties on the server, ranked by
          total value. Each entry shows the target&apos;s name, the combined bounty on their head,
          and how many individual bounties make up that total. To check a single player, run{' '}
          <code>/bounty &lt;player&gt;</code>.
        </p>
        <p>
          The bounty board is a social scoreboard. A high bounty is a trophy — and a target. The
          richest PVP Mine miners often rack up enormous bounties as rivals try to cash in on
          their high-value kills.
        </p>
      </section>

      <section>
        <h2>Contracts — Player-Posted Jobs</h2>
        <p>
          Contracts are a freelance marketplace. You post a job — &quot;mine 1,000 stone and I&apos;ll
          pay 50,000 Denarius&quot; — and any other player can claim it. The reward is{' '}
          <strong>escrowed the instant you post</strong> (removed from your balance and held by the
          system), so claimers know the money is real. When the claimer finishes the objective,
          the escrowed reward pays out automatically minus a small platform fee.
        </p>
        <h3>Contract types</h3>
        <WikiTable head={['Type', 'What the claimer must do']}>
          {CONTRACT_TYPES.map((c) => (
            <tr key={c.type}>
              <td><strong><code>{c.type}</code></strong></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Posting a Contract</h2>
        <p>
          As the poster, you set the type, the target (a material name, currency type, or
          &quot;any&quot;), the required amount, and the Denarius reward. The reward is withdrawn
          from your balance immediately and held in escrow — you cannot get it back unless the
          contract expires unclaimed.
        </p>
        <p>Example:</p>
        <ul>
          <li><code>/contract create MINE_BLOCKS DIAMOND_ORE 100 500000</code> — pays 500,000 Denarius to whoever mines 100 diamond ore.</li>
          <li><code>/contract create KILL_PLAYERS any 10 250000</code> — pays 250,000 Denarius for 10 PvP kills.</li>
          <li><code>/contract create BREAK_BLOCKS any 5000 1000000</code> — pays 1,000,000 Denarius for 5,000 blocks broken.</li>
        </ul>
        <WikiTable head={['Command', 'What it does']}>
          {CONTRACT_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Claiming &amp; Completing</h2>
        <ol>
          <li>Browse open jobs with <code>/contract</code>.</li>
          <li>Find one you can do and run <code>/contract claim &lt;id&gt;</code>.</li>
          <li>Do the work — mine, kill, earn. Progress is tracked automatically as you play.</li>
          <li>Check your live progress any time with <code>/contract mine</code>.</li>
          <li>When the objective is met, the reward pays out instantly (minus a 5% platform fee).</li>
        </ol>
        <WikiNote icon="gift">
          <p>
            You can hold up to <strong>5 active contracts</strong> at once, and a single poster
            can have up to <strong>5 unclaimed contracts</strong> live at a time. Contracts that
            go unclaimed for <strong>7 days expire</strong> and the escrowed reward is refunded to
            the poster.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Bounties are PvP-only.</strong> The target must die in PvP (PVP Mine, Colosseum) for the killer to collect — not to a mob or fall.</li>
          <li><strong>Stack bounties on rivals.</strong> The bounty board combines every individual bounty on a player, so a coordinated legion can drive a price sky-high.</li>
          <li><strong>Set realistic contract rewards.</strong> Too low and no one claims; too high and you overpay. Check <code>/contract</code> for the going rate on common jobs.</li>
          <li><strong>MINE_BLOCKS contracts pay for your AFK mining.</strong> Post one for a material you always need and let other players stockpile it for you.</li>
          <li><strong>Contracts are a Denarius sink.</strong> The 5% platform fee is destroyed, removing money from the economy — good for everyone&apos;s value.</li>
          <li><strong>Combine with the PVP Mine.</strong> A bounty on a high-value miner plus a kill in the PVP Mine pays twice: the bounty pot plus the kill reward.</li>
          <li><strong>Check /contract mine often.</strong> If you forget which jobs you claimed, the command shows progress and payout for every one.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
