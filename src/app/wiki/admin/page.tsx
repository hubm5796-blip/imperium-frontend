import SiteLayout from '@/components/SiteLayout';

/**
 * Internal admin wiki for ImperiumMC staff.
 *
 * This page is intentionally NOT linked from the NavBar, Footer, or sitemap.
 * It is blocked from indexing via robots.ts (disallow /wiki/admin) and via the
 * `robots: { index: false, follow: false }` metadata in the co-located
 * layout.tsx. Staff share the URL directly.
 *
 * All command syntax below is verified against the actual plugin source:
 *   - commands/CrateCommand.kt, MineCommand.kt, RankCommand.kt,
 *     CurrencyCommand.kt, CompensateCommand.kt, BanCommand.kt, MuteCommand.kt,
 *     JailCommand.kt, BoosterCommand.kt, HologramCommand.kt, NpcAdminCommand.kt,
 *     PrestigeCommand.kt
 *   - admin/AntiCheatCommand.kt  (registered as /ac and /anticheat)
 *   - world/PublicMineCommand.kt (registered as /mine and /mines when the
 *     public mine system is active — admin subcommands live there)
 *   - bootstrap/CommandRegistrationBootstrap.kt (command name -> executor map)
 */

type Cmd = { cmd: string; desc: string };

type Section = {
  id: string;
  title: string;
  icon: string;
  blurb?: string;
  commands?: Cmd[];
  body?: React.ReactNode;
};

const CMD = (cmd: string, desc: string): Cmd => ({ cmd, desc });

/* ------------------------------------------------------------------ */
/*  Command reference sections                                         */
/* ------------------------------------------------------------------ */

const CRATE_CMDS: Cmd[] = [
  CMD('/crate create <id> [tier]', 'Create a new crate. <id> must be lowercase a-z/0-9/_. Optional tier: common, uncommon, rare, epic, legendary, mythic. Opens the editor GUI automatically when run in-game.'),
  CMD('/crate edit <id>', 'Open the reward editor GUI for an existing crate. Run with no id to open the admin crate picker.'),
  CMD('/crate place <id>', 'Place a crate beacon. Look at a solid block within 5 blocks; the crate spawns on top. Players right-click it with a key to open.'),
  CMD('/crate remove', 'Remove the crate you are looking at (must be targeting its beacon block within 5 blocks).'),
  CMD('/crate give <player> <type> [amount]', 'Give a player virtual keys for <type>. These open the crate without taking inventory space.'),
  CMD('/crate key <player> <type> [amount]', 'Give a player physical key items for <type>. The item is what opens the crate.'),
  CMD('/crate list', 'List every crate: id, tier, reward count, enabled/disabled status.'),
  CMD('/crate reload', 'Reload crates.yml (and lootbox config). Use after hand-editing the file.'),
  CMD('/crate delete <id>', 'Permanently delete a crate definition.'),
  CMD('/crate stats <id>', 'Per-crate statistics: server opens, logged opens, most common reward, rare wins.'),
  CMD('/crate menu', 'Open the unified CrateManagerGUI — the single in-game management surface.'),
  CMD('/crate help', 'Show the in-game help, including a quick-start guide for admins.'),
  CMD('/crate clone <source> <new_id>', 'Deep-copy a crate (tier, icon, animation, rewards, custom model data).'),
  CMD('/crate addrewards <crate_id>', 'Open a batch-add GUI: drop items in to add many rewards at once (default weight 10).'),
  CMD('/crate lootbox <player> <type> [amount]', 'Give physical lootbox items bound to a crate type. Right-click the item to open.'),
  CMD('/crate npc <type>', 'Spawn a Citizens NPC at your location that opens a crate on right-click (requires Citizens).'),
  CMD('/crate forceopen <crateId> <player>', 'Force-open a crate for a player as if they used a key.'),
  CMD('/crate resetwins <player> [crateId]', 'Reset a player\'s pity/win counters.'),
];

const MINE_CMDS: Cmd[] = [
  CMD('/mines admin regen <numeral|index>', 'Regenerate a public mine (full rebuild). Console-callable. Permission: imperiummc.mines.admin.'),
  CMD('/mines admin reset <numeral|index>', 'Trigger an immediate reset of a public mine to its filled state.'),
  CMD('/mines admin', 'Show the admin subcommand usage when run with no further args.'),
  CMD('/mines tp <numeral|index>', 'Teleport to a public mine (player-facing, useful for staff verification).'),
  CMD('/mines [menu]', 'Open the public mine menu GUI.'),
  CMD('/mine reset', 'Player: reset your own private mine. (MineCommand — different from the public /mines admin path.)'),
  CMD('/mine delete <player>', 'Admin: delete another player\'s private mine. Permission: imperiummc.admin or imperiummc.mine.delete.'),
  CMD('/mine clear [size]', 'Run a mine clear of the given size via the MineClearService.'),
];

const RANK_PRESTIGE_CMDS: Cmd[] = [
  CMD('/rank set <player> <rank>', 'Set a player\'s rank directly (1 to rank_system.max_rank, default 10). Permission: imperiummc.rank.admin.'),
  CMD('/rank add <player> <amount>', 'Add <amount> ranks to a player (clamped to max).'),
  CMD('/rank remove <player> <amount>', 'Remove <amount> ranks from a player (floored at 1).'),
  CMD('/rank reset <player>', 'Reset a player to Rank I.'),
  CMD('/rank stats [player]', 'View rank statistics for yourself or another player.'),
  CMD('/rank list', 'Show the rank system overview (range, prestige trigger, max prestiges).'),
  CMD('/prestige', 'Player: begin or confirm a prestige (requires confirmation within the time window).'),
  CMD('/prestige check', 'View your current prestige status and requirements.'),
  CMD('/prestige info', 'Show prestige system information.'),
  CMD('/prestige requirements', 'Show what you need to prestige.'),
  CMD('/prestige benefits', 'Show your active prestige benefits.'),
  CMD('/prestige leaderboard', 'View the prestige leaderboard.'),
  CMD('/prestige force <player> [levels]', 'Admin: force-prestige a player. Permission-gated.'),
  CMD('/prestige reset <player>', 'Admin: reset a player\'s prestige. Permission-gated.'),
  CMD('/prestige stats <player>', 'Admin: view a player\'s prestige stats.'),
  CMD('/prestige skip', 'Skip a prestige using Aureus (premium). Permission: imperiummc.prestige.skip.'),
];

