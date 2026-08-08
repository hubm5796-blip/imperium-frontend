import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['casino'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const GAMES: { game: string; cmd: string; how: string; edge: string }[] = [
  { game: 'Coinflip', cmd: '/coinflip <amount>', how: 'A pure 50/50. Bet Denarius, the coin flips, double or nothing.', edge: 'Tiny house edge (~2%): you win roughly 49% of the time, paid 2x.' },
  { game: 'Crash', cmd: '/crash <amount>', how: 'A multiplier rises from 1.00x. Cash out before it crashes to bank your bet times the multiplier.', edge: 'House edge ~3%. The longer you wait, the bigger the payout — and the bigger the crash risk.' },
  { game: 'Roulette', cmd: '/roulette <amount> <bet>', how: 'Bet on color (red/black), parity (odd/even), a range (dozens), or a single number. Wheel spins, pays out by odds.', edge: 'House edge ~5% on most bets; single-number bets pay 35x.' },
];

const CRASH_CASHOUTS: { mult: string; risk: string }[] = [
  { mult: '1.2x – 1.5x', risk: 'Very safe. Wins most of the time, small profit. Good for grinding.' },
  { mult: '2x', risk: 'Balanced. ~50/50 to survive past this point.' },
  { mult: '3x – 5x', risk: 'Risky. Big payout when it lands, but crashes here often.' },
  { mult: '10x+', risk: 'Lottery-tier. Almost never survives this long. Don\'t bank on it.' },
];

const ROULETTE_BETS: { bet: string; payout: string; odds: string }[] = [
  { bet: 'Red / Black', payout: '2x', odds: '~48%' },
  { bet: 'Odd / Even', payout: '2x', odds: '~48%' },
  { bet: 'Low (1–18) / High (19–36)', payout: '2x', odds: '~48%' },
  { bet: 'Dozen (1–12, 13–24, 25–36)', payout: '3x', odds: '~32%' },
  { bet: 'Single number', payout: '36x', odds: '~2.7%' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/casino', desc: 'Open the casino menu.' },
  { cmd: '/coinflip <amount>', desc: 'Wager Denarius on a 50/50 flip (alias /cf).' },
  { cmd: '/crash <amount>', desc: 'Wager on the rising multiplier; cash out before the crash.' },
  { cmd: '/roulette <amount> <bet>', desc: 'Place a roulette bet (color, parity, range, or number).' },
  { cmd: '/balance', desc: 'Check your Denarius before you bet (alias /bal).' },
];

export default function CasinoPage() {
  return (
    <WikiArticle article={article}>
      <p>
        The <strong>casino</strong> is where you wager Denarius against the house on games of chance.
        Win big, lose bigger. Three games are available — <strong>coinflip</strong>,{' '}
        <strong>crash</strong>, and <strong>roulette</strong> — each with its own odds and house edge.
        This page explains the rules, the math, and how to gamble without going broke.
      </p>

      <WikiNote icon="alert">
        <p>
          <strong>Gambling is volatile.</strong> The house always has an edge, so over thousands of
          bets you will trend toward losing. Treat the casino as entertainment, not an income source.
          Never bet money you cannot afford to lose.
        </p>
      </WikiNote>

      <section>
        <h2>The Three Games</h2>
        <WikiTable head={['Game', 'Command', 'How it works', 'House edge']}>
          {GAMES.map((g) => (
            <tr key={g.game}>
              <td><strong>{g.game}</strong></td>
              <td><code>{g.cmd}</code></td>
              <td>{g.how}</td>
              <td>{g.edge}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Coinflip</h2>
        <p>
          The simplest game. You wager Denarius, the coin flips, and if it lands your way you double
          your bet. Type <code>/coinflip &lt;amount&gt;</code> (alias <code>/cf</code>).
        </p>
        <ul>
          <li><strong>Odds:</strong> roughly 49% to win (the house keeps a ~2% edge).</li>
          <li><strong>Payout:</strong> 2x your bet on a win.</li>
          <li><strong>Best for:</strong> quick, low-thinking bets and resolving bets with friends.</li>
        </ul>
        <p>
          Coinflip is the closest to a fair coin you will find, but the edge still grinds you down
          over many flips. Walk away while you are ahead.
        </p>
      </section>

      <section>
        <h2>Crash</h2>
        <p>
          A multiplier starts at <strong>1.00x</strong> and rises continuously. At any moment it can{' '}
          <strong>crash</strong>. Cash out before the crash and you win your bet times the current
          multiplier. Wait too long and you lose the bet entirely.
        </p>
        <p>
          Type <code>/crash &lt;amount&gt;</code> to start a round. Watch the multiplier climb and
          hit <strong>Cash Out</strong> to lock in your winnings.
        </p>
        <h3>Cash-out strategy</h3>
        <WikiTable head={['Multiplier', 'Risk profile']}>
          {CRASH_CASHOUTS.map((c) => (
            <tr key={c.mult}>
              <td><strong>{c.mult}</strong></td>
              <td>{c.risk}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="sparkles">
          <p>
            <strong>The discipline trick:</strong> decide your cash-out multiplier <em>before</em>{' '}
            you place the bet and stick to it. Chasing higher multipliers is the fastest way to lose
            everything.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Roulette</h2>
        <p>
          A classic European-style roulette wheel. Place a bet on a color, parity, range, or single
          number, then the wheel spins and pays out according to the odds. Type{' '}
          <code>/roulette &lt;amount&gt; &lt;bet&gt;</code>.
        </p>
        <WikiTable head={['Bet type', 'Payout', 'Approx. odds']}>
          {ROULETTE_BETS.map((r) => (
            <tr key={r.bet}>
              <td><strong>{r.bet}</strong></td>
              <td><code>{r.payout}</code></td>
              <td>{r.odds}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Outside bets (red/black, odd/even) hit nearly half the time but only pay 2x. Single-number
          bets pay 36x but hit less than 3% of the time. Most long-term players stick to the outside
          bets to minimize variance.
        </p>
      </section>

      <section>
        <h2>The Math: Why the House Wins</h2>
        <p>
          Every casino game on Imperium has a built-in <strong>house edge</strong>. That means the
          average return-to-player (RTP) is below 100%, so over a large number of bets the casino
          always profits.
        </p>
        <ul>
          <li><strong>Coinflip:</strong> ~2% edge. RTP ~98%.</li>
          <li><strong>Crash:</strong> ~3% edge. RTP ~97%.</li>
          <li><strong>Roulette:</strong> ~5% edge on most bets. RTP ~95%.</li>
        </ul>
        <p>
          In the short run, anything can happen — you might double your money three times in a row.
          But the longer you play, the more your results converge on the house edge. The single most
          important skill in the casino is knowing when to stop.
        </p>
      </section>

      <section>
        <h2>Bankroll Management</h2>
        <p>Treat your Denarius like a real bankroll and you will last longer:</p>
        <ol>
          <li><strong>Set a budget per session.</strong> Only bring what you are willing to lose.</li>
          <li><strong>Use fixed bet sizes.</strong> Betting a flat % of your bankroll (e.g. 5%) survives variance better than all-in bets.</li>
          <li><strong>Set a win goal and a stop-loss.</strong> Quit when you are up 50% or down 30%, whichever comes first.</li>
          <li><strong>Do not chase losses.</strong> Doubling your bet to recover a loss (the Martingale) eventually hits the table limit and wipes you out.</li>
          <li><strong>Withdraw winnings.</strong> Use <code>/withdraw</code> to banknote your profits so they are not sitting in your betting balance.</li>
        </ol>
      </section>

      <section>
        <h2>Casino vs Everything Else</h2>
        <p>
          The casino is one of the few systems in Imperium with a <strong>negative expected
          value</strong>. Mining, voting, crates, daily rewards, and trading all have positive or
          neutral EV. The casino is for fun — if you want reliable income, mine with boosters
          instead.
        </p>
        <WikiTable head={['Goal', 'Better than the casino']}>
          <tr><td>Reliably grow Denarius</td><td><a href="/wiki/mining">Mine</a> with <a href="/wiki/boosters">boosters</a></td></tr>
          <tr><td>Free premium currency</td><td><a href="/wiki/voting">Vote</a> daily for Aureus</td></tr>
          <tr><td>Big jackpots</td><td>Open <a href="/wiki/crates">crates</a> — pity guarantees good drops</td></tr>
          <tr><td>Thrill and entertainment</td><td>The casino — but budget for it</td></tr>
        </WikiTable>
      </section>

      <section>
        <h2>Quick Command Reference</h2>
        <WikiTable head={['Command', 'What it does']}>
          {COMMANDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>
    </WikiArticle>
  );
}
