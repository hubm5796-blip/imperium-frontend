import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['marriage'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const MARRIAGE_CMDS: { cmd: string; desc: string }[] = [
  { cmd: '/marry <player>', desc: 'Propose marriage to an online player. They must accept with /marry accept.' },
  { cmd: '/marry accept', desc: 'Accept a pending proposal. Marries you to the proposer and broadcasts to the server.' },
  { cmd: '/marry info', desc: 'Check who you are currently married to (or confirm you are single).' },
  { cmd: '/marry home', desc: 'Teleport to your spouse\'s current location. Both players must be online.' },
  { cmd: '/marry msg <message>', desc: 'Send a private message to your spouse (alias /marry message, /marry tell).' },
  { cmd: '/marry heal', desc: 'Restore 4 hearts, but only when standing near your spouse. 60-second cooldown.' },
  { cmd: '/marry divorce', desc: 'End your marriage. A 24-hour cooldown applies before you can remarry.' },
  { cmd: '/marry help', desc: 'Show the marriage command reference in chat.' },
];

export default function MarriagePage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Conubium</strong> — marriage in the eyes of Rome — is Imperium&apos;s social-bond
        system with a real gameplay payoff. Marry another citizen and, as long as you stay close
        to each other, you both mine with a permanent <strong>fortune bonus</strong>. The system
        is built around togetherness: nearly every perk requires you and your spouse to be near
        one another, so marriage rewards players who actually play together rather than just
        sharing a title.
      </p>

      <section>
        <h2>The Proposal &amp; Wedding</h2>
        <p>
          Marriage is a two-step, opt-in flow. There are no forced weddings and no instant
          marriages — both players have to agree.
        </p>
        <ol>
          <li>Find an online player you want to marry and run <code>/marry &lt;player&gt;</code>.</li>
          <li>If you are not already married (and neither are they), a proposal is sent.</li>
          <li>The target gets a gold prompt: <em>&quot;&lt;you&gt; has proposed marriage! Type /marry accept to accept.&quot;</em></li>
          <li>They run <code>/marry accept</code> and the wedding is sealed.</li>
          <li>The whole server is broadcast: <em>&quot;&lt;player1&gt; and &lt;player2&gt; are now married in the eyes of Rome!&quot;</em></li>
        </ol>
        <WikiNote icon="gift">
          <p>
            You cannot marry yourself, you cannot marry someone who is already married, and you
            cannot propose while married yourself. Use <code>/divorce</code> first if you want to
            remarry. Proposals also expire if either player logs out before acceptance.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The Fortune Bonus — Mine Better Together</h2>
        <p>
          The headline marriage perk is a <strong>mining fortune bonus</strong>. When you and your
          spouse are both online, in the same world, and within <strong>30 blocks</strong> of each
          other, both of you mine with a bonus to fortune. This is checked passively on every block
          break, so it applies automatically — no command, no toggle, no cooldown.
        </p>
        <p>
          The bonus is intentionally modest and stacks with your other multipliers (prestige,
          enchants, boosters, pets). It exists to make co-mining genuinely better than solo mining,
          giving couples a reason to set up side by side in the same mine.
        </p>
        <WikiNote icon="sparkles">
          <p>
            The proximity check is real and enforced. Wander off to sell at spawn, head to a
            different mine, or hop worlds and the bonus silently turns off. Stay together and it
            stays on. There is no partial bonus — you are either within range or you are not.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Spouse Perks — Home, Message, Heal</h2>
        <p>
          Beyond the fortune bonus, married players get three convenience commands that make
          playing together frictionless.
        </p>
        <WikiTable head={['Command', 'What it does']}>
          {MARRIAGE_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
        <h3>/marry home — teleport to your spouse</h3>
        <p>
          A free, instant teleport to wherever your spouse is standing. Both players must be
          online. This is the easiest way to regroup after a death, meet up at a new mine, or
          reconvene after selling — no /tpa request, no wait, no cost.
        </p>
        <h3>/marry msg — private spousal chat</h3>
        <p>
          Send a message only your spouse can see. It renders with a pink heart prefix and works
          regardless of where either of you are. Use it to coordinate without spamming public chat
          or discord. (For offline messages, use <code>/mail</code> — spouse messages do not
          forward.)
        </p>
        <h3>/marry heal — restore hearts together</h3>
        <p>
          Restore <strong>4 hearts</strong> of health instantly — but only when your spouse is
          within the 30-block proximity range, same as the fortune bonus. This keeps it a
          togetherness perk rather than a self-heal exploit. It is rate-limited to once per{' '}
          <strong>60 seconds</strong> per player, and plays a level-up chime on use.
        </p>
      </section>

      <section>
        <h2>Divorce</h2>
        <p>
          Marriages are not permanent. Run <code>/marry divorce</code> at any time to end your
          marriage. The other player is notified that you have divorced them, your fortune bonus
          and perk access end immediately, and a <strong>24-hour cooldown</strong> applies before
          you can remarry.
        </p>
        <p>
          Divorce is one-sided — you do not need your spouse&apos;s consent or even for them to be
          online. Your marriage record persists in the database (marked as divorced with a
          timestamp) for the server&apos;s history, but functionally you are single again.
        </p>
        <WikiNote icon="alert">
          <p>
            Think before you divorce. Because remarrying is on a 24-hour cooldown, a rash divorce
            can lock you out of the fortune bonus for a full day. The bonus only kicks in once you
            are married <em>and</em> near your new spouse.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Persistence &amp; Reliability</h2>
        <p>
          Marriage is fully database-backed. Your marriage survives logouts, server restarts, and
          long absences — when you next log in, your spouse is still your spouse. The system caches
          your marriage in memory on join (so the per-block fortune check stays instant and
          lag-free) and writes through to the database on every marry and divorce.
        </p>
        <p>
          This caching matters: the fortune bonus is checked on <em>every single block break</em>
          for married players, so the lookup has to be fast. By caching, Imperium keeps the bonus
          effectively free on TPS even for the most active mining couples.
        </p>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Co-mine for the fortune bonus.</strong> Set up side by side in the same mine — 30 blocks is generous, so you do not need to be on top of each other.</li>
          <li><strong>Use /marry home as a free teleport.</strong> It is faster than /tpa and costs nothing, perfect for regrouping after a PvP death or a trip to spawn.</li>
          <li><strong>Save /marry heal for emergencies.</strong> With a 60-second cooldown, it is best saved for after a PvP skirmish or a fall, not spammed during mining.</li>
          <li><strong>Marry a miner with a complementary schedule.</strong> The bonus only works when you are both online and near each other, so pair up with someone who plays when you do.</li>
          <li><strong>Stack the fortune bonus with a booster.</strong> A money or token booster plus the spousal fortune bonus plus a pet multiplier can push your effective yield significantly higher.</li>
          <li><strong>Coordinate with /marry msg.</strong> It cuts through noisy public chat and keeps your strategy private — useful in the PVP Mine or during a legion raid.</li>
          <li><strong>Divorce is final and cooldown-gated.</strong> Do not use it impulsively; the 24-hour lockout can cost you a day of fortune bonus if you change your mind.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
