import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['referrals'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

export default function ReferralsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        The <strong>referral system</strong> rewards you for bringing new players to Imperium. Every
        player gets a permanent referral code; share it with friends, and when they redeem it, both of
        you get an instant payout. Then, when your referred friend reaches <strong>Rank V</strong>, you
        <em> both</em> get paid again — a much bigger reward for actually helping them climb the early
        ranks. It is the most generous free-reward loop in the server, and there is no cap on how many
        friends you can refer.
      </p>
      <p>
        Referral codes are stored permanently on the Imperium backend, so your code never changes (unless
        you customize it). The whole system runs through the <code>/ref</code> command family, which
        handles getting your code, redeeming a friend's code, and customizing your code if you are a
        supporter.
      </p>

      <section>
        <h2>The Two-Stage Reward Structure</h2>
        <p>
          Referrals pay out in two distinct moments. Understanding both is the key to maximizing the
          system:
        </p>
        <WikiTable head={['Stage', 'Trigger', 'Reward (each)']}>
          <tr>
            <td><strong>Stage 1 — Redeem</strong></td>
            <td>A new player runs <code>/ref &lt;your code&gt;</code></td>
            <td><code>+50,000 Denarius</code> and <code>+5,000 Auctoritas</code> to <em>both</em> of you, instantly</td>
          </tr>
          <tr>
            <td><strong>Stage 2 — Rank V</strong></td>
            <td>The referred player reaches Rank V (level 5)</td>
            <td><code>+50,000 Denarius</code> and <code>+5,000 Auctoritas</code> to <em>both</em> of you, again</td>
          </tr>
        </WikiTable>
        <p>
          So a single successful referral — a friend who redeems your code <em>and</em> plays to Rank V —
          is worth <strong>100,000 Denarius and 10,000 Auctoritas</strong> to you, and the same to them.
          Refer five active friends and you have cleared half a million Denarius from referrals alone.
        </p>
        <WikiNote icon="gift">
          <p>
            <strong>Both stages pay both players.</strong> The friend you refer gets the same rewards you
            do, which makes pitching the code easy: it is free money for them too.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Getting &amp; Sharing Your Code</h2>
        <p>
          Run <code>/ref</code> with no arguments. If you have never fetched your code before, the server
          generates one for you on the spot and caches it. You will see something like:
        </p>
        <p>
          <code>Your referral code: ABC123</code>
        </p>
        <p>
          Share that code with anyone you want to refer. When they run <code>/ref ABC123</code> on the
          server, the backend validates the code, marks the referral as pending, and pays out Stage 1 to
          both of you immediately. The server also tracks your total redemption count so you can see how
          many friends have used your code.
        </p>
        <p>
          Your code persists forever — it does not rotate, expire, or change unless you customize it (see
          below). Put it in your Discord bio, your stream overlay, or your legion's recruitment posts.
        </p>
      </section>

      <section>
        <h2>Redeeming a Friend's Code</h2>
        <p>
          If <em>you</em> are the new player (or if you have never redeemed a code before), running{' '}
          <code>/ref &lt;code&gt;</code> redeems it. On success you get:
        </p>
        <ul>
          <li><strong>+50,000 Denarius</strong> deposited immediately.</li>
          <li><strong>+5,000 Auctoritas</strong> deposited immediately.</li>
          <li>A challenge-complete sound and a confirmation message.</li>
          <li>A pending referral record linking you to the code owner.</li>
        </ul>
        <p>
          That pending record is what triggers Stage 2 later. When you reach Rank V for the first time,
          the rank-up event fires, the referral is marked completed, and <em>both</em> of you receive the
          second payout. The referred player must hit exactly Rank V — going straight past it does not
          retroactively pay.
        </p>
        <WikiNote icon="alert">
          <p>
            <strong>You can only redeem one code.</strong> Pick the friend (or streamer, or legionmate)
            you want to credit before you run <code>/ref</code>. There is no take-back.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Custom Codes for Patrician+</h2>
        <p>
          By default your code is a random alphanumeric string. If you hold the <strong>Patrician</strong>{' '}
          donor tier or higher, you can replace it with a custom 6-character code of your choice — your
          username, your legion's tag, or anything memorable.
        </p>
        <WikiTable head={['Setting', 'Detail']}>
          <tr><td><strong>Who can customize</strong></td><td>Patrician donor tier and above</td></tr>
          <tr><td><strong>Code format</strong></td><td>Exactly 6 characters, letters A–Z and digits 0–9</td></tr>
          <tr><td><strong>Change cooldown</strong></td><td>30 days between customizations</td></tr>
          <tr><td><strong>Command</strong></td><td><code>/ref custom &lt;6chars&gt;</code></td></tr>
        </WikiTable>
        <p>
          A custom code is a marketing tool: <code>CORLEO</code> is a lot easier for a streamer's viewers
          to remember than <code>XQ7K2P</code>. If the code you want is already taken or the format is
          invalid, the backend rejects it with a clear error message.
        </p>
      </section>

      <section>
        <h2>The /ref Command Family</h2>
        <WikiTable head={['Command', 'What It Does']}>
          <tr><td><code>/ref</code></td><td>Get your referral code (auto-generates one if you have none). Shows total redemptions.</td></tr>
          <tr><td><code>/ref &lt;code&gt;</code></td><td>Redeem someone else's referral code. Pays Stage 1 to both of you.</td></tr>
          <tr><td><code>/ref custom &lt;6chars&gt;</code></td><td>Patrician+: set a custom 6-character code. 30-day cooldown.</td></tr>
        </WikiTable>
        <p>
          All three operations hit the Imperium backend API, so they require a working connection. If the
          backend is unreachable, you will see a friendly <em>“Referral system unavailable”</em> message —
          try again in a moment.
        </p>
      </section>

      <section>
        <h2>The Stage 2 Mechanics in Detail</h2>
        <p>
          When a referred player ranks up, the rank-up event checks whether they have a pending referral.
          The check fires <strong>only at exactly Rank V</strong> (level 5) — not before, not after. If a
          pending referral exists:
        </p>
        <ol>
          <li>The referral record is updated to <strong>completed</strong>, with both players marked rewarded.</li>
          <li>
            The referred player (online) receives <strong>+50,000 Denarius</strong> and{' '}
            <strong>+5,000 Auctoritas</strong> with an in-game congratulations message.
          </li>
          <li>
            The referrer receives the same payout via the <strong>offline-safe deposit</strong> API — so
            they get paid even if they are not online. If they are online, they get a notification too.
          </li>
        </ol>
        <p>
          Because the referral is marked completed at this point, it can only pay out once — there is no
          farming the same friend twice. But there is also no limit on how many <em>different</em> friends
          you can refer, so the more you recruit, the more you earn.
        </p>
      </section>

      <section>
        <h2>Tips for Maximizing Referrals</h2>
        <ul>
          <li>
            <strong>Get your code early.</strong> Run <code>/ref</code> on day one so it is ready to share
            the moment you talk to a friend.
          </li>
          <li>
            <strong>Help your referrals hit Rank V.</strong> Stage 2 is the bigger payoff — coach your
            friends through the early ranks so they actually get there.
          </li>
          <li>
            <strong>Customize if you can.</strong> A Patrician custom code is far easier to remember and
            type, especially for stream audiences.
          </li>
          <li>
            <strong>Post your code where it matters.</strong> Discord, stream chats, legion recruitment,
            and gaming forums are all fair game.
          </li>
          <li>
            <strong>Pitch the mutual benefit.</strong> New players are more likely to redeem when they
            know they get 50K Denarius and 5K Auctoritas out of it too.
          </li>
          <li>
            <strong>Refer active players.</strong> Stage 2 only fires if they reach Rank V, so focus on
            friends who actually plan to play.
          </li>
          <li>
            <strong>No cap.</strong> Refer 5, 50, or 500 friends — every completed referral pays out.
          </li>
        </ul>
        <WikiNote icon="star">
          <p>
            Referrals are the single best Denarius-per-effort loop in Imperium. A short conversation with
            a friend can be worth 100K Denarius to each of you, with no grinding required. If you are not
            sharing your code, you are leaving free money on the table.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Quick Reference</h2>
        <WikiTable head={['Fact', 'Detail']}>
          <tr><td><strong>Stage 1 reward (redeem)</strong></td><td>50,000 Denarius + 5,000 Auctoritas to both players</td></tr>
          <tr><td><strong>Stage 2 reward (Rank V)</strong></td><td>50,000 Denarius + 5,000 Auctoritas to both players</td></tr>
          <tr><td><strong>Per successful referral</strong></td><td>100,000 Denarius + 10,000 Auctoritas to each player</td></tr>
          <tr><td><strong>Stage 2 trigger</strong></td><td>Referred player reaches exactly Rank V</td></tr>
          <tr><td><strong>Custom codes</strong></td><td>Patrician+, 6 chars A–Z/0–9, 30-day cooldown</td></tr>
          <tr><td><strong>Referral cap</strong></td><td>None — refer as many friends as you want</td></tr>
          <tr><td><strong>Main command</strong></td><td><code>/ref</code></td></tr>
        </WikiTable>
      </section>
    </WikiArticle>
  );
}