const ECONOMY_CMDS: Cmd[] = [
  CMD('/currency give <player> <currency> <amount>', 'Give currency. Currency: denarius, auctoritas, civitas, aureus. Amounts accept k/m/b suffixes. Permission: imperiummc.currency.admin. NOTE: aureus is premium — prefer EconomyService.depositPremium for gameplay grants; this command is for staff adjustments only.'),
  CMD('/currency take <player> <currency> <amount>', 'Remove currency from a player (refused if insufficient balance).'),
  CMD('/currency set <player> <currency> <amount>', 'Set a player\'s balance to an exact value. Routes through EconomyService.set() so the change is visible to the reconciliation ledger.'),
  CMD('/currency reset <player> <currency>', 'Reset a currency to 0.'),
  CMD('/currency check [player] [currency]', 'Check a specific currency balance. Others\' balances need imperiummc.currency.balance.others.'),
  CMD('/currency balance [player]', 'View all four balances for a player.'),
  CMD('/currency top [currency] [page]', 'View a currency leaderboard (1-100).'),
  CMD('/compensate <player> [preview|confirm] [money|tokens] [force] [amount:<n>]', 'Auto-quote compensation for a player\'s latest ban based on tracked income. Run bare for a preview; add confirm to pay. Permission: imperiummc.admin or imperiummc.admin.ban.'),
];

const PLAYER_MGMT_CMDS: Cmd[] = [
  CMD('/ban <player> [reason]', 'Permanently ban a player (works on offline players). Permission: imperiummc.admin.ban.'),
  CMD('/tempban <player> <duration> [reason]', 'Temporarily ban. Duration: 1d, 12h, 30m, 60s.'),
  CMD('/unban <player> [reason]', 'Lift a ban.'),
  CMD('/mute <player> [duration] [reason]', 'Mute a player. Omit duration for permanent; malformed durations are rejected (never silently permanent). Permission: imperiummc.admin.mute.'),
  CMD('/unmute <player>', 'Lift a mute.'),
  CMD('/jail <player> [reason]', 'Confine a player to jail (permanent). Permission: imperiummc.admin (JailCommand).'),
  CMD('/tempjail <player> <duration> [reason]', 'Temporarily jail. Duration: 1d, 12h, 30m, 60s.'),
  CMD('/unjail <player> [reason]', 'Release a player from jail.'),
  CMD('/checkjail <player>', 'Check a player\'s jail status and remaining time.'),
  CMD('/setjail', 'Set the jail location at your position.'),
  CMD('/ac kick <player> [reason]', 'Kick an online player via the anticheat command. (There is no standalone /kick in the plugin — use /ac kick or the Essentials-style suite.)'),
];

const WORLD_MGMT_CMDS: Cmd[] = [
  CMD('/mv create <name> normal', 'Multiverse-Core: create a new normal world. Add -g <generator> for custom gens (e.g. the void generator).'),
  CMD('/mv create <name> normal -g VoidGenerator', 'Create a void world using a custom generator.'),
  CMD('/mv import <name> <env>', 'Import an existing world folder. <env>: normal, nether, end.'),
  CMD('/mv tp <world>', 'Teleport to a world.'),
  CMD('/mv list', 'List all loaded worlds.'),
  CMD('/mv delete <world>', 'Delete a world (removes from MV config; use with care).'),
  CMD('/mv unload <world>', 'Unload a world from memory without deleting it.'),
];

const WORLDEDIT_CMDS: Cmd[] = [
  CMD('//wand', 'Get the WorldEdit selection wand.'),
  CMD('//pos1  /  //pos2', 'Set selection positions manually (left/right-click substitutes).'),
  CMD('//set <block>', 'Fill the selection with a block, e.g. //set stone.'),
  CMD('//replace <from> <to>', 'Replace blocks, e.g. //replace dirt stone.'),
  CMD('//walls <block>', 'Build the walls of the selection.'),
  CMD('//copy', 'Copy the selection to your clipboard (relative to your position).'),
  CMD('//paste', 'Paste the clipboard at your position.'),
  CMD('//stack <count>', 'Stack the selection in the direction you face.'),
  CMD('//undo  /  //redo', 'Undo/redo the last block operation.'),
  CMD('//undo <count>', 'Undo multiple operations at once.'),
];

const NPC_CMDS: Cmd[] = [
  CMD('/npcadmin create <name> [skin]', 'Spawn an NPC where you stand. Optional skin is a player name. Permission: imperiummc.npc.admin.'),
  CMD('/npcadmin remove <name>', 'Delete an NPC.'),
  CMD('/npcadmin move <name>', 'Teleport an NPC to your location.'),
  CMD('/npcadmin list', 'List all placed NPCs with coordinates and flags.'),
  CMD('/npcadmin setdialog <name> <line1;line2;...>', 'Set right-click dialogue. Semicolons split lines; empty value clears it.'),
  CMD('/npcadmin setstory <name> <chapterId>', 'Link an NPC to a story chapter. Use clear/none to remove.'),
  CMD('/npcadmin setskin <name> <playerName>', 'Change the NPC\'s skin. Use clear/none to reset.'),
  CMD('/npcadmin setsilent <name> <true|false>', 'Toggle whether the NPC shows its dialog.'),
  CMD('/npcadmin reload', 'Reload npc_placements.yml.'),
];

const HOLOGRAM_CMDS: Cmd[] = [
  CMD('/hologram create <id> <text>', 'Create a single-line hologram 2 blocks above you. Permission: imperiummc.admin.'),
  CMD('/hologram multiline <id> <line1> | <line2> | ...', 'Create a multi-line hologram. Split lines with " | ".'),
  CMD('/hologram addline <id> <text>', 'Append a line to the bottom of a hologram.'),
  CMD('/hologram removeline <id> <line number>', 'Remove a line (1 = top). Removing the last line deletes the hologram.'),
  CMD('/hologram setline <id> <line number> <text>', 'Replace a specific line\'s text.'),
  CMD('/hologram movehere <id>', 'Move a hologram to 2 blocks above you.'),
  CMD('/hologram tp <id>', 'Teleport to a hologram.'),
  CMD('/hologram delete <id>', 'Permanently delete a hologram.'),
  CMD('/hologram list', 'List all holograms with their first line and line count.'),
  CMD('/hologram near [radius]', 'List holograms within 30 (or given) blocks of you.'),
  CMD('/hologram save', 'Force-save all holograms to disk.'),
  CMD('/hologram parkour <course>', 'Auto-create holograms above all checkpoints of a parkour course.'),
];

