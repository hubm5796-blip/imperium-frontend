import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['mentor'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const MENTOR_CMDS: { cmd: string; desc: string }[] = [
  { cmd: '/mentor adopt <player>', desc: 'Offer to mentor an eligible rookie. They must accept with /mentor accept. (aliases: /mentor mentor, /mentor invite)' },
  { cmd: '/mentor request', desc: 'As a rookie with no mentor, broadcast a "looking for a mentor" request to every eligible online veteran.' },
  { cmd: '/mentor accept', desc: 'Accept a pending mentor offer and start the mentorship. (aliases: /mentor join)' },
  { cmd: '/mentor abandon', desc: 'Leave your mentorship (as a mentee) or be reminded how to drop a specific mentee (as a mentor). (aliases: /mentor leave, /mentor quit)' },
  { cmd: '/mentor info', desc: 'Show your mentor (if any), graduation progress, and all your active mentees. (aliases: /mentor list, /mentor status)' },
];

const ELIGIBILITY: { rule: string; detail: string }[] = [
  { rule: 'Mentor playtime', detail: 'At least 24 hours of total playtime (config: mentor-min-playtime-hours).' },
  { rule: 'Mentee playtime', detail: 'No more than 5 hours of total playtime (config: mentee-max-playtime-hours). Past this, a rookie is no longer eligible.' },
  { rule: 'Mentee cap', detail: 'A mentor can have up to 3 active mentees at once (config: max-mentees).' },
  { rule: 'No self-mentor', detail: 'You cannot adopt yourself.' },
  { rule: 'One mentor only', detail: 'A rookie can only have one mentor at a time, and once graduated can never be mentored again.' },
];

export default function MentorPage() {
  return (
    <WikiArticle article={article}>
      <p>
        The <strong>Mentor</strong> system pairs veteran citizens with fresh rookies for mutual
        profit. A mentor takes on a new player, and while the rookie grinds, both of them earn a
        bonus on top of their mining income. When the rookie has earned enough to &quot;graduate,&quot;
        both mentor and mentee receive a lump-sum graduation reward and the whole server is
        notified. It is the single best way for a new player to accelerate their start — and a
        steady passive income stream for veterans who like helping.
      </p>

      <section>
        <h2>How a Mentorship Begins</h2>
        <p>
          A mentorship can start in one of two ways: a veteran directly offers to adopt a rookie,
          or a rookie broadcasts that they are looking for a mentor.
        </p>
        <h3>Veteran-initiated: /mentor adopt</h3>
        <ol>
          <li>A veteran with enough playtime runs <code>/mentor adopt &lt;player&gt;</code> on an eligible rookie.</li>
          <li>If all the eligibility gates pass, the rookie gets a message: <em>&quot;&lt;veteran&gt; offered to mentor you! /mentor accept — you&apos;ll both earn bonuses while you grind.&quot;</em></li>
          <li>The rookie runs <code>/mentor accept</code> and the mentorship is sealed.</li>
        </ol>
        <h3>Rookie-initiated: /mentor request</h3>
        <p>
          If you are a rookie with no mentor, run <code>/mentor request</code>. Imperium
          broadcasts a <em>&quot;&lt;you&gt; is looking for a mentor!&quot;</em> message to every
          online veteran who is currently eligible to adopt (enough playtime, room for another
          mentee). One of them then runs <code>/mentor adopt &lt;you&gt;</code>, you accept, and
          you are paired. If no eligible veteran is online, you get a nudge to try again later.
        </p>
        <WikiNote icon="gift">
          <p>
            The mentor offer expires after 60 seconds, so accept promptly. You can only hold one
            pending offer at a time, and once you accept you cannot be re-mentored — graduation is
            a one-way door.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Eligibility</h2>
        <p>
          Mentorship is gated by playtime to keep it focused on genuine new-player onboarding. A
          veteran with 24 hours of playtime can mentor; a rookie with under 5 hours can be
          mentored.
        </p>
        <WikiTable head={['Rule', 'Detail']}>
          {ELIGIBILITY.map((e) => (
            <tr key={e.rule}>
              <td><strong>{e.rule}</strong></td>
              <td>{e.detail}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>The Income Bonus — Both Sides Win</h2>
        <p>
          Once a mentorship is active, every time the mentee earns money from mining (or selling,
          autoselling, or selling from their backpack), <strong>both players get a bonus</strong>
          on top of the mentee&apos;s income. The bonus is paid in Denarius and credited
          automatically — there is nothing to claim.
        </p>
        <ul>
          <li><strong>Mentee bonus:</strong> +10% of the mining income (the mentee earns extra for being mentored).</li>
          <li><strong>Mentor bonus:</strong> +5% of the mentee&apos;s mining income (a passive fee paid to the mentor for guiding).</li>
        </ul>
        <p>
          The bonus only fires for <strong>mining-related income</strong> — block breaks, sales,
          autosells, backpack sales, and sell-wand sales. Casino wins, contract payouts, and other
          non-mining income do not count, so you cannot farm the bonus by gambling or trading.
        </p>
        <WikiNote icon="sparkles">
          <p>
            Because the mentor bonus is a percentage of the mentee&apos;s earnings, the fastest way
            for a mentor to profit is to help the mentee graduate quickly — give them pickaxe
            advice, point them at the best mines, and lend a hand with enchants.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Graduation</h2>
        <p>
          A mentorship ends when the mentee has earned <strong>$1,000,000 Denarius</strong> from
          mining income during the mentorship. At that point they graduate, both players receive a
          graduation reward (Denarius and Auctoritas, configurable per role), and the server is
          broadcast: <em>&quot;&lt;mentee&gt; graduated under &lt;mentor&gt;!&quot;</em>
        </p>
        <p>
          Track progress any time with <code>/mentor info</code>, which shows your current
          progress toward the $1M target as both a raw number and a percentage, plus a list of all
          your active mentees (if you are a mentor) with each one&apos;s progress.
        </p>
        <p>
          After graduation, the mentee is permanently marked as graduated and can never be
          mentored again — the system is for onboarding, not a recurring income loop. The mentor,
          however, is free to adopt a new rookie immediately (up to their 3-mentee cap).
        </p>
      </section>

      <section>
        <h2>Leaving a Mentorship</h2>
        <p>
          A mentorship can be ended early by either side. Run <code>/mentor abandon</code> as a
          mentee to walk away from your mentor, or as a mentor to be reminded of the syntax for
          dropping a specific mentee. Abandoning does <strong>not</strong> graduate the mentee —
          it simply ends the relationship with no graduation payout. Progress is wiped and neither
          side gets the reward.
        </p>
        <p>
          This is a safety valve for bad pairings. If your mentor went inactive or your mentee
          stopped playing, abandon and move on. There is no penalty for abandoning beyond losing
          the accumulated progress.
        </p>
      </section>

      <section>
        <h2>Commands</h2>
        <WikiTable head={['Command', 'What it does']}>
          {MENTOR_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Persistence</h2>
        <p>
          Mentorships are fully database-backed. Your active mentorship, your progress toward
          graduation, and your graduated status all survive logouts, server restarts, and long
          absences. Progress is flushed to the database every 60 seconds, so even an unexpected
          disconnect loses at most a minute of tracked earnings.
        </p>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Rookies: run /mentor request on day one.</strong> The +10% income bonus is the single biggest early-game acceleration available, and it costs nothing.</li>
          <li><strong>Veterans: keep a slot open.</strong> With a 3-mentee cap, cycling through rookies is a steady passive income stream — every graduate is a payout for you.</li>
          <li><strong>Graduate fast.</strong> The graduation reward is a lump sum on top of the per-income bonus, so pushing a mentee to $1M quickly maximizes total profit for both sides.</li>
          <li><strong>Only mining counts.</strong> Casino, contracts, and trades do not contribute to graduation progress — focus the mentee on mining and selling ore.</li>
          <li><strong>Stack with boosters.</strong> A money booster on the mentee increases their mining income, which increases both the mentee and mentor bonus, accelerating graduation.</li>
          <li><strong>Check /mentor info before adopting.</strong> It shows your active mentees and their progress, so you do not waste a slot on a rookie who is about to graduate.</li>
          <li><strong>Abandon dead pairings.</strong> If a mentee stops logging in, abandon them to free the slot for an active rookie — there is no penalty.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
