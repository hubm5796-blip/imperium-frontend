import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['bedrock'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const FORM_FEATURES: { feature: string; java: string; bedrock: string }[] = [
  { feature: 'Main menu (/menu)', java: 'Chest GUI', bedrock: 'Mixed (chat links + forms)' },
  { feature: 'Enchants (/enchant)', java: 'Chest GUI', bedrock: 'Form menu or commands' },
  { feature: 'Crates (/crate)', java: 'Chest GUI', bedrock: 'Form menu or commands' },
  { feature: 'Cosmetics (/cosmetics)', java: 'Chest GUI', bedrock: 'Form menu or commands' },
  { feature: 'Legion (/legion)', java: 'Chest GUI', bedrock: 'Form menu or commands' },
];

const CMD_ALTS: { gui: string; cmd: string }[] = [
  { gui: 'Sell all button', cmd: '/sellall' },
  { gui: 'Rank up button', cmd: '/rankup' },
  { gui: 'Open enchant menu', cmd: '/enchant' },
  { gui: 'Open crate menu', cmd: '/crate open <type>' },
  { gui: 'Teleport to a mine', cmd: '/mines' },
  { gui: 'Open backpack', cmd: '/backpack' },
];

export default function BedrockPage() {
  return (
    <WikiArticle article={article}>
      <p>
        You can play Imperium from <strong>Bedrock Edition</strong> — that means phones, tablets,
        consoles (Xbox, PlayStation, Switch), and Windows 10/11. Everything works. Here is how to
        join and what to expect.
      </p>

      <section>
        <h2>How to Join from Bedrock</h2>
        <ol>
          <li>Open <strong>Minecraft</strong> (Bedrock Edition).</li>
          <li>Tap/click <strong>Play</strong>.</li>
          <li>Go to the <strong>Servers</strong> tab.</li>
          <li>Scroll all the way down and click <strong>Add Server</strong>.</li>
          <li>
            Fill in:
            <ul>
              <li><strong>Server Name:</strong> <code>ImperiumMC</code></li>
              <li><strong>Server Address:</strong> <code>play.imperiummc.net</code></li>
              <li><strong>Port:</strong> <code>19132</code></li>
            </ul>
          </li>
          <li>Click <strong>Save</strong>, then tap the server to join.</li>
        </ol>
        <WikiNote icon="help">
          <p>
            The connection runs through <strong>Geyser</strong> and <strong>Floodgate</strong> —
            bridge software that translates Bedrock to Java. You do not need to install anything
            extra. It just works.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>First-Time Setup</h2>
        <h3>The resource pack</h3>
        <p>
          When you first join, you will be asked to accept a <strong>resource pack</strong>. This
          adds custom textures (Roman-themed blocks, items, and UI). <strong>Accept it</strong> for
          the full experience.
        </p>
        <ul>
          <li>On Bedrock, the pack downloads automatically.</li>
          <li>If you decline, you can still play — things just look a bit different.</li>
          <li>You can toggle the pack on/off later in Settings &gt; Global Resources.</li>
        </ul>
        <h3>Signing in</h3>
        <p>
          You may get a <strong>Floodgate</strong> popup the first time. This is normal — it links
          your Bedrock account so your progress saves. Just follow the on-screen prompts.
        </p>
      </section>

      <section>
        <h2>What Works Differently on Bedrock</h2>
        <p>Most features are identical between Java and Bedrock. A few differences:</p>
        <h3>GUIs (Menus)</h3>
        <p>
          Some in-game menus on Java show as <strong>clickable chat text</strong> or{' '}
          <strong>simplified form menus</strong> on Bedrock. They do the same thing, they just look
          a bit different.
        </p>
        <ul>
          <li><strong>Form-based menus</strong> (the Bedrock-style pop-up windows with buttons) are used where Java uses chest inventories.</li>
          <li>Click a button to navigate, just like on Java.</li>
          <li>If a menu ever feels confusing, most features also have a <strong>command</strong> that does the same thing.</li>
        </ul>
        <h3>Controls</h3>
        <ul>
          <li><strong>Mining:</strong> Tap and hold the screen (mobile) or hold the trigger (console).</li>
          <li><strong>Sneak:</strong> Double-tap the sneak button (mobile), or press the sneak button (console).</li>
          <li><strong>Sneak + right-click</strong> (used for mining abilities): Sneak, then tap/use an item.</li>
        </ul>
        <h3>Movement and combat</h3>
        <ul>
          <li>Bedrock movement and combat feel slightly different from Java — this is normal.</li>
          <li>Use <code>/pvpmode 1.8</code> for a combat style that feels better on touch/button controls (no cooldown, just tap to attack).</li>
        </ul>
      </section>

      <section>
        <h2>Which Features Are Form-Based</h2>
        <p>These Java chest-GUIs appear as <strong>form windows</strong> on Bedrock:</p>
        <WikiTable head={['Feature', 'Java', 'Bedrock']}>
          {FORM_FEATURES.map((f) => (
            <tr key={f.feature}>
              <td><strong>{f.feature}</strong></td>
              <td>{f.java}</td>
              <td>{f.bedrock}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          If a GUI ever glitches or feels slow on Bedrock, <strong>use the command version
          instead</strong>. Every GUI has a matching command.
        </p>
        <h3>Common command alternatives</h3>
        <WikiTable head={['Instead of clicking in a GUI', 'Just type']}>
          {CMD_ALTS.map((c) => (
            <tr key={c.gui}>
              <td>{c.gui}</td>
              <td><code>{c.cmd}</code></td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Performance Tips for Bedrock</h2>
        <p>
          Bedrock runs on phones and consoles, which are slower than gaming PCs. A few tips:
        </p>
        <ol>
          <li><strong>Lower your render distance.</strong> In Settings &gt; Video, turn Render Distance down to 6–10 chunks.</li>
          <li><strong>Turn off fancy clouds and particles</strong> if your device is slow.</li>
          <li><strong>Use <code>/texturequality low</code></strong> to reduce texture pack effects and improve FPS.</li>
          <li><strong>Stay near spawn</strong> if your device struggles — dense areas (like the PVP Mine) are heavier on performance.</li>
        </ol>
      </section>

      <section>
        <h2>Things to Know</h2>
        <ul>
          <li><strong>Your account saves automatically.</strong> Log in from the same device and you keep your progress.</li>
          <li><strong>Cross-play is real.</strong> You play on the same server as Java players. You can chat, trade, mine, and PVP with them.</li>
          <li><strong>Voting works the same.</strong> Use your exact in-game name when voting.</li>
          <li><strong>Bedrock players are exempt from VPN detection</strong> by default, so you will not be kicked for your connection type.</li>
        </ul>
      </section>

      <section>
        <h2>Getting Help on Bedrock</h2>
        <p>If a GUI does not work or feels broken:</p>
        <ol>
          <li>Try the <strong>command version</strong> instead.</li>
          <li>Type <code>/help</code> for a list of commands.</li>
          <li>Type <code>/next</code> if you are stuck.</li>
          <li>Ask in chat — players and staff can help.</li>
          <li>Join our Discord for support.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