const ANTICHEAT_CMDS: Cmd[] = [
  CMD('/ac reload', 'Reload anticheat.yml (and the async packet engine config). No restart needed.'),
  CMD('/ac check <player>', 'Quick overview: total VL, gamemode, ping, location, per-check violations, frozen/mining state.'),
  CMD('/ac status <player> [page]', 'Detailed per-check violation breakdown (paginated).'),
  CMD('/ac violations', 'List every online player who currently has violations, sorted by total.'),
  CMD('/ac history <player> [page]', 'Persistent violation log from the database (last 50 entries, paginated).'),
  CMD('/ac punishments <player>', 'Full ban/mute/warn history.'),
  CMD('/ac freeze <player>', 'Freeze a player for 10 minutes.'),
  CMD('/ac unfreeze <player>', 'Unfreeze and restore mining.'),
  CMD('/ac clear <player> [type]', 'Clear violations (optionally of one DetectionType).'),
  CMD('/ac warn <player> [reason]', 'Issue a formal warning.'),
  CMD('/ac kick <player> [reason]', 'Kick with a reason.'),
  CMD('/ac ban <player> [duration] [reason]', 'Ban via BanService. Duration: 1d, 12h, 30m, or omit for permanent.'),
  CMD('/ac mute <player> [duration] [reason]', 'Mute a player.'),
  CMD('/ac rollback <player> <minutes> [--confirm]', 'Roll back suspicious Denarius deposits in a time window. Without --confirm it only reports.'),
  CMD('/ac exempt <player>', 'Exempt a player from all checks (grants imperiummc.anticheat.bypass via LuckPerms, clears VLs).'),
  CMD('/ac unexempt <player>', 'Remove the anticheat exemption.'),
  CMD('/ac unban <player>', 'Unban a player (database + Essentials).'),
  CMD('/ac alerts', 'Toggle live flag notifications in your chat.'),
  CMD('/ac gui', 'Open the violations admin GUI.'),
  CMD('/ac info', 'System status: enabled, players monitored, flagged count.'),
  CMD('/ac stats', '24h flags, 7d bans, appeal counts and overturn rate.'),
  CMD('/ac metrics', 'Live daily AC metrics by check (overturn rate is the key tuning signal).'),
  CMD('/ac cps <player>', 'Current clicks-per-second.'),
  CMD('/ac profile <player>', 'Protocol version, bedrock flag, packet balance, ping-spoof state.'),
  CMD('/ac tps', 'Server TPS and MSPT.'),
];

const BOOSTER_CMDS: Cmd[] = [
  CMD('/booster give <player|global> <type> <multiplier> <duration_seconds>', 'Admin: activate a typed booster. Types: e.g. SELL_MULTIPLIER. Use "global" or "*" for a server-wide booster. Permission: imperiummc.booster.activate.'),
  CMD('/booster list', 'List currently active boosters in chat.'),
  CMD('/booster status', 'Show your booster-only multipliers per currency.'),
  CMD('/booster activate <global|personal> <multiplier> <currencies> <minutes>', 'Activate a booster you own. Currencies are comma-separated: DENARIUS,AUCTORITAS,CIVITAS,AUREUS.'),
  CMD('/booster server', 'Buy a Server Booster (everyone gets a boost; buyer gets a top-up).'),
  CMD('/booster help', 'Show booster command help.'),
];

const DIAGNOSTIC_CMDS: Cmd[] = [
  CMD('/performance  (alias /lag, /perf, /tps)', 'Live server-health telemetry: TPS, MSPT, memory, entities, chunks, players, DB connections. Permission: imperiummc.performance or imperiummc.admin.'),
  CMD('/performance history', 'Show the last 10 TPS readings.'),
  CMD('/ac tps', 'Quick TPS/MSPT readout from the anticheat command.'),
  CMD('/ac monitor', 'Toggle the live on-screen performance monitor (player).'),
  CMD('/ac chunkdata', 'Show entity and tile-entity counts in the chunk you stand in.'),
  CMD('/jfr start|stop|dump [s]|status', 'Java Flight Recorder control. Dumps land in <data folder>/recordings/jfr_<ts>.jfr. Permission-gated.'),
  CMD('/loadtest', 'Fire real BlockBreakEvents to exercise the mine/economy hot path. Admin-only.'),
];

/* ------------------------------------------------------------------ */
/*  Reusable presentational bits                                       */
/* ------------------------------------------------------------------ */

