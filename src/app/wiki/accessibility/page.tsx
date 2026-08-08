import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['accessibility'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const TOGGLES: { setting: string; cmd: string; on: string }[] = [
  { setting: 'Colorblind Mode', cmd: '/accessibility colorblind <on|off>', on: 'Color-only indicators (rarity tiers, status flags) gain text labels and icons so they are readable without color distinction.' },
  { setting: 'Reduced Motion', cmd: '/accessibility reducedmotion <on|off>', on: 'Particle effects, screen shake, and frequent animations are suppressed for you. The world stays calmer and more readable.' },
  { setting: 'Large Chat Text', cmd: '/accessibility largechat <on|off>', on: 'Chat text spacing is increased for easier reading.' },
];

const COLOR_CMDS: { cmd: string; desc: string }[] = [
  { cmd: '/namecolor', desc: 'Open the name color menu — lists every solid color, donor gradient, and the reset option.' },
  { cmd: '/namecolor <color>', desc: 'Set your chat name color. Solids: red, gold, aqua, light_purple, green, white. Donor gradients: donor_cycle, prestige_cycle.' },
  { cmd: '/namecolor none', desc: 'Reset your name to the default color.' },
  { cmd: '/chatcolor', desc: 'Open the chat color menu — lists every solid color, donor gradient, and the reset option.' },
  { cmd: '/chatcolor <color>', desc: 'Set your chat text color. Solids: red, gold, aqua, light_purple. Donor gradients: donor_cycle, prestige_cycle.' },
  { cmd: '/chatcolor none', desc: 'Reset your chat text to the default color.' },
];

const NAME_COLORS: { color: string; desc: string }[] = [
  { color: 'red', desc: 'Bold red — high contrast against dark backgrounds.' },
  { color: 'gold', desc: 'Imperial gold — the signature color of Rome.' },
  { color: 'aqua', desc: 'Bright cyan — easy to spot in busy chat.' },
  { color: 'light_purple', desc: 'Soft magenta — distinctive and readable.' },
  { color: 'green', desc: 'Friendly green — high visibility.' },
  { color: 'white', desc: 'Clean white — neutral and crisp.' },
];

export default function AccessibilityPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Imperium is built to be playable by everyone. The <strong>accessibility system</strong>{' '}
        gives every player three toggleable preferences — colorblind mode, reduced motion, and
        large chat text — that persist across logins and quietly adjust the game for you. On top
        of that, the <strong>color commands</strong> let you recolor your chat name and chat text
        so the conversation is easier to follow at a glance.
      </p>

      <section>
        <h2>The Three Accessibility Toggles</h2>
        <p>
          Each toggle is a per-player preference stored in the database. They default to OFF until
          you opt in, and they persist across every login — set them once and forget. Other
          Imperium systems consult these flags before sending particles, animations, or
          color-only indicators your way.
        </p>
        <WikiTable head={['Setting', 'Command', 'What ON does']}>
          {TOGGLES.map((t) => (
            <tr key={t.setting}>
              <td><strong>{t.setting}</strong></td>
              <td><code>{t.cmd}</code></td>
              <td>{t.on}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="help">
          <p>
            All three toggles accept friendly values: <code>on</code>, <code>true</code>,{' '}
            <code>yes</code>, <code>1</code>, or <code>enable</code> to turn ON; and{' '}
            <code>off</code>, <code>false</code>, <code>no</code>, <code>0</code>, or{' '}
            <code>disable</code> to turn OFF.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Colorblind Mode</h2>
        <p>
          By default, many Imperium indicators are color-coded — rarity tiers, status flags,
          enabled/disabled states. For players with red-green or blue-yellow color vision
          deficiencies, those signals can blend together. Colorblind mode adds{' '}
          <strong>text labels and icons</strong> alongside the color so the information is
          readable without relying on hue alone.
        </p>
        <p>
          The backend supports the four most common color vision deficiencies (deuteranopia,
          protanopia, tritanopia, and achromatopsia), so the toggle is a single on/off that the
          rendering systems respect. Turn it on if you have ever struggled to tell a Rare from an
          Epic, or a Mythic from a Legendary.
        </p>
      </section>

      <section>
        <h2>Reduced Motion</h2>
        <p>
          Imperium is full of motion — particle trails, kill effects, mine effects, screen shake
          on big events, and animated cosmetics. For players sensitive to motion, prone to
          motion sickness, or playing on a low-FPS machine, reduced motion suppresses particles
          and animations and reduces the frequency of motion-heavy effects for you specifically.
        </p>
        <p>
          Other players still see the full spectacle — reduced motion is a personal preference,
          not a server-wide change. Your active pet follower still follows you; it just trims the
          particle noise around it.
        </p>
      </section>

      <section>
        <h2>Large Chat Text</h2>
        <p>
          Large chat text increases the spacing of chat lines so each message has more room to
          breathe. It is ideal for players on high-resolution displays where the default chat
          feels cramped, or anyone who finds chat hard to scan. Toggle it on and chat becomes
          immediately more legible.
        </p>
      </section>

      <section>
        <h2>Checking Your Settings</h2>
        <p>
          Run <code>/accessibility</code> or <code>/accessibility status</code> to see a panel
          showing every toggle and its current ON/OFF state. Use the same command with a setting
          name and value to flip a toggle. There is also <code>/accessibility help</code> for the
          full reference.
        </p>
        <WikiTable head={['Command', 'What it does']}>
          <tr>
            <td><code>/accessibility</code></td>
            <td>Open the status panel — shows every toggle and whether it is ON or OFF.</td>
          </tr>
          <tr>
            <td><code>/accessibility status</code></td>
            <td>Alias for the status panel.</td>
          </tr>
          <tr>
            <td><code>/accessibility colorblind on</code></td>
            <td>Enable colorblind mode (color-only indicators get text labels + icons).</td>
          </tr>
          <tr>
            <td><code>/accessibility reducedmotion on</code></td>
            <td>Enable reduced motion (suppress particles, screen shake, frequent animations).</td>
          </tr>
          <tr>
            <td><code>/accessibility largechat on</code></td>
            <td>Enable large chat text (increased chat line spacing).</td>
          </tr>
          <tr>
            <td><code>/accessibility help</code></td>
            <td>Show the accessibility command reference.</td>
          </tr>
        </WikiTable>
      </section>

      <section>
        <h2>Chat &amp; Name Colors</h2>
        <p>
          Beyond the accessibility toggles, every player can recolor how their name and messages
          appear in chat. This is both a personalization feature and an accessibility one — a
          distinctive name color makes you instantly recognizable in a busy chat scroll.
        </p>
        <WikiTable head={['Command', 'What it does']}>
          {COLOR_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
        <p>The six solid name colors available to everyone with the permission:</p>
        <WikiTable head={['Color', 'Notes']}>
          {NAME_COLORS.map((c) => (
            <tr key={c.color}>
              <td><strong>{c.color}</strong></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="sparkles">
          <p>
            Donor ranks unlock <strong>gradient</strong> name and chat colors
            (<code>donor_cycle</code>, <code>prestige_cycle</code>) that shift hue across your
            name. Run <code>/namecolor</code> or <code>/chatcolor</code> with no arguments to see
            the full menu, including which gradients your rank unlocks.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Why These Settings Matter</h2>
        <p>
          Accessibility is not a separate game mode — it is the same game, adjusted so more
          people can play it comfortably. The colorblind, reduced-motion, and large-text toggles
          are quiet quality-of-life improvements that take a second to enable and make a real
          difference for the players who need them. The color commands let everyone personalize
          their chat presence regardless of ability.
        </p>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Try colorblind mode even if you don&apos;t think you need it.</strong> The text labels are genuinely useful in dense UIs like the gemma and pet menus.</li>
          <li><strong>Reduced motion helps low-FPS players too.</strong> Fewer particles means less rendering work, which can smooth out a struggling client.</li>
          <li><strong>Pick a high-contrast name color.</strong> Aqua, gold, and green are the most readable in a fast-moving chat. Avoid white if the chat background is bright.</li>
          <li><strong>Settings persist across logins.</strong> Set them once on day one and they apply forever — no need to re-toggle every session.</li>
          <li><strong>The settings are personal.</strong> Your reduced motion does not affect what other players see; your color choices apply only to your own chat rendering.</li>
          <li><strong>Check /accessibility after a long break.</strong> New toggles may be added over time, and the status panel is the fastest way to see what&apos;s available.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
