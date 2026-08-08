import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['mail'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/mail', desc: 'Read your inbox (page 1). Shows every message you have not yet read.' },
  { cmd: '/mail read [page]', desc: 'Read a specific page of your inbox. Reading a page marks those messages as delivered.' },
  { cmd: '/mail send <player> <message>', desc: 'Send an offline mail to a player. They will see it next time they log in.' },
  { cmd: '/mail clear', desc: 'Mark your entire inbox as read in one click.' },
  { cmd: '/mail help', desc: 'Show the mail command reference.' },
];

const RULES: { rule: string; detail: string }[] = [
  { rule: 'Recipient must have joined', detail: 'You can only send mail to a player the server has seen before. The recipient must be online when you send it.' },
  { rule: 'No self-mail', detail: 'You cannot send mail to yourself.' },
  { rule: 'Plain text only', detail: 'All color codes and MiniMessage tags are stripped before storage — mail is always plain text, never formatted.' },
  { rule: '250-character limit', detail: 'Messages are capped at 250 characters. Longer messages are truncated.' },
  { rule: 'Paginated', detail: 'Your inbox is paginated. Reading a page marks just that page\'s messages as delivered, so they stop surfacing on join.' },
];

export default function MailPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Mail</strong> is Imperium&apos;s player-to-player offline messaging system. Send a
        message to a friend, a trading partner, or a legion mate and they will see it the moment
        they next log in — even if you are offline when they read it. Mail is the in-game
        replacement for Essentials <code>/mail</code>, built native into the Imperium plugin.
      </p>

      <section>
        <h2>Sending Mail</h2>
        <p>
          To send mail, the recipient must be <strong>online at the moment you send it</strong>{' '}
          (so the server can resolve their account) and must have joined the server at least once
          before. You cannot mail yourself.
        </p>
        <ol>
          <li>Type <code>/mail send &lt;player&gt; &lt;message&gt;</code>.</li>
          <li>The message is plain-text — any color codes or formatting tags are stripped automatically.</li>
          <li>If the player is online and valid, the mail is stored and a confirmation is sent to you.</li>
          <li>The recipient sees the mail surfaced as unread the next time they join (and any time until they read it).</li>
        </ol>
        <p>Examples:</p>
        <ul>
          <li><code>/mail send Brutus Meet me at the Forum in 10 minutes</code></li>
          <li><code>/mail send Apicius I have 64 diamond ore for sale — name your price</code></li>
          <li><code>/mail send Cassia Welcome to the legion! Check /legions for our perks</code></li>
        </ul>
      </section>

      <section>
        <h2>Reading Mail</h2>
        <p>
          Type <code>/mail</code> or <code>/mail read</code> to open your inbox at page 1. Each
          message shows the sender&apos;s name and the message body. Reading a page marks every
          message on that page as <strong>delivered</strong>, so it stops appearing as unread on
          join.
        </p>
        <p>
          If you have more mail than fits on one page, use <code>/mail read 2</code>,{' '}
          <code>/mail read 3</code>, and so on to page through. To clear your whole inbox at once,
          run <code>/mail clear</code> — every message is marked delivered immediately.
        </p>
        <WikiNote icon="gift">
          <p>
            Unread mail surfaces automatically when you log in, so you never miss a message from a
            friend who played while you were offline. Once you read it, it is delivered and will
            not nag you again — though it stays in your inbox until you clear it.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Rules &amp; Limits</h2>
        <WikiTable head={['Rule', 'Detail']}>
          {RULES.map((r) => (
            <tr key={r.rule}>
              <td><strong>{r.rule}</strong></td>
              <td>{r.detail}</td>
            </tr>
          ))}
        </WikiTable>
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
        <h2>When to Use Mail</h2>
        <ul>
          <li><strong>Coordinating trades</strong> — leave a price offer for a player in another timezone.</li>
          <li><strong>Legion communication</strong> — message a recruit or a fellow officer offline.</li>
          <li><strong>Friendly messages</strong> — say hi to a friend who plays different hours.</li>
          <li><strong>Bounty negotiations</strong> — let a target know a price is on their head (or that you lifted one).</li>
          <li><strong>Auction follow-up</strong> — tell a buyer where to meet for a hand-off.</li>
        </ul>
        <WikiNote icon="help">
          <p>
            Mail is for short, persistent messages. For live conversation, use global chat or
            Discord — mail is the slow letter, not the messenger.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Check mail on every login.</strong> Unread mail auto-surfaces — do not ignore the prompt.</li>
          <li><strong>Read in pages.</strong> Only the page you actually read is marked delivered, so you can revisit earlier pages if needed.</li>
          <li><strong>Use /mail clear to reset.</strong> If your inbox is cluttered with old messages, one command clears them.</li>
          <li><strong>Keep messages short.</strong> The 250-character cap means a sentence or two — get to the point.</li>
          <li><strong>No formatting passes through.</strong> Do not bother with color codes — they are stripped before storage.</li>
          <li><strong>Recipient must be online to send.</strong> If they are offline, ask them in chat to log in, then mail.</li>
          <li><strong>Pair with /pay for gifting.</strong> Mail someone a message, then <code>/pay</code> them Denarius — a complete offline transaction.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