function CommandTable({ rows }: { rows: Cmd[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-imperium-gold/30">
            <th className="py-2 pr-4 font-semibold text-imperium-gold-light">Command</th>
            <th className="py-2 pr-4 font-semibold text-imperium-gold-light">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-imperium-gold/10 align-top">
              <td className="py-2 pr-4 whitespace-nowrap">
                <code className="font-mono text-[13px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">
                  {row.cmd}
                </code>
              </td>
              <td className="py-2 pr-4 text-imperium-muted/90 leading-relaxed">{row.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Steps({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="flex flex-col gap-3">
      {items.map((step, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex-shrink-0 w-6 h-6 grid place-items-center rounded-full border border-imperium-gold/50 bg-imperium-gold/10 text-imperium-gold font-display font-bold text-xs">
            {i + 1}
          </span>
          <div className="text-imperium-muted/90 leading-relaxed pt-0.5">{step}</div>
        </li>
      ))}
    </ol>
  );
}

function Callout({ type = 'info', children }: { type?: 'info' | 'warn'; children: React.ReactNode }) {
  const palette =
    type === 'warn'
      ? 'border-imperium-blood/50 bg-imperium-blood/10 text-imperium-marble/90'
      : 'border-imperium-gold/40 bg-imperium-gold/10 text-imperium-marble/90';
  return (
    <div className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${palette}`}>
      {children}
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-[13px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">
      {children}
    </code>
  );
}

/* A collapsible category. Uses native <details>/<summary> so it works without
   client JS and stays keyboard- and screen-reader-accessible. */
function Category({
  id,
  title,
  icon,
  blurb,
  children,
  defaultOpen = false,
}: {
  id: string;
  title: string;
  icon: string;
  blurb?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      id={id}
      open={defaultOpen}
      className="group rounded-2xl border border-imperium-gold/25 bg-imperium-charcoal/40 backdrop-blur-sm overflow-hidden scroll-mt-24"
    >
      <summary className="flex items-center gap-4 cursor-pointer list-none px-5 sm:px-7 py-4 sm:py-5 select-none hover:bg-imperium-gold/5 transition-colors">
        <span className="text-2xl flex-shrink-0" aria-hidden>{icon}</span>
        <span className="flex-1">
          <span className="block font-display text-lg sm:text-xl font-bold text-imperium-marble">{title}</span>
          {blurb ? <span className="block text-sm text-imperium-muted/80 mt-0.5">{blurb}</span> : null}
        </span>
        <span className="flex-shrink-0 text-imperium-gold transition-transform duration-200 group-open:rotate-90" aria-hidden>
          ▶
        </span>
      </summary>
      <div className="px-5 sm:px-7 pb-6 pt-1 space-y-4 text-imperium-marble/90">{children}</div>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function WikiAdminPage() {
  return (
    <SiteLayout width="wide" notranslate>
      <article className="flex flex-col gap-8">
        {/* Header */}
        <header className="text-center pt-2 pb-4 border-b border-imperium-gold/20">
          <p className="inline-block text-xs uppercase tracking-[0.25em] text-imperium-gold font-display font-semibold mb-3 px-3 py-1 rounded-full border border-imperium-gold/40 bg-imperium-gold/10">
            Staff Only · Internal
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-imperium-marble mb-3">
            ImperiumMC Admin Wiki
          </h1>
          <p className="max-w-2xl mx-auto text-imperium-muted leading-relaxed">
            The complete operator reference: server setup, every admin command,
            step-by-step tutorials, and troubleshooting. This page is not linked
            from navigation and is blocked from search engines — share the URL
            with staff directly.
          </p>
        </header>

        {/* Quick jump */}
        <nav aria-label="Section index" className="flex flex-wrap gap-2 justify-center">
          {[
            ['#server-setup', '🖥️ Server Setup'],
            ['#integrations', '🔌 Plugins & Integrations'],
            ['#commands', '⌨️ Command Reference'],
            ['#tutorials', '🎓 Setup Tutorials'],
            ['#story-npcs', '📖 Story NPC Guide'],
            ['#tasks', '✅ Tasks for Staff'],
            ['#troubleshooting', '🛠️ Troubleshooting'],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-sm px-3 py-1.5 rounded-full border border-imperium-gold/30 bg-imperium-charcoal/40 text-imperium-muted hover:text-imperium-gold hover:border-imperium-gold/60 transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* -------------------------------------------------------------- */}
        {/*  SERVER SETUP                                                   */}
        {/* -------------------------------------------------------------- */}
        <section id="server-setup" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="font-display text-3xl font-bold text-imperium-gold border-l-4 border-imperium-gold pl-4">
            🖥️ Server Setup
          </h2>

          <Category id="panel-power" title="Start / Stop / Restart via the Panel" icon="⚡" defaultOpen>
            <p className="leading-relaxed">
              Production runs on a <strong className="text-imperium-marble">Pterodactyl</strong> instance
              hosted on <strong className="text-imperium-marble">BirdFlop</strong>{' '}
              (<Code>panel.birdflop.com</Code>, server <Code>afe42602</Code>). All power actions happen
              through the panel UI or its power API:
            </p>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Start:</strong> Panel → Power → <em>Start</em>. The server boots the fixed 12-phase <Code>initializePlugin()</Code> sequence; watch the console for <Code>[Startup] Phase N (...) completed in Xms</Code> lines. Phase 11 (command registration) and Phase 12 (placeholders + world save) must both finish before the server is fully live.</span>,
                <span><strong className="text-imperium-marble">Stop:</strong> Panel → Power → <em>Stop</em>. This triggers <Code>onDisable</Code>, which flushes every online player&apos;s state to the database and drains all virtual-thread executors (bounded 5s wait). Always stop gracefully — never <em>Kill</em> unless the server is hung, since a kill can leave pending writes un-flushed.</span>,
                <span><strong className="text-imperium-marble">Restart:</strong> Panel → Power → <em>Restart</em>. Use this after deploying a new jar so <Code>onDisable</Code> saves cleanly and the new jar loads. On the local <Code>imperium-full</Code> mirror, <Code>bash restart.sh</Code> sends <Code>stop</Code> over RCON and relaunches.</span>,
                <span><strong className="text-imperium-marble">Console:</strong> The panel&apos;s Console tab is a live RCON-style stdin — run any command as console here. Remember many commands are player-only (e.g. <Code>/crate place</Code>, <Code>/hologram create</Code>).</span>,
              ]}
            />
          </Category>

          <Category id="jvm-args" title="JVM Arguments (20GB Heap, Aikar's Flags)" icon="🧠">
            <p className="leading-relaxed">
              The server runs on <strong className="text-imperium-marble">Java 25</strong> targeting
              Paper 26.2. Allocate a <strong className="text-imperium-marble">20 GB heap</strong> and use{' '}
              <strong className="text-imperium-marble">Aikar&apos;s flags</strong> (the G1GC-tuned set
              optimized for Minecraft servers). Set them in the panel&apos;s Startup tab under
              <em> Server Jar Arguments</em> / the JVM variable field.
            </p>
            <Callout type="warn">
              <strong>Do not exceed the host&apos;s physical RAM.</strong> A 20 GB heap needs roughly 24 GB of
              total container memory once metaspace, thread stacks, direct buffers, and the OS are counted.
              Oversubscribing causes swap, which destroys TPS.
            </Callout>
            <p className="leading-relaxed">
              The current Aikar&apos;s flag set (copy-paste as one line in the panel):
            </p>
            <pre className="font-mono text-[12.5px] leading-relaxed text-imperium-gold bg-imperium-black/70 border border-imperium-gold/20 rounded-lg p-4 overflow-x-auto">
{`-Xms20G -Xmx20G -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200
-XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:G1NewSizePercent=30
-XX:G1MaxNewSizePercent=40 -XX:G1HeapRegionSize=8M -XX:G1ReservePercent=20
-XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 -XX:InitiatingHeapOccupancyPercent=15
-XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5
-XX:SurvivorRatio=32 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1
-Dusing.aikars.flags=https://mcflags.emc.gs -Daikars.new.flags=true`}
            </pre>
            <ul className="list-disc list-inside space-y-1.5 text-imperium-muted/90 leading-relaxed pl-2">
              <li><Code>-Xms</Code> = <Code>-Xmx</Code>: pre-allocates the full heap so the JVM never has to grow it under load (avoids GC stutter spikes).</li>
              <li><Code>MaxGCPauseMillis=200</Code>: targets 200 ms pause times — tune down if you see long GC pauses in <Code>/performance</Code>.</li>
              <li><Code>G1NewSizePercent</Code>/<Code>G1MaxNewSizePercent</Code>: enlarges the young generation so the high-frequency block-break allocations stay in young-gen collections.</li>
              <li><Code>MaxTenuringThreshold=1</Code>: promotes short-lived objects to old gen quickly, matching Minecraft&apos;s allocation pattern.</li>
              <li><Code>PerfDisableSharedMem</Code>: avoids a perf file that can cause I/O stalls.</li>
            </ul>
          </Category>

          <Category id="deploy-plugin" title="Deploying Plugin Updates" icon="📦">
            <p className="leading-relaxed">
              The only build target is <Code>./gradlew shadowJar</Code>, producing{' '}
              <Code>build/libs/ImperiumMC-1.0.0.jar</Code> (no classifier). The deploy flow:
            </p>
            <Steps
              items={[
                <span>Build locally: <Code>./gradlew shadowJar</Code>. Confirm <Code>build/libs/ImperiumMC-1.0.0.jar</Code> exists and is freshly timestamped.</span>,
                <span><strong className="text-imperium-marble">Smoke-test on the local mirror first</strong> if the change is risky: copy the jar to <Code>imperium-full/plugins/</Code> and run <Code>bash restart.sh</Code> there. The <Code>imperium-full/</Code> directory in the repo root is a local Paper server mirror for exactly this.</span>,
                <span>Upload to the server root via the Pterodactyl files API:<br /><Code>./scripts/pterodactyl_upload.sh build/libs/ImperiumMC-1.0.0.jar /ImperiumMC-1.0.0.jar</Code><br />The API writes to the path given. The convention is <strong className="text-imperium-marble">upload to the server root, then rename into <Code>plugins/</Code></strong> so the running server doesn&apos;t try to load a half-uploaded jar.</span>,
                <span>Rename the uploaded jar into <Code>plugins/ImperiumMC-1.0.0.jar</Code> using the panel&apos;s File Manager (or another API call).</span>,
                <span><strong className="text-imperium-marble">Restart</strong> the server via the panel&apos;s restart button so <Code>onDisable</Code> saves cleanly and the new jar loads. Verify the 12 startup phases complete with no <Code>SEVERE</Code> log lines.</span>,
              ]}
            />
            <Callout type="info">
              Never hot-swap the jar while the server is running. A full restart is required — many
              subsystems (services, listeners, schedulers) only wire up during <Code>onEnable</Code>.
            </Callout>
          </Category>
        </section>

        {/* -------------------------------------------------------------- */}
        {/*  COMMAND REFERENCE                                              */}
        {/* -------------------------------------------------------------- */}
        <section id="commands" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="font-display text-3xl font-bold text-imperium-gold border-l-4 border-imperium-gold pl-4">
            ⌨️ Admin Commands Reference
          </h2>
          <p className="text-imperium-muted leading-relaxed">
            Every admin command grouped by category. Syntax is verified against the plugin source.
            Click a section to expand it. Permission nodes are noted where they differ from the
            default <Code>imperiummc.admin</Code>.
          </p>

          <Category id="cmd-crates" title="Crate Management" icon="🎁" blurb="Permission: imperiummc.crate.admin">
            <CommandTable rows={CRATE_CMDS} />
            <Callout type="info">
              The crate permission is <Code>imperiummc.crate.admin</Code> (not the generic{' '}
              <Code>imperiummc.admin</Code>). Tab-completion only suggests admin subcommands to
              holders of this node.
            </Callout>
          </Category>

          <Category id="cmd-mines" title="Mine Management" icon="⛏️" blurb="Public mines vs. player private mines">
            <p className="leading-relaxed">
              There are two mine command trees, registered under overlapping names depending on what
              is loaded:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-imperium-muted/90 leading-relaxed pl-2">
              <li><strong className="text-imperium-marble">Public mines</strong> (<Code>/mines</Code>, alias <Code>/mine</Code>) — the <em>PublicMineCommand</em>. Admin subcommands <Code>/mines admin regen</Code> and <Code>/mines admin reset</Code> live here and are console-callable. Permission: <Code>imperiummc.mines.admin</Code>.</li>
              <li><strong className="text-imperium-marble">Private player mines</strong> (also <Code>/mine</Code>/<Code>/mines</Code>) — the <em>MineCommand</em> when the public mine system is not active. Self-service player mines with <Code>create</Code>, <Code>reset</Code>, <Code>visit</Code>, <Code>rent</Code>, etc.</li>
            </ul>
            <CommandTable rows={MINE_CMDS} />
          </Category>

          <Category id="cmd-rank" title="Rank & Prestige" icon="🎖️" blurb="Rank admin: imperiummc.rank.admin">
            <CommandTable rows={RANK_PRESTIGE_CMDS} />
            <Callout type="info">
              The rank ceiling is <Code>rank_system.max_rank</Code> in config (default 10). Prestige
              triggers at max rank; max prestiges is <Code>rank_system.max_prestige_active</Code>{' '}
              (default 10).
            </Callout>
          </Category>

          <Category id="cmd-economy" title="Economy" icon="💰" blurb="Currency admin: imperiummc.currency.admin">
            <CommandTable rows={ECONOMY_CMDS} />
            <Callout type="warn">
              <strong>Aureus (gc) is premium currency.</strong> It must never be granted by gameplay —
              only via <Code>EconomyService.depositPremium()</Code>. The <Code>/currency give ... aureus</Code>{' '}
              path is for staff adjustments only and is audit-logged. Four valid currencies:{' '}
              <Code>denarius</Code>, <Code>auctoritas</Code>, <Code>civitas</Code>, <Code>aureus</Code>.
            </Callout>
          </Category>

          <Category id="cmd-player" title="Player Management" icon="🛡️" blurb="Ban/mute/jail/kick">
            <CommandTable rows={PLAYER_MGMT_CMDS} />
            <Callout type="info">
              All ban/mute/jail actions write to the <Code>admin_actions</Code> audit table via{' '}
              <Code>AuditService.logAdminAction()</Code>. Durations use the suffix form:{' '}
              <Code>1d</Code>, <Code>12h</Code>, <Code>30m</Code>, <Code>60s</Code>.
            </Callout>
          </Category>

          <Category id="cmd-world" title="World Management (Multiverse-Core)" icon="🌍">
            <CommandTable rows={WORLD_MGMT_CMDS} />
            <Callout type="info">
              Multiverse-Core is a third-party plugin (not ImperiumMC) but is the standard tool for
              creating and teleporting between worlds. The plugin&apos;s own <Code>mv_worlds.yml</Code>{' '}
              and the void generator (<Code>PublicMineVoidGenerator</Code>) integrate with it.
            </Callout>
          </Category>

          <Category id="cmd-worldedit" title="WorldEdit Basics" icon="🧱">
            <CommandTable rows={WORLDEDIT_CMDS} />
            <Callout type="info">
              ImperiumMC ships with <strong>FastAsyncWorldEdit (FAWE)</strong> for async block
              mutation — mine resets and bulk-break enchants route through it. The commands above are
              the FAWE-compatible subset every builder needs.
            </Callout>
          </Category>

          <Category id="cmd-npc" title="NPC Management" icon="👤" blurb="Permission: imperiummc.npc.admin">
            <CommandTable rows={NPC_CMDS} />
            <Callout type="warn">
              NPC management requires the <strong>Citizens</strong> plugin. <Code>/npcadmin create</Code>{' '}
              reports a clear error if Citizens is not installed. Crate NPCs (<Code>/crate npc</Code>)
              have the same dependency.
            </Callout>
          </Category>

          <Category id="cmd-hologram" title="Holograms" icon="✨" blurb="Permission: imperiummc.admin">
            <CommandTable rows={HOLOGRAM_CMDS} />
            <Callout type="info">
              Text supports MiniMessage tags: <Code>&lt;red&gt;</Code>, <Code>&lt;gold&gt;</Code>,{' '}
              <Code>&lt;bold&gt;</Code>, gradients like <Code>&lt;gradient:gold:red&gt;</Code>. Alias:{' '}
              <Code>/holo</Code>.
            </Callout>
          </Category>

          <Category id="cmd-anticheat" title="Anticheat (/ac)" icon="🔍" blurb="Permission: imperiummc.admin">
            <CommandTable rows={ANTICHEAT_CMDS} />
            <Callout type="warn">
              The anticheat is ImperiumMC&apos;s own (<Code>admin/</Code> package), <strong>not</strong>{' '}
              GrimAC — the <Code>admin/grim/</Code> shims are inert compat stubs. Never install GrimAC.
              All detections funnel through <Code>AlertQueue.logViolation()</Code>; do not build a
              parallel punishment system.
            </Callout>
          </Category>

          <Category id="cmd-booster" title="Boosters" icon="🚀" blurb="Activate: imperiummc.booster.activate">
            <CommandTable rows={BOOSTER_CMDS} />
          </Category>

          <Category id="cmd-diagnostics" title="Diagnostics & Profiling" icon="📊">
            <CommandTable rows={DIAGNOSTIC_CMDS} />
          </Category>
        </section>

        {/* -------------------------------------------------------------- */}
        {/*  TUTORIALS                                                      */}
        {/* -------------------------------------------------------------- */}
        <section id="tutorials" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="font-display text-3xl font-bold text-imperium-gold border-l-4 border-imperium-gold pl-4">
            🎓 Setup Tutorials
          </h2>
          <p className="text-imperium-muted leading-relaxed">
            Step-by-step walkthroughs for the most common staff tasks. Run these in-game as a player
            unless noted.
          </p>

          <Category id="tut-crate" title="Create a New Crate From Scratch" icon="🎁" defaultOpen>
            <Steps
              items={[
                <span>Create the crate: <Code>/crate create vote legendary</Code>. The id is lowercased and sanitized to <Code>[a-z0-9_]</Code>; the tier is optional (defaults to <Code>common</Code>). The editor GUI opens automatically.</span>,
                <span>In the editor, click <strong className="text-imperium-marble">+ Add Reward</strong>, or use <Code>/crate addrewards vote</Code> to batch-add many items at once by dragging them into the chest.</span>,
                <span>Drag the reward items into the slots like a real chest. Each gets a default weight of 10 — adjust weights in the editor for rarity tuning.</span>,
                <span>Close the editor when done. The crate is saved to <Code>crates.yml</Code> automatically.</span>,
                <span>Place it in the world: look at a solid block within 5 blocks and run <Code>/crate place vote</Code>. A beacon spawns on top of the target block.</span>,
                <span>Give a key to test: <Code>/crate give &lt;yourname&gt; vote 1</Code> (virtual) or <Code>/crate key &lt;yourname&gt; vote 1</Code> (physical item).</span>,
                <span>Verify: right-click the beacon with the key, or run <Code>/crate preview vote</Code> to see the reward pool without spending a key. Check drop rates with <Code>/crate odds vote</Code>.</span>,
              ]}
            />
            <Callout type="info">
              To clone an existing crate as a starting point, use{' '}
              <Code>/crate clone vote vote_elite</Code> — it deep-copies tier, icon, animation,
              rewards, and custom model data.
            </Callout>
          </Category>

          <Category id="tut-mine" title="Set Up a New Mine" icon="⛏️">
            <p className="leading-relaxed">
              Public mines are defined in the mine configuration and surfaced through the{' '}
              <em>PublicMineManager</em>. To add or adjust one:
            </p>
            <Steps
              items={[
                <span>Define the mine in the mine config (numeral, ore composition, reset interval, region bounds). Mines I–X never generate structures; mines XI+ get procedural Roman-themed buildings.</span>,
                <span>Reload without a full restart where possible. Mine data is loaded at Phase 4 of startup; config changes generally require a restart, but live mine state can be reset on demand.</span>,
                <span>Force a reset to verify it fills correctly: <Code>/mines admin reset &lt;numeral|index&gt;</Code>. You can pass either the Roman numeral (e.g. <Code>IV</Code>) or the numeric index.</span>,
                <span>To rebuild a mine entirely (re-run the generator), use <Code>/mines admin regen &lt;numeral|index&gt;</Code>. This runs in the background via FAWE — watch the console for completion.</span>,
                <span>Teleport in to inspect: <Code>/mines tp &lt;numeral|index&gt;</Code>. Confirm ores, boundaries, and that players can mine and sell.</span>,
              ]}
            />
            <Callout type="warn">
              Mine resets go through FAWE async. If a reset appears to hang, check{' '}
              <Code>/performance</Code> for FAWE session backlog — never trigger overlapping regens
              on the same mine.
            </Callout>
          </Category>

          <Category id="tut-hologram" title="Create Holograms" icon="✨">
            <Steps
              items={[
                <span>Stand where you want the hologram — it spawns <strong className="text-imperium-marble">2 blocks above your head</strong>.</span>,
                <span>Single line: <Code>/holo create welcome &lt;gold&gt;&lt;bold&gt;Welcome to ImperiumMC!</Code> (use MiniMessage tags for color/style).</span>,
                <span>Multi-line: <Code>/holo multiline rules &lt;red&gt;Server Rules | &lt;white&gt;1. Be kind | &lt;white&gt;2. No hacking</Code>. Split lines with <Code>|</Code>.</span>,
                <span>Adjust existing lines: <Code>/holo addline rules &lt;yellow&gt;3. Have fun</Code> appends; <Code>/holo setline rules 1 &lt;dark_red&gt;&lt;bold&gt;SERVER RULES</Code> replaces line 1 (1 = top).</span>,
                <span>Reposition: stand at the new spot and run <Code>/holo movehere welcome</Code>. To find it later, <Code>/holo tp welcome</Code> teleports you to it.</span>,
                <span>Persist: holograms auto-save, but you can force a flush with <Code>/holo save</Code>. List all with <Code>/holo list</Code>, or find nearby ones with <Code>/holo near</Code>.</span>,
              ]}
            />
          </Category>

          <Category id="tut-npc" title="Place NPCs" icon="👤">
            <Callout type="warn">
              Requires the <strong>Citizens</strong> plugin. Confirm it is loaded before starting;
              otherwise <Code>/npcadmin create</Code> will report that Citizens is missing.
            </Callout>
            <Steps
              items={[
                <span>Stand exactly where the NPC should appear and run <Code>/npcadmin create senator_marcus Marcus</Code>. The first arg is the placement id; the optional second arg is a player name to use as the skin.</span>,
                <span>Add dialogue: <Code>/npcadmin setdialog senator_marcus Hail, citizen.; The Republic welcomes you.; Trade wisely.</Code> — semicolons split the lines.</span>,
                <span>(Optional) Link to a story chapter: <Code>/npcadmin setstory senator_marcus chapter_3_intro</Code>. The chapter id must exist in the story catalog or the command rejects it. Use <Code>clear</Code> to unlink.</span>,
                <span>Change appearance later: <Code>/npcadmin setskin senator_marcus Notch</Code>, or <Code>/npcadmin setsilent senator_marcus true</Code> to mute its dialog.</span>,
                <span>Reposition without recreating: stand at the new spot and run <Code>/npcadmin move senator_marcus</Code>. Verify with <Code>/npcadmin list</Code>.</span>,
                <span>Reload the placements file after hand-editing <Code>npc_placements.yml</Code>: <Code>/npcadmin reload</Code>.</span>,
              ]}
            />
          </Category>

          <Category id="tut-anticheat" title="Configure the Anticheat" icon="🔍">
            <p className="leading-relaxed">
              The anticheat config lives at <Code>plugins/ImperiumMC/anticheat.yml</Code>. Tuning is
              the key staff task — the <strong>appeal overturn rate</strong> is the primary signal that
              a check is too aggressive (target &lt; 5%).
            </p>
            <Steps
              items={[
                <span>Edit <Code>anticheat.yml</Code> to adjust per-check thresholds (warn/freeze/kick/autoban VL points), decay interval, and bypass lists.</span>,
                <span>Apply changes without a restart: <Code>/ac reload</Code>. This reloads both the main config and the async packet engine config.</span>,
                <span>Check the live tuning signal: <Code>/ac stats</Code> shows 24h flags, 7d bans, and the appeal overturn rate. <Code>/ac metrics</Code> shows per-check daily counts.</span>,
                <span>Investigate a specific player: <Code>/ac check &lt;player&gt;</Code> for a quick overview, <Code>/ac status &lt;player&gt;</Code> for the per-check breakdown, and <Code>/ac history &lt;player&gt;</Code> for the persistent log.</span>,
                <span>Temporarily silence a trusted player (e.g. a builder in creative): <Code>/ac exempt &lt;player&gt;</Code> grants <Code>imperiummc.anticheat.bypass</Code> via LuckPerms and clears their VLs. Reverse with <Code>/ac unexempt</Code>.</span>,
                <span>Tune your own alerts: <Code>/ac alerts</Code> toggles live flag notifications in your chat; <Code>/ac gui</Code> opens the violations admin GUI.</span>,
              ]}
            />
            <Callout type="info">
              OPs, holders of <Code>imperiummc.anticheat.bypass</Code>, and creative/spectator players
              are exempt automatically via <Code>BypassService</Code>. Bedrock clients are shielded by
              the <Code>admin/bedrock/</Code> shims.
            </Callout>
          </Category>

          <Category id="tut-worldedit" title="Basic WorldEdit for Builders" icon="🧱">
            <Steps
              items={[
                <span>Get the wand: <Code>//wand</Code>. Left-click a block to set position 1; right-click to set position 2. (You can also use <Code>//pos1</Code> and <Code>//pos2</Code>.)</span>,
                <span>Fill the selection: <Code>//set stone</Code>. Use a percentage mix like <Code>//set 30%iron_ore,70%stone</Code>.</span>,
                <span>Replace blocks: <Code>//replace dirt stone</Code> swaps every dirt in the selection for stone.</span>,
                <span>Build walls: <Code>//walls stone_bricks</Code> erects the four walls of your selection.</span>,
                <span>Copy a structure: stand at a memorable corner (your position becomes the paste origin) and run <Code>//copy</Code>.</span>,
                <span>Paste elsewhere: move to the new origin and run <Code>//paste</Code>. Use <Code>//paste -a</Code> to skip air blocks.</span>,
                <span>Repeat a shape: face the direction you want to stack and run <Code>//stack 5</Code> to copy the selection 5 times in a row.</span>,
                <span>Mistakes: <Code>//undo</Code> reverses the last operation; <Code>//undo 5</Code> reverses five. <Code>//redo</Code> re-applies.</span>,
              ]}
            />
            <Callout type="info">
              Large edits run async through FAWE — you won&apos;t freeze the main thread. If a paste seems
              stalled, check <Code>/performance</Code> rather than re-running it.
            </Callout>
          </Category>

          <Category id="tut-multiverse" title="Basic Multiverse for Staff" icon="🌍">
            <Steps
              items={[
                <span>List loaded worlds: <Code>/mv list</Code>. Confirm the world you want exists before importing.</span>,
                <span>Create a new normal world: <Code>/mv create buildworld normal</Code>. For a void world, add a generator: <Code>/mv create voidarena normal -g VoidGenerator</Code>.</span>,
                <span>Import an existing world folder (already on disk): <Code>/mv import oldspawn normal</Code>. The environment must match: <Code>normal</Code>, <Code>nether</Code>, or <Code>end</Code>.</span>,
                <span>Travel between worlds: <Code>/mv tp buildworld</Code>. This is the staff teleport; players use warps or the plugin&apos;s own teleport services.</span>,
                <span>Unload without deleting (free memory): <Code>/mv unload buildworld</Code>. To permanently remove from MV config: <Code>/mv delete buildworld</Code> — use with care, this does not delete the world files themselves.</span>,
              ]}
            />
            <Callout type="warn">
              The plugin&apos;s <Code>mv_worlds.yml</Code> and the void chunk listener integrate with
              Multiverse. If a void world generates stray chunks, verify the generator argument
              matched <Code>VoidGenerator</Code> exactly.
            </Callout>
          </Category>
        </section>

        {/* -------------------------------------------------------------- */}
        {/*  TROUBLESHOOTING                                                */}
        {/* -------------------------------------------------------------- */}
        <section id="troubleshooting" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="font-display text-3xl font-bold text-imperium-gold border-l-4 border-imperium-gold pl-4">
            🛠️ Troubleshooting
          </h2>

          <Category id="ts-common" title="Common Issues & Fixes" icon="⚠️" defaultOpen>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-imperium-marble mb-1">Players can&apos;t open crates / "Unknown crate type"</p>
                <p className="text-imperium-muted/90 leading-relaxed">The crate id was mistyped or the crate is disabled. Run <Code>/crate list</Code> to confirm the id and enabled status. If you hand-edited <Code>crates.yml</Code>, run <Code>/crate reload</Code>.</p>
              </div>
              <div>
                <p className="font-semibold text-imperium-marble mb-1">Economy action silently fails (no balance change)</p>
                <p className="text-imperium-muted/90 leading-relaxed">Most economy calls return a success flag that must be checked. If a player reports a missing credit, check the <Code>economy_transactions</Code> table for the reason string, and watch the console for the circuit breaker or optimistic-lock retry failures. The reconciliation job (<Code>EconomyReconciliationJob</Code>) reports drift — persistent "ledger HIGHER" means a write bypassed <Code>EconomyService</Code>.</p>
              </div>
              <div>
                <p className="font-semibold text-imperium-marble mb-1">Mine reset hangs or lags the server</p>
                <p className="text-imperium-muted/90 leading-relaxed">Resets run through FAWE async. Check <Code>/performance</Code> for a FAWE session backlog or high MSPT. Never stack overlapping <Code>/mines admin regen</Code> calls on the same mine — wait for the background job to finish (watch the console).</p>
              </div>
              <div>
                <p className="font-semibold text-imperium-marble mb-1">Anticheat false-positive spam in chat</p>
                <p className="text-imperium-muted/90 leading-relaxed">If one check is flagging constantly, the appeal overturn rate will climb. Run <Code>/ac stats</Code> — if overturn &gt; 5%, the check is too aggressive. Tune the threshold in <Code>anticheat.yml</Code> and <Code>/ac reload</Code>. For a single trusted player, <Code>/ac exempt &lt;player&gt;</Code> grants the bypass permission.</p>
              </div>
              <div>
                <p className="font-semibold text-imperium-marble mb-1">"NPC crates require the Citizens plugin"</p>
                <p className="text-imperium-muted/90 leading-relaxed">Citizens is not installed. Either install Citizens, or place the crate as a beacon via <Code>/crate place &lt;id&gt;</Code> instead of an NPC.</p>
              </div>
              <div>
                <p className="font-semibold text-imperium-marble mb-1">Command returns "An internal error occurred"</p>
                <p className="text-imperium-muted/90 leading-relaxed">The command threw an exception — Cloud&apos;s dispatch wrapper caught it and sent you this message. The full stack trace is in the console/log at <Code>WARNING</Code> level under <Code>[CloudCommandBootstrap] Command /&lt;name&gt; threw</Code>. Copy the stack trace into the issue tracker.</p>
              </div>
              <div>
                <p className="font-semibold text-imperium-marble mb-1">Two ImperiumMC instances against one SQLite file</p>
                <p className="text-imperium-muted/90 leading-relaxed"><strong className="text-imperium-blood-light">This causes silent data corruption.</strong> SQLite is dev-only / single-instance. Any multi-server, sharded, or proxy-fronted deployment <strong>must</strong> use PostgreSQL. Migrate the JDBC URL in <Code>config.yml</Code> and restart.</p>
              </div>
            </div>
          </Category>

          <Category id="ts-logs" title="How to Check Server Logs" icon="📜">
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Live console:</strong> The Pterodactyl Console tab streams stdout/stderr in real time. Startup phases log as <Code>[Startup] Phase N (...) completed in Xms</Code> — all 12 must complete.</span>,
                <span><strong className="text-imperium-marble">Latest log:</strong> Panel → File Manager → <Code>logs/latest.log</Code>. This is the rolling current-day log. Download it for grep/local analysis.</span>,
                <span><strong className="text-imperium-marble">Plugin log:</strong> ImperiumMC uses the plugin logger. <Code>INFO</Code> = lifecycle, <Code>WARNING</Code> = degraded/recoverable (e.g. a command threw, a DB retry failed), <Code>SEVERE</Code> = unrecoverable. Filter the downloaded log for <Code>[ImperiumMC]</Code> to isolate plugin output.</span>,
                <span><strong className="text-imperium-marble">Audit trail:</strong> Admin actions (bans, currency give/set/take, etc.) are in the <Code>admin_actions</Code> table, written by <Code>AuditService.logAdminAction()</Code>. Query it for <Code>admin</Code>, <Code>action</Code>, <Code>target</Code>, <Code>details</Code>, <Code>server_id</Code>, timestamp.</span>,
                <span><strong className="text-imperium-marble">Crash dumps:</strong> If the JVM crashed, look for <Code>hs_err_pid*.log</Code> in the server root and any <Code>.jfr</Code> recordings under <Code>plugins/ImperiumMC/recordings/</Code> (from <Code>/jfr</Code>).</span>,
              ]}
            />
          </Category>

          <Category id="ts-lag" title="How to Identify Lag Sources" icon="📉">
            <p className="leading-relaxed">
              Use the built-in telemetry before reaching for external profilers. The hierarchy of
              checks, fastest first:
            </p>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Quick TPS:</strong> <Code>/performance</Code> (alias <Code>/lag</Code>, <Code>/tps</Code>) shows TPS, MSPT, memory, entities, chunks, players, and DB connections. Healthy TPS is 19.5+; MSPT under 40 ms.</span>,
                <span><strong className="text-imperium-marble">History:</strong> <Code>/performance history</Code> shows the last 10 TPS readings — spot a trend or a sudden drop.</span>,
                <span><strong className="text-imperium-marble">Live monitor:</strong> <Code>/ac monitor</Code> toggles an on-screen performance HUD as a player. <Code>/ac chunkdata</Code> shows entity/tile-entity counts in the chunk you stand in (a chunk with hundreds of tile entities is a likely culprit).</span>,
                <span><strong className="text-imperium-marble">JFR profiling:</strong> For deeper diagnosis, capture a Java Flight Recorder recording: <Code>/jfr start</Code>, reproduce the lag, then <Code>/jfr stop</Code>. The dump lands in <Code>plugins/ImperiumMC/recordings/jfr_&lt;ts&gt;.jfr</Code> — open it in JDK Mission Control or a profiler.</span>,
                <span><strong className="text-imperium-marble">Load test:</strong> <Code>/loadtest</Code> fires real <Code>BlockBreakEvent</Code>s to exercise the mine → economy hot path. Use it to reproduce hot-path regressions in isolation.</span>,
              ]}
            />
            <Callout type="info">
              Common lag sources on this stack: (1) per-block <Code>EconomyService.deposit()</Code>{' '}
              calls instead of batching through <Code>EconomyBatcher</Code>; (2) sync DB reads on the
              main thread; (3) a chunk overloaded with tile entities or hoppers; (4) GC pauses from an
              undersized or oversubscribed heap. The first three are code bugs — file them; the fourth
              is a JVM/panel-config fix.
            </Callout>
          </Category>
        </section>

        <footer className="pt-6 mt-4 border-t border-imperium-gold/20 text-center text-sm text-imperium-muted/70">
          <p>
            ImperiumMC Staff Wiki · Internal use only · Verify command syntax against the plugin
            source before relying on it after an update.
          </p>
        </footer>
      </article>
    </SiteLayout>
  );
}
