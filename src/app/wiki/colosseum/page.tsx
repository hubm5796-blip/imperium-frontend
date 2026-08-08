import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['colosseum'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const MODES: { mode: string; desc: string }[] = [
  { mode: 'Duel', desc: 'One-on-one. Challenge a player with /colosseum duel; they /colosseum accept. Stakes are config-driven (small % of non-premium currency).' },
  { mode: 'Legion', desc: 'Team-vs-team legion fights, run by staff for organized events.' },
  { mode: 'Event', desc: 'Admin-assembled pit fight. Stakes are 100% of ALL non-premium currency on death — full transfer to the killer. Requires every participant to confirm.' },
  { mode: 'Bracket', desc: 'Single-elimination tournament. 8/16/32/64 slots, teams of 1-4. Sign up, get seeded, fight through rounds to crown a champion.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/colosseum', desc: 'View current match status (alias /colosseum info).' },
  { cmd: '/colosseum duel <player>', desc: 'Challenge a player to a 1v1 duel. They must accept.' },
  { cmd: '/colosseum accept', desc: 'Accept a pending duel challenge sent to you.' },
  { cmd: '/colosseum bet <A|B> <AUCTORITAS|CIVITAS> <amount>', desc: 'Place a pari-mutuel wager on Side A or Side B. Escrows the funds; pays out proportionally if your side wins.' },
  { cmd: '/colosseum bracket join', desc: 'Sign up for an open bracket tournament.' },
  { cmd: '/colosseum bracket info', desc: 'View the current bracket — size, signups, round, lock status.' },
  { cmd: '/colosseum spectate', desc: 'Teleport into the spectator zone to watch the active match (spectator mode).' },
  { cmd: '/colosseum leave', desc: 'Leave the arena. For participants, this counts as a loss; for spectators, just returns you to the lobby.' },
];

const BETTING_RULES: { rule: string; detail: string }[] = [
  { rule: 'Accepted currencies', detail: 'Only AUCTORITAS and CIVITAS — never Denarius (primary money) and never AUREUS (premium).' },
  { rule: 'House cut', detail: 'A small % of every betting pool is destroyed (a pure currency sink). The remainder is split among the winning side.' },
  { rule: 'Payout', detail: 'Pari-mutuel: your share of the winning pot is proportional to your share of the winning side\'s total wagered.' },
  { rule: 'No self-betting', detail: 'You cannot bet on a match you are fighting in.' },
  { rule: 'Escrow', detail: 'Your wager is escrowed (removed) the moment you place it. If the match ends mid-bet, you are refunded.' },
];

export default function ColosseumPage() {
  return (
    <WikiArticle article={article}>
      <p>
        The <strong>Colosseum</strong> is Imperium&apos;s arena — a four-mode PvP spectacle with
        real currency stakes, pari-mutuel betting, and single-elimination bracket tournaments.
        Challenge a rival to a duel, bet Auctoritas or Civitas on the outcome, or sign up for a
        server-wide tournament and fight for the title of champion. One match runs in the arena at
        a time, so every fight is a server-wide event.
      </p>

      <section>
        <h2>The Four Match Modes</h2>
        <p>
          Every Colosseum match uses the same arena, gladiator kit, and stakes engine — what
          changes is how the fight is assembled and how steep the stakes are.
        </p>
        <WikiTable head={['Mode', 'How it works']}>
          {MODES.map((m) => (
            <tr key={m.mode}>
              <td><strong>{m.mode}</strong></td>
              <td>{m.desc}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="shield">
          <p>
            <strong>AUREUS is never touched by the Colosseum.</strong> Stakes and betting only
            affect Denarius, Auctoritas, and Civitas — and betting is restricted to Auctoritas and
            Civitas only. The premium currency is structurally excluded so the arena can never
            drain real-money value.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Duels — The Quick Fight</h2>
        <p>
          The most common Colosseum match. Challenge any online player, fight in the arena, and
          the winner takes a configured % of the loser&apos;s non-premium currency. Both fighters
          are issued the <strong>gladiator kit</strong> for a fair, identical loadout.
        </p>
        <ol>
          <li><code>/colosseum duel &lt;player&gt;</code> — sends a challenge. (5-second cooldown.)</li>
          <li>The target gets a prompt and runs <code>/colosseum accept</code>.</li>
          <li>Both fighters are teleported to opposite spawn points and issued the gladiator kit.</li>
          <li>Fight to the death. The last fighter standing wins; stakes are applied automatically.</li>
          <li>Both fighters are teleported back to the lobby and restored to survival mode.</li>
        </ol>
        <p>
          Duels have a hard <strong>timeout</strong> (configurable, default 5 minutes). If a
          stalled or AFK match runs over, it is force-ended so the arena cannot soft-lock.
        </p>
      </section>

      <section>
        <h2>Pari-Mutuel Betting</h2>
        <p>
          While a match is live, anyone who is <strong>not</strong> a participant can bet on the
          outcome. The system is pari-mutuel: all bets go into a shared pool, the house takes a
          small cut (destroyed as a currency sink), and the remainder is split among the winning
          side&apos;s bettors in proportion to their stake.
        </p>
        <WikiTable head={['Rule', 'Detail']}>
          {BETTING_RULES.map((b) => (
            <tr key={b.rule}>
              <td><strong>{b.rule}</strong></td>
              <td>{b.detail}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Example: Side A has 1,000 Auctoritas wagered and Side B has 3,000. Side A wins. After the
          house cut, the entire pot (4,000 minus house) is split among Side A&apos;s bettors
          proportional to their stakes — so a small bet on the underdog can pay out huge.
        </p>
      </section>

      <section>
        <h2>Bracket Tournaments</h2>
        <p>
          A bracket is a single-elimination tournament run by staff. Sizes are{' '}
          <strong>8, 16, 32, or 64</strong> slots, with teams of <strong>1 to 4</strong> players.
          Sign up when one is open, get randomly seeded into the bracket, and fight through the
          rounds until one team is crowned champion.
        </p>
        <ol>
          <li>Staff runs <code>/colosseumadmin bracket start &lt;size&gt; &lt;teamsize&gt;</code> to open signup.</li>
          <li>Players run <code>/colosseum bracket join</code> to enter until the bracket fills (or staff locks it).</li>
          <li>The bracket seeds and Round 1 begins automatically. Each match is a real arena fight.</li>
          <li>Winners advance; losers are eliminated. Byes auto-advance when paired with an empty slot.</li>
          <li>The final surviving team is broadcast as the Colosseum Champion.</li>
        </ol>
        <WikiNote icon="star">
          <p>
            Brackets are <strong>ephemeral single-night events</strong> — they are not persisted.
            When the tournament ends or is cancelled, the bracket state is wiped. Be there on the
            night or miss it.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Admin Events</h2>
        <p>
          Staff can assemble a one-off pit fight between two teams with the highest possible
          stakes: <strong>100% of ALL non-premium currency transfers to the killer</strong> on
          death. Because the stakes are brutal, every participant must explicitly confirm before
          the match starts.
        </p>
        <ul>
          <li>Staff runs <code>/colosseumadmin event start &lt;p1&gt; &lt;p2&gt; ...</code> — the roster is split into two sides.</li>
          <li>Every named player gets a warning showing the exact currency at risk.</li>
          <li>Participants run <code>/colosseumadmin event confirm</code> to accept (60-second window).</li>
          <li>Once all confirm, the match starts in EVENT mode with full-transfer stakes.</li>
        </ul>
      </section>

      <section>
        <h2>Commands</h2>
        <WikiTable head={['Command', 'What it does']}>
          {COMMANDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Spectating</h2>
        <p>
          While a match is live, run <code>/colosseum spectate</code> to teleport into the
          configured spectator zone in spectator game mode. You can watch the fight safely and
          place bets while you watch. Run <code>/colosseum leave</code> to return to the lobby and
          restore your survival mode.
        </p>
      </section>

      <section>
        <h2>Related — The Boss Arena</h2>
        <p>
          The Colosseum is PvP. For PvE, try the <strong>Boss Arena</strong> — a wave-based
          survival challenge you join with <code>/bossarena join</code> and start with{' '}
          <code>/bossarena start</code>. Survive as many waves as you can; your best wave and
          total waves are tracked on the leaderboard (<code>/bossarena top</code>). It is the PvE
          counterpart to the Colosseum&apos;s PvP spectacle.
        </p>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>One match at a time.</strong> If the arena is busy, your duel challenge will be rejected — wait for the current fight to resolve.</li>
          <li><strong>The gladiator kit is identical.</strong> Both sides get the same loadout, so duels are pure skill (plus any pickaxe enchants/skills you carry in).</li>
          <li><strong>Bet the underdog.</strong> Pari-mutuel means a small bet on a less-favored side pays out disproportionately if they win.</li>
          <li><strong>Leaving a match counts as a loss.</strong> Disconnecting or running <code>/colosseum leave</code> mid-fight eliminates you and applies stakes.</li>
          <li><strong>Anti-farm cooldowns.</strong> The same two players cannot farm each other for stake transfers repeatedly — there is a 60-second kill-pair cooldown.</li>
          <li><strong>EVENT stakes are brutal.</strong> Never confirm an admin event you are not willing to lose 100% of your non-premium currency on.</li>
          <li><strong>Stack a PvP loadout.</strong> Virtus skill perks, a PvP pet (Imperial Lion, Cerberus Pup), and a Colosseum Surge event gemma all supercharge arena performance.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
