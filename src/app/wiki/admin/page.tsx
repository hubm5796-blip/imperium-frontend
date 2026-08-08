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
/*  Third-party integration command references                         */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  Story NPC roster (mirrors npc_interactions.yml — 48 NPCs)          */
/* ------------------------------------------------------------------ */

type StoryNpc = {
  name: string;
  role: string;
  faction: string;
  placement: string;
  skin: string;
};

const STORY_NPCS: StoryNpc[] = [
  // DOCKWORKERS & COMMON FOLK
  { name: 'Titus', role: 'Dockworker', faction: 'Common', placement: 'Spawn / Docks — the tutorial anchor. First NPC every new player meets.', skin: 'mstudboy' },
  { name: 'Marcus', role: 'Dockworker', faction: 'Common', placement: 'Docks — near the auction house / ship spawn. Talking economy basics.', skin: 'Notch' },
  { name: 'Lucia', role: 'Fishwife', faction: 'Common', placement: 'Market square — next to the /shop sign. Gossip & events.', skin: 'jeb_' },
  { name: 'Gaius', role: 'Beggar', faction: 'Common', placement: 'Alley near spawn — secluded corner. Hints about hidden features.', skin: 'Dinnerbone' },
  // MILITARY
  { name: 'Rufus', role: 'Centurion', faction: 'Military', placement: 'Forum — Legion recruitment desk. PvP onboarding anchor.', skin: 'Technoblade' },
  { name: 'Cassius', role: 'Centurion Mentor', faction: 'Military', placement: 'Barracks / training yard. Teaches /abilities and combat.', skin: 'CaptainSparklez' },
  { name: 'Brutus', role: 'Legionary', faction: 'Military', placement: 'Barracks — green recruit near the kit chest. Daily quests hook.', skin: 'Grumm' },
  { name: 'Flaccus', role: 'Optio', faction: 'Military', placement: 'Supply tent by the barracks. Boosters, battle pass, streaks.', skin: 'Sapnap' },
  { name: 'Maximus', role: 'Legatus Legionis', faction: 'Military', placement: 'Legion command tent at the Forum. /legion and territory hook.', skin: 'GeorgeNotFound' },
  { name: 'Sextus', role: 'Aquilifer', faction: 'Military', placement: 'Inside the legion hall — by the eagle standard. Community goals & leaderboard.', skin: 'Ph1LzA' },
  // MERCHANTS & TRADERS
  { name: 'Apicius', role: 'Merchant', faction: 'Merchant', placement: 'Bazaar — central /shop stall. Three-currency primer.', skin: 'Wilbur' },
  { name: 'Gallus', role: 'Blacksmith', faction: 'Merchant', placement: 'Forge near spawn. Pickaxe enchants & /skills hook.', skin: 'Tubbo' },
  { name: 'Livia', role: 'Alchemist', faction: 'Merchant', placement: 'Apothecary hut by the market. Potions & professions.', skin: 'Nihachu' },
  { name: 'Petronius', role: 'Auctioneer', faction: 'Merchant', placement: 'Auction house foyer — /ah anchor NPC.', skin: 'Quackity' },
  // POLITICIANS & NOBILITY
  { name: 'Aurelius', role: 'Senator', faction: 'Politician', placement: 'Curia / Senate steps. /premiumshop & /voteshop hook.', skin: 'KarlJacobs' },
  { name: 'Octavian', role: 'Consul', faction: 'Politician', placement: 'Consul\'s podium at the Forum. Endgame prestige hook.', skin: 'BadBoyHalo' },
  { name: 'Cicero', role: 'Orator', faction: 'Politician', placement: 'Forum rostrum (speaker\'s platform). /story anchor.', skin: 'Ranboo' },
  { name: 'Cato', role: 'Censor', faction: 'Politician', placement: 'Census office near the bank. /balance, /achievements, /season hook.', skin: 'Eret' },
  // PRIESTS & RELIGIOUS
  { name: 'Pontifex Maximus', role: 'High Priest', faction: 'Religious', placement: 'Pantheon steps. Festivals & voting rewards.', skin: 'xmumsi' },
  { name: 'Aquila', role: 'Vestal Virgin', faction: 'Religious', placement: 'Temple of Vesta. Streaks, marriage, daily login hook.', skin: 'Punz' },
  { name: 'Marcellus', role: 'Augur', faction: 'Religious', placement: 'Augur\'s tower overlooking the forum. Envoy/KOTH warnings.', skin: 'Foolish_Gamers' },
  { name: 'Tiberius', role: 'Haruspex', faction: 'Religious', placement: 'Hidden chamber beneath the temple. Bosses & contracts hook.', skin: 'Hbomb94' },
  // GLADIATORS & ARENA
  { name: 'Spartacus', role: 'Gladiator', faction: 'Arena', placement: 'Colosseum entrance — /colosseum anchor. ELO & dungeons hook.', skin: 'Vikkstar123' },
  { name: 'Flamma', role: 'Veteran Gladiator', faction: 'Arena', placement: 'Colosseum holding cells. Set bonuses & arena prep.', skin: 'PrestonPlayz' },
  { name: 'Crassus', role: 'Lanista', faction: 'Arena', placement: 'Gladiator school behind the Colosseum. /bounty & Auctoritas hook.', skin: 'BajanCanadian' },
  // SCHOLARS & SAGES
  { name: 'Pliny', role: 'Scholar', faction: 'Scholar', placement: 'Library / museum near the Forum. /collection & /achievements.', skin: 'Antfrost' },
  { name: 'Vitruvius', role: 'Architect', faction: 'Scholar', placement: 'Build-world spawn or plot office. /plot claim hook.', skin: '5up' },
  { name: 'Sibyl', role: 'Prophetess', faction: 'Scholar', placement: 'Cave / oracle shrine off the main road. Prestige prophecy.', skin: 'hannahxxrose' },
  // CRIMINALS & UNDERWORLD
  { name: 'Catiline', role: 'Conspirator', faction: 'Underworld', placement: 'Back alley behind the Senate. Contraband & casino hook.', skin: 'Awesamdude' },
  { name: 'Spiculus', role: 'Smuggler', faction: 'Underworld', placement: 'Dockside warehouse. /pouch and /sellall hook.', skin: 'Ponk' },
  // MYTHOLOGICAL FIGURES
  { name: 'Hercules', role: 'Legendary Hero', faction: 'Mythological', placement: 'Statue garden near the Colosseum. /collection & /bossarena hook.', skin: 'CaptainSparklez' },
  { name: 'Orpheus', role: 'Musician', faction: 'Mythological', placement: 'Theater / odeon. Cosmetics, /tags, /gadget hook.', skin: 'wisp' },
  { name: 'Theseus', role: 'Minotaur Slayer', faction: 'Mythological', placement: 'Labyrinth dungeon entrance. /warp, /home, /party advice.', skin: 'Schlatt' },
  { name: 'Daedalus', role: 'Master Inventor', faction: 'Mythological', placement: 'Workshop near the build world. /automata, /auger hook.', skin: 'Velvet' },
  // GODS (late-game)
  { name: 'Jupiter', role: 'King of the Gods', faction: 'God', placement: 'Olympus-tier sanctum (rank 90+ zone). Apotheosis arc anchor.', skin: 'xmumsi' },
  { name: 'Juno', role: 'Queen of the Gods', faction: 'God', placement: 'Marriage temple. /marriage & legion oath hook.', skin: 'Nihachu' },
  { name: 'Neptune', role: 'God of the Sea', faction: 'God', placement: 'Harbor shrine by the docks. Envoy & /wave hook.', skin: 'Ph1LzA' },
  { name: 'Mars', role: 'God of War', faction: 'God', placement: 'Mars temple / Mine XIV (Camp of Mars). Rank 14 blessing arc.', skin: 'Technoblade' },
  { name: 'Venus', role: 'Goddess of Love', faction: 'God', placement: 'Garden shrine. Rank 60 Venus\' Gift arc.', skin: 'hannahxxrose' },
  { name: 'Minerva', role: 'Goddess of Wisdom', faction: 'God', placement: 'Library sanctum. Rank 85 Athena\'s Wisdom arc.', skin: 'Eret' },
  { name: 'Apollo', role: 'God of the Sun', faction: 'God', placement: 'Sun temple on the highest plaza. Apollo\'s Prophecy (90k blocks).', skin: 'Ranboo' },
  { name: 'Diana', role: 'Goddess of the Hunt', faction: 'God', placement: 'Forest shrine / wild zone. Boss-hunting & /pets hook.', skin: 'Punz' },
  { name: 'Vulcan', role: 'God of the Forge', faction: 'God', placement: 'Volcanic forge. Mythic relic & cursed-enchants hook.', skin: 'Tubbo' },
  { name: 'Mercury', role: 'Messenger of the Gods', faction: 'God', placement: 'Crossroads shrine. /fly, /warp, AH-sniping hook.', skin: 'Quackity' },
  { name: 'Ceres', role: 'Goddess of the Harvest', faction: 'God', placement: 'Granary near the forum. Festival timing & stockpile advice.', skin: '5up' },
  { name: 'Bacchus', role: 'God of Wine', faction: 'God', placement: 'Tavern / Saturnalia pavilion. Festival stacking hook.', skin: 'Schlatt' },
  { name: 'Pluto', role: 'God of the Underworld', faction: 'God', placement: 'Descent into Hades portal (Chapter XXVI+). Endgame boss loot hook.', skin: 'Grumm' },
  { name: 'Vesta', role: 'Goddess of the Hearth', faction: 'God', placement: 'Hearth shrine at spawn. /home, streaks, banking hook.', skin: 'Antfrost' },
];

/* ------------------------------------------------------------------ */
/*  PlaceholderAPI placeholders exposed by ImperiumMCExpansion + hook  */
/* ------------------------------------------------------------------ */

type Placeholder = { token: string; desc: string };

const PAPI_PLACEHOLDERS: Placeholder[] = [
  { token: '%imperiummc_player_name%', desc: 'Player\'s display name.' },
  { token: '%imperiummc_server_name%', desc: 'Server name from config.' },
  { token: '%imperiummc_online_players%', desc: 'Online player count.' },
  { token: '%imperiummc_max_players%', desc: 'Server slot cap.' },
  { token: '%imperiummc_server_uptime%', desc: 'Server uptime (ms).' },
  { token: '%imperiummc_formatted_server_uptime%', desc: 'Uptime as 1d 4h 12m.' },
  { token: '%imperiummc_tps%', desc: 'Live server TPS (0-20).' },
  { token: '%imperiummc_module_enabled_ranks%', desc: 'true/false — ranks module loaded.' },
  { token: '%imperiummc_module_enabled_currency%', desc: 'true/false — currency module loaded.' },
  { token: '%imperiummc_module_enabled_legions%', desc: 'true/false — legions module loaded.' },
  { token: '%imperiummc_rank%', desc: 'Player\'s rank as a Roman numeral name (e.g. V).' },
  { token: '%imperiummc_current_rank%', desc: 'Same as %rank%.' },
  { token: '%imperiummc_rank_next%', desc: 'Next rank the player can reach.' },
  { token: '%imperiummc_rank_cost%', desc: 'Cost (Denarius) to rank up.' },
  { token: '%imperiummc_rank_progress%', desc: 'Progress to next rank, 0-100.' },
  { token: '%imperiummc_rank_bar%', desc: 'Visual 20-cell progress bar with § color codes.' },
  { token: '%imperiummc_rank_max%', desc: 'Max rank (2500).' },
  { token: '%imperiummc_can_rank_up%', desc: 'true/false — affordable to rank up.' },
  { token: '%imperiummc_prestige_level%', desc: 'Current prestige level.' },
  { token: '%imperiummc_prestige_progress%', desc: 'Progress within the current prestige cycle.' },
  { token: '%imperiummc_prestige_cost%', desc: 'Cost to prestige (or skip).' },
  { token: '%imperiummc_can_prestige%', desc: 'true/false — eligible to prestige.' },
  { token: '%imperiummc_max_prestige%', desc: 'Prestige ceiling.' },
  { token: '%imperiummc_currency_money%', desc: 'Denarius balance (raw number).' },
  { token: '%imperiummc_currency_tokens%', desc: 'Auctoritas balance.' },
  { token: '%imperiummc_currency_beacons%', desc: 'Civitas balance.' },
  { token: '%imperiummc_currency_gc%', desc: 'Aureus (gift-card / premium) balance.' },
  { token: '%imperiummc_currency_formatted_money%', desc: 'Denarius with thousands separators / suffixes.' },
  { token: '%imperiummc_currency_formatted_tokens%', desc: 'Auctoritas, formatted.' },
  { token: '%imperiummc_currency_formatted_beacons%', desc: 'Civitas, formatted.' },
  { token: '%imperiummc_currency_formatted_gc%', desc: 'Aureus, formatted.' },
  { token: '%imperiummc_currency_display_name_money%', desc: 'Localized display name for Denarius.' },
  { token: '%imperiummc_currency_symbol_money%', desc: 'Currency symbol (e.g. ⛁).' },
  { token: '%imperiummc_currency_system_enabled%', desc: 'true/false — currency online.' },
  { token: '%imperiummc_currency_enabled_list%', desc: 'Comma list of enabled currencies.' },
  { token: '%imperiummc_currency_total_count%', desc: 'Combined total across currencies (summed by config). ' },
  { token: '%imperiummc_vault_enabled%', desc: 'true/false — Vault hook active.' },
  { token: '%imperiummc_vault_eco_balance%', desc: 'Vault economy balance (Denarius mirrored).' },
  { token: '%imperiummc_vault_eco_balance_formatted%', desc: 'Vault balance, formatted.' },
  { token: '%imperiummc_legion_name%', desc: 'Player\'s legion name (or "None").' },
  { token: '%imperiummc_legion_leader_name%', desc: 'Legion leader name.' },
  { token: '%imperiummc_legion_members%', desc: 'Current member count.' },
  { token: '%imperiummc_legion_max_members%', desc: 'Member slot cap.' },
  { token: '%imperiummc_legion_level%', desc: 'Legion level (1-10).' },
  { token: '%imperiummc_legion_level_progress%', desc: 'Progress to next legion level.' },
  { token: '%imperiummc_legion_beacons_total%', desc: 'Legion\'s Civitas total (⌖ formatted).' },
  { token: '%imperiummc_legion_beacon_rank%', desc: 'Leaderboard rank of the legion.' },
  { token: '%imperiummc_legion_vault_size%', desc: 'Legion vault slots (pages * 54).' },
  { token: '%imperiummc_legion_vault_upgrade_cost%', desc: 'Cost to add a vault page.' },
  { token: '%imperiummc_player_legion_role%', desc: 'Player\'s rank within their legion.' },
  { token: '%imperiummc_player_legion_can_invite%', desc: 'true/false — can invite.' },
  { token: '%imperiummc_player_legion_can_kick%', desc: 'true/false — can kick.' },
  { token: '%imperiummc_player_legion_can_upgrade%', desc: 'true/false — can upgrade legion.' },
  { token: '%imperiummc_player_legion_leader%', desc: 'true/false — is legion leader.' },
  { token: '%imperiummc_player_in_legion%', desc: 'true/false — in any legion.' },
  { token: '%imperiummc_player_boost_money%', desc: 'Active Denarius boost multiplier.' },
  { token: '%imperiummc_player_boost_tokens%', desc: 'Active Auctoritas boost multiplier.' },
  { token: '%imperiummc_player_boost_exp%', desc: 'Active XP boost multiplier.' },
  { token: '%imperiummc_player_total_boost%', desc: 'Combined boost multiplier.' },
  { token: '%imperiummc_currency_boost%', desc: 'Sum of rank + prestige currency boost.' },
  { token: '%imperiummc_total_currency_boost%', desc: 'Same as above (alias).' },
  { token: '%imperiummc_rank_boost%', desc: 'Rank-derived currency boost.' },
  { token: '%imperiummc_prestige_boost%', desc: 'Prestige-derived currency boost.' },
  { token: '%imperiummc_stats_total_rank_ups%', desc: 'Lifetime rank-ups.' },
  { token: '%imperiummc_stats_total_prestiges%', desc: 'Lifetime prestiges.' },
  { token: '%imperiummc_stats_total_legion_beacons%', desc: 'Lifetime Civitas contributed.' },
  { token: '%imperiummc_crate_keys_<type>%', desc: 'Virtual key count for a crate type (e.g. keys_epic).' },
  { token: '%imperiummc_crate_keys_total%', desc: 'Total virtual keys across every crate type.' },
  { token: '%imperiummc_crate_last_winner%', desc: 'Name of the last player to win a rare reward.' },
  { token: '%imperiummc_crate_last_reward%', desc: 'Display name of the last rare reward.' },
  { token: '%imperiummc_crate_total_opens%', desc: 'Total crate opens server-wide.' },
  { token: '%imperiummc_crate_player_opens%', desc: 'This player\'s total crate opens.' },
  { token: '%imperiummc_legion_top_<1-10>_name%', desc: 'Top-N legion name (1-10).' },
  { token: '%imperiummc_legion_top_<1-10>_beacons%', desc: 'Top-N legion Civitas total.' },
  { token: '%imperiummc_legion_top_<1-10>_level%', desc: 'Top-N legion level.' },
  { token: '%imperiummc_legion_top_<1-10>_members%', desc: 'Top-N legion member count.' },
  { token: '%imperiummc_legion_top_<1-10>_leader%', desc: 'Top-N legion leader name.' },
];

/* ------------------------------------------------------------------ */
/*  Common ImperiumMC permission nodes for LuckPerms assignment        */
/* ------------------------------------------------------------------ */

type PermNode = { node: string; desc: string };

const IMPERIUM_PERMS: PermNode[] = [
  { node: 'imperiummc.user', desc: 'Base player bundle — all the default-true commands.' },
  { node: 'imperiummc.mod', desc: 'Moderator bundle — kicks, mutes, jails, /ac access.' },
  { node: 'imperiummc.admin', desc: 'Admin bundle — every admin subcommand. Parent of mod.' },
  { node: 'imperiummc.owner', desc: 'Owner bundle — top of the chain. Parent of admin.' },
  { node: 'imperiummc.*', desc: 'Wildcard — every node in the plugin.' },
  { node: 'imperiummc.crate', desc: 'Access the player crate system.' },
  { node: 'imperiummc.crate.admin', desc: 'Manage crates (/crate create/edit/place/...).' },
  { node: 'imperiummc.mines', desc: 'Use the public mine system (/mines).' },
  { node: 'imperiummc.mines.admin', desc: 'Force regen/reset public mines.' },
  { node: 'imperiummc.rank.admin', desc: 'Adjust ranks (/rank set/add/remove).' },
  { node: 'imperiummc.currency.admin', desc: 'Adjust balances (/currency give/take/set).' },
  { node: 'imperiummc.admin.ban', desc: 'Ban, tempban, unban, /compensate.' },
  { node: 'imperiummc.admin.mute', desc: 'Mute, unmute.' },
  { node: 'imperiummc.admin', desc: 'Jail, setjail, hologram create (covers most admin tools).' },
  { node: 'imperiummc.npc.admin', desc: '/npcadmin create/remove/move/setdialog/...' },
  { node: 'imperiummc.anticheat.bypass', desc: 'Skip all anticheat checks (builders, trusted staff).' },
  { node: 'imperiummc.prestige.skip', desc: 'Skip a prestige with Aureus (premium).' },
  { node: 'imperiummc.booster.activate', desc: 'Activate typed boosters.' },
  { node: 'imperiummc.performance', desc: '/performance, /lag, /tps telemetry.' },
  { node: 'imperiummc.trade', desc: 'Player-to-player trade (/trade).' },
  { node: 'imperiummc.auction', desc: 'Auction house access (/ah).' },
  { node: 'imperiummc.plot', desc: 'Build-world plots (/plot claim/home/...).' },
  { node: 'imperiummc.chatcolor', desc: 'Custom chat color (donor perk).' },
  { node: 'imperiummc.namecolor', desc: 'Custom tab/name color (donor perk).' },
  { node: 'imperiummc.essentials.fly', desc: '/fly (donor perk).' },
  { node: 'imperiummc.essentials.fly.others', desc: 'Toggle fly for other players.' },
  { node: 'imperiummc.essentials.gamemode', desc: '/gamemode (staff).' },
  { node: 'imperiummc.essentials.vanish', desc: '/vanish (staff).' },
  { node: 'imperiummc.essentials.god', desc: '/god (donor/staff).' },
  { node: 'imperiummc.essentials.speed', desc: '/speed (donor).' },
  { node: 'imperiummc.utility.feed', desc: '/feed (donor).' },
  { node: 'imperiummc.utility.heal', desc: '/heal (donor).' },
  { node: 'imperiummc.utility.repair', desc: '/repair held item (donor).' },
  { node: 'imperiummc.afk.bypass', desc: 'Bypass the AFK auto-kick (donor).' },
];


const WORLDGUARD_CMDS: Cmd[] = [
  CMD('//wand', 'Get the WorldEdit selection wand. WorldGuard regions are defined from a WorldEdit selection.'),
  CMD('/rg define <id>', 'Create a new protected region from your current WorldEdit selection. <id> must be unique per world (e.g. spawn, pmine_1_protected).'),
  CMD('/rg redefine <id>', 'Resize an existing region to your current selection (keeps flags/owners/members).'),
  CMD('/rg delete <id>', 'Permanently delete a region and all its flags.'),
  CMD('/rg addowner <id> <players...>', 'Add region owners (full control: can build, edit flags, add members). Accepts player names or LuckPerms groups via g:<group>.'),
  CMD('/rg addmember <id> <players...>', 'Add region members (can build/interact but cannot manage the region).'),
  CMD('/rg removeowner <id> <players...>', 'Remove owners from a region.'),
  CMD('/rg removemember <id> <players...>', 'Remove members from a region.'),
  CMD('/rg flag <id> <flag> [value]', 'Set a region flag. Examples: /rg flag spawn pvp deny, /rg flag arena pvp allow.'),
  CMD('/rg flag <id> <flag> -g <group> <value>', 'Set a group-specific flag (e.g. -g members build allow).'),
  CMD('/rg setpriority <id> <n>', 'Region priority — higher-priority regions override lower ones where they overlap. Spawn is typically 100+.'),
  CMD('/rg setparent <id> <parent>', 'Inherit flags/owners from a parent region.'),
  CMD('/rg info <id>', 'View a region\'s bounds, owners, members, and flags. Run with no args to inspect the region you stand in.'),
  CMD('/rg list', 'List every region in the current world.'),
  CMD('/rg here', 'List every region that overlaps the block you are standing on (essential for debugging flag conflicts).'),
  CMD('/rg select <id>', 'Recreate the WorldEdit selection that defined a region (so you can //replace, //walls, etc. inside it).'),
  CMD('/rg teleport <id>', 'Teleport to a region\'s defined teleport location (set the teleport flag first).'),
  CMD('/rg save', 'Force a flush of regions.yml to disk.'),
  CMD('/rg reload', 'Reload regions from regions.yml without a restart. Use after hand-editing the file.'),
];

const LUCKPERMS_CMDS: Cmd[] = [
  CMD('/lp creategroup <group>', 'Create a new LuckPerms group (rank). Example: /lp creategroup consul.'),
  CMD('/lp deletegroup <group>', 'Permanently delete a group.'),
  CMD('/lp group <group> permission set <node> <true|false>', 'Grant or revoke a permission on a group. Example: /lp group consul permission set imperiummc.essentials.fly true.'),
  CMD('/lp group <group> permission unset <node>', 'Remove a permission node from a group entirely (revert to default).'),
  CMD('/lp group <group> permission info', 'List every permission node set on a group.'),
  CMD('/lp user <player> permission set <node> <true|false>', 'Grant a permission to a single player (overrides group).'),
  CMD('/lp user <player> parent set <group>', 'Set a player\'s primary group (replaces their previous primary).'),
  CMD('/lp user <player> parent add <group>', 'Add an additional group to a player (keeps existing parents — useful for donor perks).'),
  CMD('/lp user <player> parent remove <group>', 'Remove a group from a player.'),
  CMD('/lp group <group> parent set <parent>', 'Set a group\'s parent (inheritance). The child inherits all of the parent\'s permissions and prefixes.'),
  CMD('/lp group <group> parent add <parent>', 'Add an additional parent for multi-inheritance.'),
  CMD('/lp group <group> meta setprefix <priority> "<prefix>"', 'Set a chat/tab prefix. Priority sorts conflicting prefixes (higher wins). Example: /lp group consul meta setprefix 100 "&6[Consul] ".'),
  CMD('/lp group <group> meta setsuffix <priority> "<suffix>"', 'Set a chat suffix (e.g. a donor tag shown after the name).'),
  CMD('/lp group <group> meta set <key> <value>', 'Set arbitrary weight/metadata (e.g. meta set weight 100 controls tab-list sort order).'),
  CMD('/lp listgroups', 'List every group on the server.'),
  CMD('/lp info <user|group> <name>', 'Detailed view: permissions, parents, prefixes, metadata.'),
  CMD('/lp editor', 'Open the web-based LuckPerms editor (edit groups, permissions, and parents in a browser; paste-back applies the changes).'),
  CMD('/lp reload', 'Reload LuckPerms config and storage cache. Use after editing files directly (rarely needed — LP auto-syncs from MySQL/SQLite).'),
  CMD('/lp sync', 'Pull fresh data from the storage backend (use on a network when another server changed permissions).'),
  CMD('/lp track <track> add <group>', 'Add a group to a promotion track (e.g. the "rank" track: recruit → legionary → centurion → ...).'),
  CMD('/lp track <track> insert <group> <position>', 'Insert a group into a track at a specific position.'),
  CMD('/lp user <player> promote <track>', 'Promote a player along a track (moves them to the next group in the track).'),
  CMD('/lp user <player> demote <track>', 'Demote a player along a track.'),
];

const PAPI_CMDS: Cmd[] = [
  CMD('/papi list', 'List every installed PlaceholderAPI expansion.'),
  CMD('/papi info <expansion>', 'Show metadata and placeholders for an installed expansion.'),
  CMD('/papi ecloud list', 'Browse expansions available on the eCloud (the PlaceholderAPI cloud repo).'),
  CMD('/papi ecloud download <expansion>', 'Download an expansion from the eCloud (e.g. /papi ecloud download LuckPerms).'),
  CMD('/papi ecloud status', 'Check the eCloud connection status.'),
  CMD('/papi reload', 'Reload PlaceholderAPI and all expansions after installing a new one.'),
  CMD('/papi parse <me|player> <%placeholder%>', 'Test a placeholder: /papi parse me %imperiummc_rank% prints the resolved value. Essential for debugging.'),
  CMD('/papi bcparse <player> <%placeholder%>', 'Broadcast-parses a placeholder (resolves and shows the result in chat).'),
  CMD('/papi parserel <player1> <player2> <%rel_placeholder%>', 'Test a relational placeholder (used by tab-list pair plugins).'),
];

const CITIZENS_CMDS: Cmd[] = [
  CMD('/npc create <name>', 'Spawn a Citizens NPC at your location. This is the underlying engine ImperiumMC\'s /npcadmin wraps.'),
  CMD('/npc remove [id|all]', 'Remove an NPC (or all NPCs you own).'),
  CMD('/npc select <id|name>', 'Select an NPC for further /npc edits.'),
  CMD('/npc rename <name>', 'Rename the selected NPC.'),
  CMD('/npc skin <name|texture>', 'Set the selected NPC\'s skin to a player name or texture URL. Use -l (slim) or -p (player) flags as needed.'),
  CMD('/npc tphere', 'Teleport the selected NPC to you.'),
  CMD('/npc tp', 'Teleport to the selected NPC.'),
  CMD('/npc list', 'List every NPC with id, name, and world.'),
  CMD('/npc type <type>', 'Set NPC entity type (default PLAYER; can be VILLAGER, ARMOR_STAND, etc.).'),
  CMD('/npc equip', 'Open the equipment editor GUI for the selected NPC.'),
  CMD('/npc pose|sit|sleep|sneak', 'Pose the selected NPC (great for tavern/staged scenes).'),
  CMD('/npc controllable|unsupported', 'Toggle whether the NPC can be ridden.'),
  CMD('/npc flyable', 'Toggle flight for the NPC.'),
  CMD('/npc path', 'Start manual waypoint pathing (click blocks to lay down a patrol path).'),
  CMD('/npc waypoint', 'Open the waypoint editor for the selected NPC.'),
  CMD('/citizens reload', 'Reload Citizens config and saves. Use after editing the npcs.yml by hand.'),
];

const MULTIVERSE_ADV_CMDS: Cmd[] = [
  CMD('/mv modify set <property> <value> [world]', 'Set a per-world property: gamemode, pvp, difficulty, spawning, animals, monsters, alias, etc. Example: /mv modify set pvp true Mine_V.'),
  CMD('/mv modify set gamemode <adventure|creative|survival|spectator>', 'Force a world\'s gamemode for every player who enters (build worlds often force creative).'),
  CMD('/mv modify set difficulty <peaceful|easy|normal|hard>', 'Set per-world difficulty. Mines typically run peaceful so mobs never interrupt mining.'),
  CMD('/mv modify set spawning false', 'Disable ALL creature spawning in the target world (void/lobby worlds).'),
  CMD('/mv modify set animals false / monsters false', 'Disable passive or hostile spawning independently.'),
  CMD('/mv regen <world>', 'Regenerate a world from its seed (DESTRUCTIVE — wipes player builds). Back up first.'),
  CMD('/mv remove <world>', 'Remove a world from Multiverse config AND delete its folder. Irreversible.'),
  CMD('/mv import <name> <env> -g <generator>', 'Import an existing world folder with a chunk generator: /mv import spawn normal -g VoidGenerator.'),
  CMD('/mv setspawn', 'Set the spawn of the current world to your location.'),
  CMD('/mv spawn', 'Teleport to the current world\'s spawn.'),
  CMD('/mv scale set <scale> [world]', 'Set coordinate scaling for nether-style portals (default nether 8, overworld 1).'),
  CMD('/mv coord', 'Show your current coordinates and the equivalent coords in scaled worlds.'),
  CMD('/mvp create <name>', 'Create a Multiverse-Portals portal from a WorldEdit selection (requires Multiverse-Portals).'),
  CMD('/mvp select <name>', 'Re-select a portal\'s frame for editing.'),
  CMD('/mvp modify set dest <destination>', 'Set where a portal sends the player (p:<world> w:<world> or e:exact coords).'),
  CMD('/mv purge [world] [all|animals|monsters]', 'Remove all entities of a type in a world (lag recovery).'),
];

const WORLDEDIT_ADV_CMDS: Cmd[] = [
  CMD('//stack <count> [direction]', 'Repeat the selection N times in a direction (or toward you). //stack 5 north, //stack 3 up.'),
  CMD('//move <distance> [direction]', 'Shift every block in the selection by distance in a direction. //move 10 up.'),
  CMD('//rotate <degrees>', 'Rotate the clipboard contents (must //copy first). //rotate 90, //rotate 180.'),
  CMD('//flip <dir>', 'Flip the clipboard along an axis (up, north, etc.).'),
  CMD('//deform <expression>', 'Mathematically deform the selection: //deform y-=0.2*sin(x) for waves.'),
  CMD('//hollow <thickness> [block]', 'Hollow out the selection leaving walls of thickness.'),
  CMD('//smooth [iterations]', 'Smooth terrain in the selection (great for hills).'),
  CMD('//schem save <name>', 'Save your clipboard as a schematic to plugins/FastAsyncWorldEdit/schematics/.'),
  CMD('//schem load <name>', 'Load a saved schematic into your clipboard.'),
  CMD('//schem list', 'List every saved schematic.'),
  CMD('//schem delete <name>', 'Permanently delete a schematic file.'),
  CMD('//schematic load|save', 'Legacy alias for //schem (singular form).'),
  CMD('//gmask <pattern>', 'Global mask — only blocks matching the mask are affected by your edits. //gmask !bedrock protects bedrock from every edit.'),
  CMD('//mask <pattern>', 'Per-brush mask controlling what the brush can change.'),
  CMD('//brush sphere [-h] <block> <radius>', 'Bind a sphere-shaping brush to your hand item. -h = hollow.'),
  CMD('//brush cylinder [-h] <block> <radius> <height>', 'Cylinder brush (pillars, columns).'),
  CMD('//brush smooth <radius> [iterations]', 'Smooth brush — right-click terrain to flatten hills.'),
  CMD('//brush clipboard', 'Bind a clipboard-paste brush (paste your schematic where you click).'),
  CMD('//size <radius>', 'Change the radius of the bound brush.'),
  CMD('//mat <block>', 'Change the material of the bound brush without rebinding.'),
  CMD('/uperm', 'FAWE permission check — verify which WE/FAWE commands you may run.'),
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

/* Generic table for the NPC roster, placeholder list, perm list, and any
   multi-column reference table. `head` is an array of column labels (any
   length >= 2); `rows` is an array of arrays, one entry per column. The first
   column is rendered with the gold mono pill style; remaining columns are
   muted prose. */
function DataTable({
  head,
  rows,
  monoFirstOnly = true,
}: {
  head: string[];
  rows: React.ReactNode[][];
  monoFirstOnly?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-imperium-gold/30">
            {head.map((h, i) => (
              <th
                key={i}
                className={`py-2 pr-4 font-semibold text-imperium-gold-light ${i === 0 ? 'whitespace-nowrap' : ''}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-imperium-gold/10 align-top">
              {row.map((cell, j) => (
                <td key={j} className={`py-2 pr-4 leading-relaxed ${j === 0 ? 'whitespace-nowrap' : 'text-imperium-muted/90'}`}>
                  {j === 0 && monoFirstOnly ? (
                    <code className="font-mono text-[13px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">
                      {cell}
                    </code>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


/* A small badge/chip used for faction tags on the NPC roster. */
function FactionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[11px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border border-imperium-gold/30 bg-imperium-gold/10 text-imperium-gold-light">
      {children}
    </span>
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
        {/*  PLUGINS & INTEGRATIONS                                         */}
        {/* -------------------------------------------------------------- */}
        <section id="integrations" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="font-display text-3xl font-bold text-imperium-gold border-l-4 border-imperium-gold pl-4">
            🔌 Plugins &amp; Integrations
          </h2>
          <p className="text-imperium-muted leading-relaxed">
            ImperiumMC lists <Code>FastAsyncWorldEdit</Code>, <Code>PlaceholderAPI</Code>, and{' '}
            <Code>Vault</Code> as hard dependencies and <Code>LuckPerms</Code>, <Code>WorldGuard</Code>,
            <Code> Multiverse-Core</Code>, and <Code>Citizens</Code> as soft dependencies (see{' '}
            <Code>plugin.yml</Code>). These sections are the staff-grade tutorials for each — what
            they do on this server, how to set them up, and the exact commands you will run in
            production.
          </p>

          {/* ─── WorldGuard ─── */}
          <Category id="int-worldguard" title="WorldGuard — Regions, Flags &amp; Spawn Protection" icon="🛡️" defaultOpen
            blurb="The protection backbone. ImperiumMC's public mine system auto-defines pmine_<id>_protected regions.">
            <p className="leading-relaxed">
              WorldGuard is the plugin that makes areas safe from griefing and lets you toggle PvP,
              mob spawning, and building per-zone. On ImperiumMC it is load-bearing: every public
              mine spawns two WorldGuard regions — <Code>pmine_&lt;id&gt;_protected</Code> (the
              walk-in lobby, no breaking) and <Code>pmine_&lt;id&gt;_minable</Code> (the ore body
              where players break blocks). These are created by <Code>PublicMineRegionService</Code>{' '}
              on first load; <strong>never delete them by hand</strong>. The tutorials below cover
              the regions you must create yourself: spawn, PvP zones, crates, NPC shrines.
            </p>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">How to define a region</h4>
            <Steps
              items={[
                <span>Get the WorldEdit wand: <Code>//wand</Code>. WorldGuard regions are built on top of a WorldEdit selection.</span>,
                <span>Select the area to protect. <strong className="text-imperium-marble">Left-click</strong> a corner block to set position 1; <strong className="text-imperium-marble">right-click</strong> the opposite corner for position 2. The selection box is your region. For 3D coverage, also select a high and low block so the region is tall enough (use <Code>//expand vert</Code> to grab the full world height).</span>,
                <span>Create the region: <Code>/rg define spawn</Code>. The id (<Code>spawn</Code>) must be unique in this world. The region is saved to <Code>plugins/WorldGuard/worlds/&lt;world&gt;/regions.yml</Code> immediately.</span>,
                <span>Verify: <Code>/rg info spawn</Code> shows the bounds, owners, members, and flags. Or stand inside and run <Code>/rg here</Code> to list every region overlapping your block.</span>,
                <span>To resize later without losing flags/owners: make a new selection and <Code>/rg redefine spawn</Code>.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">How to set flags</h4>
            <p className="leading-relaxed">
              Flags are the per-region toggles. The pattern is{' '}
              <Code>/rg flag &lt;id&gt; &lt;flag&gt; &lt;value&gt;</Code>. Values are typically{' '}
              <Code>allow</Code>, <Code>deny</Code>, or <Code>none</Code> (clears the flag, reverting
              to the world default).
            </p>
            <DataTable
              head={['Flag command', 'Effect']}
              monoFirstOnly={false}
              rows={[
                [<Code>/rg flag spawn pvp deny</Code>, 'Disable all PvP damage inside spawn.'],
                [<Code>/rg flag spawn build deny</Code>, 'Block block break/place for non-owners.'],
                [<Code>/rg flag spawn interact allow</Code>, 'Let players use buttons, doors, levers, chests.'],
                [<Code>/rg flag spawn mob-spawning deny</Code>, 'No mobs spawn inside spawn.'],
                [<Code>/rg flag spawn fire-spread deny</Code>, 'Stop fire from spreading (lava griefing).'],
                [<Code>/rg flag spawn lava-flow deny</Code>, 'No lava flow into the region.'],
                [<Code>/rg flag spawn water-flow deny</Code>, 'No water flow.'],
                [<Code>/rg flag spawn tnt deny</Code>, 'No TNT block damage.'],
                [<Code>/rg flag spawn creeper-explosion deny</Code>, 'No creeper crater damage.'],
                [<Code>/rg flag spawn enderpearl deny</Code>, 'Disable ender-pearl teleporting (anti-bypass).'],
                [<Code>/rg flag spawn entry deny -g nonmembers</Code>, 'Restrict entry to members/owners only (VIP areas).'],
                [<Code>/rg flag spawn farewell &lt;message&gt;</Code>, 'Message shown when a player leaves the region.'],
                [<Code>/rg flag spawn greeting &lt;message&gt;</Code>, 'Message shown when a player enters. Supports color codes.'],
                [<Code>/rg flag spawn heal-amount 5</Code>, 'Heal 5 HP per tick (minigame lobby / spa).'],
                [<Code>/rg flag spawn feed-amount 2</Code>, 'Feed 2 hunger per tick.'],
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Protecting spawn (full recipe)</h4>
            <Steps
              items={[
                <span>Walk to one corner of the spawn plaza, <Code>//wand</Code>, left-click to set pos 1.</span>,
                <span>Walk to the opposite corner, right-click pos 2. Run <Code>//expand vert</Code> to grab full height, then <Code>//expand 30</Code> in each cardinal direction to give spawn some breathing room.</span>,
                <span><Code>/rg define spawn</Code> — creates the region.</span>,
                <span>Lock down building for everyone except staff: <Code>/rg addowner spawn &lt;yourname&gt;</Code>, then <Code>/rg flag spawn build deny</Code> (this denies building for non-owners — owners are exempt).</span>,
                <span>Disable PvP and grief vectors: <Code>/rg flag spawn pvp deny</Code>, <Code>/rg flag spawn mob-spawning deny</Code>, <Code>/rg flag spawn tnt deny</Code>, <Code>/rg flag spawn creeper-explosion deny</Code>, <Code>/rg flag spawn fire-spread deny</Code>.</span>,
                <span>Keep usability: <Code>/rg flag spawn interact allow</Code> (so players can open crates, push buttons, use the /shop sign).</span>,
                <span>Set a high priority so spawn always wins overlaps: <Code>/rg setpriority spawn 100</Code>.</span>,
                <span>Greet players: <Code>/rg flag spawn greeting "&lt;gold&gt;Welcome to ImperiumMC, citizen."</Code> and a matching farewell.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Creating a PvP zone (arena / KOTH hill)</h4>
            <Steps
              items={[
                <span>Select the arena bounds with <Code>//wand</Code> and <Code>//expand vert</Code>.</span>,
                <span><Code>/rg define pvp_arena</Code>.</span>,
                <span>Force-enable PvP here even if the world is peaceful: <Code>/rg flag pvp_arena pvp allow</Code>. Set a high priority: <Code>/rg setpriority pvp_arena 50</Code> so it overrides a world-level <Code>pvp deny</Code>.</span>,
                <span>Protect the structure: <Code>/rg flag pvp_arena build deny</Code> (no breaking the arena walls), but keep chest access for loot drops with <Code>/rg flag pvp_arena chest-access allow</Code>.</span>,
                <span>Allow item drop and pickup (PvP needs looting): <Code>/rg flag pvp_arena item-drop allow</Code> and <Code>/rg flag pvp_arena item-pickup allow</Code>.</span>,
                <span>Optional: <Code>/rg flag pvp_arena other-explosion allow</Code> if you want crystal-TNT PvP; otherwise leave it <Code>deny</Code>.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Common prison-server flag presets</h4>
            <p className="leading-relaxed">
              Prison servers have predictable flag needs. Apply these as starting points and tune:
            </p>
            <DataTable
              head={['Zone', 'Recommended flags']}
              monoFirstOnly={false}
              rows={[
                [<span className="text-imperium-marble">Spawn / lobby</span>, <span><Code>pvp deny</Code>, <Code>build deny</Code>, <Code>mob-spawning deny</Code>, <Code>tnt deny</Code>, <Code>interact allow</Code>, <Code>chest-access deny</Code></span>],
                [<span className="text-imperium-marble">Public mines</span>, <span>Auto-managed by the plugin. If you must tune, edit <Code>pmine_&lt;id&gt;_protected</Code> only — leave <Code>_minable</Code> alone.</span>],
                [<span className="text-imperium-marble">PvP mine</span>, <span><Code>pvp allow</Code>, <Code>build allow</Code> (so blocks regen and players can break), <Code>mob-spawning deny</Code>, priority 50+</span>],
                [<span className="text-imperium-marble">Crate area</span>, <span><Code>build deny</Code>, <Code>pvp deny</Code>, <Code>interact allow</Code> (so players right-click crates), <Code>chest-access deny</Code></span>],
                [<span className="text-imperium-marble">NPC shrine</span>, <span><Code>build deny</Code>, <Code>pvp deny</Code>, <Code>mob-spawning deny</Code>, <Code>interact allow</Code> (NPCs need right-click)</span>],
                [<span className="text-imperium-marble">Auction house</span>, <span><Code>build deny</Code>, <Code>pvp deny</Code>, <Code>interact allow</Code></span>],
                [<span className="text-imperium-marble">Player plots</span>, <span>Managed by the plugin&apos;s <Code>/plot</Code> system; do NOT wrap them in WorldGuard — the plot system owns the regions.</span>],
                [<span className="text-imperium-marble">Casino / lucky blocks</span>, <span><Code>build deny</Code>, <Code>pvp deny</Code>, <Code>interact allow</Code></span>],
              ]}
            />

            <Callout type="warn">
              <strong>Flag conflicts.</strong> When two regions overlap, the higher{' '}
              <Code>priority</Code> wins. If a player reports "I can build in spawn but not in the
              arena next to it", run <Code>/rg here</Code> at their position — it lists every region
              overlapping that block and you can see which one is blocking them.
            </Callout>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Full command reference</h4>
            <CommandTable rows={WORLDGUARD_CMDS} />
          </Category>

          {/* ─── LuckPerms ─── */}
          <Category id="int-luckperms" title="LuckPerms — Groups, Permissions &amp; Donor Ranks" icon="🏷️"
            blurb="ImperiumMC gates EVERYTHING behind imperiummc.* nodes. LuckPerms is how staff hand them out.">
            <p className="leading-relaxed">
              LuckPerms is the permission manager. Every command, donor perk, and admin tool in
              ImperiumMC is gated behind an <Code>imperiummc.*</Code> permission node (see the
              full list in <Code>plugin.yml</Code>). LuckPerms is also how the anticheat grants{' '}
              <Code>imperiummc.anticheat.bypass</Code> when you run <Code>/ac exempt</Code> — it
              literally calls the LuckPerms API. These tutorials cover the staff tasks: creating
              rank groups, assigning perms, building donor ladders, and wiring prefixes.
            </p>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">How to create a group (rank)</h4>
            <Steps
              items={[
                <span>Create the group: <Code>/lp creategroup consul</Code>. LuckPerms confirms the group exists with a default weight of 0.</span>,
                <span>Set a sort weight so the group lands in the right tab-list spot: <Code>/lp group consul meta set weight 100</Code>. Higher weight = higher in tab.</span>,
                <span>Set the prefix shown in chat and tab: <Code>/lp group consul meta setprefix 100 "&amp;6[Consul] &amp;r"</Code>. The leading number (100) is the priority — higher priority wins over lower-priority prefixes from other groups the player may have.</span>,
                <span>(Optional) Set a suffix: <Code>/lp group consul meta setsuffix 100 "&amp;6✦&amp;r"</Code>.</span>,
                <span>Verify: <Code>/lp info group consul</Code> shows the group&apos;s perms, parents, prefixes, and weight.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">How to assign permissions</h4>
            <p className="leading-relaxed">
              Two scopes: a permission can live on a <strong>group</strong> (everyone in that rank
              gets it) or on a single <strong>user</strong> (overrides their groups).
            </p>
            <DataTable
              head={['Command', 'Effect']}
              monoFirstOnly={false}
              rows={[
                [<Code>/lp group consul permission set imperiummc.essentials.fly true</Code>, 'Everyone in consul can /fly.'],
                [<Code>/lp group consul permission set imperiummc.chatcolor true</Code>, 'Consul can color their chat.'],
                [<Code>/lp group consul permission set imperiummc.namecolor true</Code>, 'Consul can color their name in tab.'],
                [<Code>/lp group consul permission unset imperiummc.essentials.fly</Code>, 'Remove that node (revert to default false).'],
                [<Code>/lp user Notch permission set imperiummc.admin true</Code>, 'Hand one player admin directly (overrides their group).'],
                [<Code>/lp user Notch parent set consul</Code>, 'Make Notch a consul (replaces his primary group).'],
                [<Code>/lp user Notch parent add vip</Code>, 'Add vip as an additional group (keeps consul — donor perks stack).'],
                [<Code>/lp user Notch parent remove vip</Code>, 'Remove the vip group from Notch.'],
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Set up donor ranks (the full ladder)</h4>
            <p className="leading-relaxed">
              Donor ranks stack on top of the free progression track. Build them as separate groups
              that get <Code>parent add</Code>ed to a player when they donate. Recommended ladder:
            </p>
            <DataTable
              head={['Donor group', 'Weight / Prefix', 'Key perks to set']}
              monoFirstOnly={false}
              rows={[
                [<span className="text-imperium-marble">plebeian</span>, <span>weight 10 · <Code>&amp;7[Pleb]</Code></span>, <span>Baseline (free). <Code>imperiummc.trade</Code>, <Code>imperiummc.auction</Code>, <Code>imperiummc.user</Code>.</span>],
                [<span className="text-imperium-marble">eques</span>, <span>weight 20 · <Code>&amp;b[Eques]</Code></span>, <span><Code>imperiummc.essentials.fly</Code>, <Code>imperiummc.utility.feed</Code>, <Code>imperiummc.afk.bypass</Code>.</span>],
                [<span className="text-imperium-marble">centurion</span>, <span>weight 40 · <Code>&amp;e[Centurion]</Code></span>, <span>+ <Code>imperiummc.utility.heal</Code>, <Code>imperiummc.utility.repair</Code>, <Code>imperiummc.namecolor</Code>.</span>],
                [<span className="text-imperium-marble">patrician</span>, <span>weight 60 · <Code>&amp;6[Patrician]</Code></span>, <span>+ <Code>imperiummc.chatcolor</Code>, <Code>imperiummc.essentials.speed</Code>, <Code>imperiummc.essentials.god</Code>.</span>],
                [<span className="text-imperium-marble">consul</span>, <span>weight 100 · <Code>&amp;6[Consul]</Code></span>, <span>+ <Code>imperiummc.essentials.fly.others</Code>, multiple /home slots, priority queue.</span>],
                [<span className="text-imperium-marble">augustus</span>, <span>weight 150 · <Code>&amp;d[Augustus]</Code></span>, <span>Top donor. Everything above + custom tag, /nick, cosmetic access.</span>],
              ]}
            />
            <p className="leading-relaxed">
              To apply a donor rank on purchase: <Code>/lp user &lt;player&gt; parent add consul</Code>.
              The player keeps their free rank (e.g. centurion from gameplay) AND gets consul perks
              on top — LuckPerms merges both permission sets.
            </p>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Inheritance chains</h4>
            <p className="leading-relaxed">
              Inheritance lets a group automatically receive another group&apos;s perms. This is how
              you avoid copy-pasting the same permission nodes into every donor tier:
            </p>
            <Steps
              items={[
                <span>Make <Code>plebeian</Code> the base. Add the player-default perms to it.</span>,
                <span>Make <Code>eques</Code> inherit plebeian: <Code>/lp group eques parent set plebeian</Code>. Now eques has everything plebeian has, plus its own additions.</span>,
                <span>Continue the chain: <Code>/lp group centurion parent set eques</Code>, <Code>/lp group patrician parent set centurion</Code>, <Code>/lp group consul parent set patrician</Code>.</span>,
                <span>For multi-inheritance (e.g. a staff group that should also have donor perks): <Code>/lp group mod parent add consul</Code> in addition to <Code>/lp group mod parent set staff</Code>.</span>,
                <span>Verify the chain resolves: <Code>/lp info group consul</Code> shows the inherited nodes under a "Parent/Inherited" section.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Promotion tracks</h4>
            <p className="leading-relaxed">
              For rank ladders players climb (free progression), use a track. A track is an ordered
              list of groups you can <Code>promote</Code>/<Code>demote</Code> along:
            </p>
            <Steps
              items={[
                <span>Create the track: <Code>/lp track rank create</Code> (creates an empty track named "rank").</span>,
                <span>Append each rank in order: <Code>/lp track rank add plebeian</Code>, then <Code>/lp track rank add eques</Code>, <Code>/lp track rank add centurion</Code>, etc.</span>,
                <span>Promote a player: <Code>/lp user &lt;player&gt; promote rank</Code> — moves them up one step. Demote with <Code>demote rank</Code>.</span>,
                <span>This is what donor-store integrations (Tebex, Buycraft) call when a purchase completes.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Prefixes &amp; suffixes (chat/tab)</h4>
            <p className="leading-relaxed">
              ImperiumMC&apos;s <Code>ChatFormatterService</Code> reads the LuckPerms prefix/suffix
              meta. The format is <Code>/lp group &lt;group&gt; meta setprefix &lt;priority&gt;
              "&lt;prefix&gt;"</Code>. Priority is the tiebreaker — when a player has multiple
              prefixes (e.g. a staff prefix AND a donor prefix), the highest-priority one shows.
            </p>
            <DataTable
              head={['Group', 'setprefix command']}
              monoFirstOnly={false}
              rows={[
                [<span className="text-imperium-marble">plebeian</span>, <Code>/lp group plebeian meta setprefix 1 "&amp;7[Pleb]&amp;r "</Code>],
                [<span className="text-imperium-marble">eques</span>, <Code>/lp group eques meta setprefix 10 "&amp;b[Eques]&amp;r "</Code>],
                [<span className="text-imperium-marble">centurion</span>, <Code>/lp group centurion meta setprefix 20 "&amp;e[Centurion]&amp;r "</Code>],
                [<span className="text-imperium-marble">consul</span>, <Code>/lp group consul meta setprefix 100 "&amp;6[Consul]&amp;r "</Code>],
                [<span className="text-imperium-marble">mod</span>, <Code>/lp group mod meta setprefix 200 "&amp;c[Mod]&amp;r "</Code>],
                [<span className="text-imperium-marble">admin</span>, <Code>/lp group admin meta setprefix 300 "&amp;4[Admin]&amp;r "</Code>],
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Common ImperiumMC permission nodes</h4>
            <p className="leading-relaxed">
              The full list lives in <Code>plugin.yml</Code>; these are the ones staff actually
              hand out. Default = <Code>true</Code> means every player has it without setup.
            </p>
            <DataTable
              head={['Node', 'Effect']}
              rows={IMPERIUM_PERMS.map((p) => [p.node, p.desc])}
            />

            <Callout type="info">
              The web-based editor is the fastest way to do bulk permission work. Run{' '}
              <Code>/lp editor</Code> — LuckPerms generates a URL. Open it, edit groups/permissions
              in a browser, click save, and paste the confirmation command back in-game to apply.
            </Callout>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Full command reference</h4>
            <CommandTable rows={LUCKPERMS_CMDS} />
          </Category>

          {/* ─── PlaceholderAPI ─── */}
          <Category id="int-placeholderapi" title="PlaceholderAPI — Placeholders for Chat &amp; Scoreboard" icon="🔢"
            blurb="ImperiumMC ships two PlaceholderExpansion classes. All under the imperiummc identifier.">
            <p className="leading-relaxed">
              PlaceholderAPI (PAPI) is the bridge that lets other plugins — chat formatters,
              scoreboards, tab-list plugins, deluxe menus — read live data from ImperiumMC.
              ImperiumMC registers two expansions under the shared <Code>imperiummc</Code>{' '}
              identifier: <Code>ImperiumMCExpansion</Code> (the big one — rank, prestige, currency,
              legion, stats) and <Code>CratePlaceholderHook</Code> (crate keys, opens, last winner).
              PAPI dispatches by <Code>identifier_params</Code>, so the two never collide.
            </p>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Install &amp; verify</h4>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">PAPI is already required.</strong> <Code>plugin.yml</Code> lists <Code>PlaceholderAPI</Code> under <Code>depend:</Code> — the server will not start without it. Drop the PlaceholderAPI.jar into <Code>plugins/</Code> and restart.</span>,
                <span>Confirm the ImperiumMC expansion loaded: <Code>/papi info imperiummc</Code>. You should see the version, author ("ImperiumMC"), and the registered placeholders.</span>,
                <span>Test one live: <Code>/papi parse me %imperiummc_rank%</Code>. It should print your current rank (e.g. <Code>V</Code>).</span>,
                <span>If it prints the raw <Code>%imperiummc_rank%</Code> back, the expansion did not register — check console for an error during the Phase 12 placeholder-registration step.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Download expansion packs from eCloud</h4>
            <p className="leading-relaxed">
              ImperiumMC&apos;s own placeholders ship with the jar (no download needed). But chat
              formatters and scoreboards usually want companion expansions for the third-party
              plugins on the server (Vault, LuckPerms, etc.):
            </p>
            <Steps
              items={[
                <span>Browse: <Code>/papi ecloud list</Code> shows every expansion on the cloud.</span>,
                <span>Download: <Code>/papi ecloud download Vault</Code>, <Code>/papi ecloud download LuckPerms</Code>. (These let you write <Code>%vault_eco_balance%</Code> and <Code>%luckperms_prefix%</Code> in chat formats.)</span>,
                <span>Apply: <Code>/papi reload</Code>. New expansions are now parsed.</span>,
                <span>Verify: <Code>/papi list</Code> should now include Vault and LuckPerms.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Use placeholders in chat &amp; scoreboard</h4>
            <p className="leading-relaxed">
              Any plugin that supports PAPI can now read ImperiumMC state. The chat format lives in{' '}
              <Code>plugins/ImperiumMC/chatformats.yml</Code> and is rendered by{' '}
              <Code>ChatFormatterService</Code>. A typical format string:
            </p>
            <pre className="font-mono text-[12.5px] leading-relaxed text-imperium-gold bg-imperium-black/70 border border-imperium-gold/20 rounded-lg p-4 overflow-x-auto">
{`%luckperms_prefix% %imperiummc_player_name% &8» &r%message%
&7Rank &e%imperiummc_rank% &8| &7Prestige &d%imperiummc_prestige_level%
&7⛁ %imperiummc_currency_formatted_money% &8| &7✦ %imperiummc_currency_formatted_tokens%`}
            </pre>
            <p className="leading-relaxed">
              For a scoreboard (e.g. a plugin like FastAsyncBoard or TAB), drop the same tokens into
              the lines config:
            </p>
            <pre className="font-mono text-[12.5px] leading-relaxed text-imperium-gold bg-imperium-black/70 border border-imperium-gold/20 rounded-lg p-4 overflow-x-auto">
{`title: "&6&lIMPERIUMMC"
lines:
  - "&7Rank: &e%imperiummc_rank%"
  - "&7Next: &e%imperiummc_rank_cost%⛁"
  - "&7Progress %imperiummc_rank_progress%%"
  - "&7Bar &e%imperiummc_rank_bar%"
  - ""
  - "&7Denarius: &e⛁%imperiummc_currency_formatted_money%"
  - "&7Auctoritas: &d✦%imperiummc_currency_formatted_tokens%"
  - "&7Civitas: &b⌖%imperiummc_currency_formatted_beacons%"
  - "&7Aureus: &6❖%imperiummc_currency_formatted_gc%"
  - ""
  - "&7Prestige: &d%imperiummc_prestige_level%"
  - "&7Legion: &a%imperiummc_legion_name%"`}
            </pre>

            <Callout type="info">
              The placeholders are cached and computed off-thread (see{' '}
              <Code>ImperiumMCExpansion.onPlaceholderRequest</Code>) with a 250 ms timeout. If a
              placeholder returns blank, the service either timed out or the player was offline —
              check console for the <Code>"Error computing placeholder"</Code> warning.
            </Callout>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">All ImperiumMC placeholders</h4>
            <p className="leading-relaxed">
              Complete list sourced from <Code>ImperiumMCExpansion.kt</Code> (the{' '}
              <Code>validIdentifiers</Code> set) plus <Code>CratePlaceholderHook.kt</Code>. All use
              the <Code>imperiummc_</Code> prefix.
            </p>
            <DataTable
              head={['Placeholder', 'What it resolves to']}
              rows={PAPI_PLACEHOLDERS.map((p) => [p.token, p.desc])}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">PAPI command reference</h4>
            <CommandTable rows={PAPI_CMDS} />
          </Category>

          {/* ─── Citizens ─── */}
          <Category id="int-citizens" title="Citizens — NPCs &amp; the ImperiumMC /npcadmin System" icon="👤"
            blurb="Citizens is the NPC engine. /npcadmin wraps it for the story system.">
            <p className="leading-relaxed">
              Citizens is the plugin that spawns persistent, skinnable, right-clickable NPCs.
              ImperiumMC&apos;s <Code>NpcAdminService</Code> wraps the Citizens API: every{' '}
              <Code>/npcadmin</Code> subcommand creates, moves, or edits a Citizens NPC and writes
              the placement metadata to <Code>npc_placements.yml</Code>. The story dialogue system
              (<Code>NpcInteractionService</Code>) listens for right-clicks on Citizens NPCs and
              looks up the matching dialogue by color-stripped name.
            </p>

            <Callout type="warn">
              Citizens is a <strong>soft dependency</strong>. If it is not installed,{' '}
              <Code>/npcadmin create</Code> reports <em>"Citizens is not installed — install Citizens
              to manage NPCs."</em> and crate NPCs (<Code>/crate npc</Code>) refuse to spawn. Install
              Citizens before any NPC work.
            </Callout>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Create an NPC (the /npcadmin way)</h4>
            <Steps
              items={[
                <span>Install Citizens: drop Citizens.jar into <Code>plugins/</Code> and restart. Verify with <Code>/citizens</Code>.</span>,
                <span>Stand exactly where the NPC should appear (its location becomes the NPC&apos;s spawn point).</span>,
                <span>Create it: <Code>/npcadmin create senator_marcus Marcus</Code>. The first arg is the placement id (lowercase, used in <Code>npc_placements.yml</Code>); the optional second arg is a Minecraft username whose skin the NPC wears. Citizens downloads the skin texture and applies it.</span>,
                <span>Add dialogue (semicolon-separated lines): <Code>/npcadmin setdialog senator_marcus Hail, citizen.; The Republic welcomes you.; Trade wisely.</Code>.</span>,
                <span>(Optional) Link it to a story chapter: <Code>/npcadmin setstory senator_marcus arrival</Code>. The chapter id must exist in <Code>story.yml</Code> or the command rejects it.</span>,
                <span>Verify: right-click the NPC. The dialogue plays in chat, prefixed with the speaker&apos;s name. <Code>/npcadmin list</Code> shows every NPC with coordinates and flags.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Set &amp; change NPC skins</h4>
            <p className="leading-relaxed">
              Skins come from a Minecraft username. Citizens fetches the texture from Mojang. To set
              or change a skin after creation: <Code>/npcadmin setskin senator_marcus Notch</Code>.
              To reset to a default/blank skin: <Code>/npcadmin setskin senator_marcus clear</Code>.
              For custom non-player skins, use Citizens&apos; raw texture URL system: select the NPC
              (<Code>/npc select senator_marcus</Code>) and run <Code>/npc skin &lt;texture-url&gt;
              &lt;signature&gt;</Code> — but for story NPCs the username route is simpler.
            </p>
            <DataTable
              head={['Skin task', 'Command']}
              monoFirstOnly={false}
              rows={[
                [<span className="text-imperium-marble">Set on creation</span>, <span><Code>/npcadmin create marcus Notch</Code></span>],
                [<span className="text-imperium-marble">Change later</span>, <span><Code>/npcadmin setskin marcus jeb_</Code></span>],
                [<span className="text-imperium-marble">Reset</span>, <span><Code>/npcadmin setskin marcus clear</Code></span>],
                [<span className="text-imperium-marble">Equip armor/items</span>, <span><Code>/npc select marcus</Code> then <Code>/npc equip</Code> (opens GUI)</span>],
                [<span className="text-imperium-marble">Make them sit</span>, <span><Code>/npc select marcus</Code> then <Code>/npc sit</Code></span>],
                [<span className="text-imperium-marble">Mute dialog</span>, <span><Code>/npcadmin setsilent marcus true</Code></span>],
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">The ImperiumMC /npcadmin system</h4>
            <p className="leading-relaxed">
              <Code>NpcAdminCommand</Code> is the staff surface. It requires the{' '}
              <Code>imperiummc.npc.admin</Code> permission and is <strong>player-only</strong>{' '}
              (commands teleport/spawn at the caller&apos;s location — console cannot run them).
              Every subcommand routes through <Code>NpcAdminService</Code>, which writes to{' '}
              <Code>npc_placements.yml</Code>. The full subcommand set:
            </p>
            <CommandTable rows={NPC_CMDS} />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Story NPC matching</h4>
            <p className="leading-relaxed">
              When a player right-clicks a Citizens NPC, <Code>NpcInteractionService</Code> reads the
              NPC&apos;s in-game name, strips color/MiniMessage tags, lowercases it, and looks it up
              against every entry&apos;s <Code>display_name</Code> in{' '}
              <Code>npc_interactions.yml</Code>. <strong>The match is exact and case-insensitive.</strong>{' '}
              If you spawn an NPC named <Code>&lt;gray&gt;Titus</Code>, the service sees{' '}
              <Code>titus</Code> and matches the <Code>titus:</Code> entry. Get the name wrong (e.g.
              <Code>Titus the Dockworker</Code>) and the dialogue silently does not play.
            </p>
            <Callout type="info">
              The dialog <Code>display_name</Code> in <Code>npc_interactions.yml</Code> must equal the
              color-stripped name you gave the NPC in <Code>story.yml</Code> / via{' '}
              <Code>/npcadmin create</Code>. The file&apos;s header documents this contract.
            </Callout>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Citizens command reference</h4>
            <p className="leading-relaxed">
              These are the raw Citizens commands you may need alongside <Code>/npcadmin</Code>{' '}
              (pose, equip, pathing) — the ImperiumMC wrapper does not cover them.
            </p>
            <CommandTable rows={CITIZENS_CMDS} />
          </Category>

          {/* ─── Multiverse (advanced) ─── */}
          <Category id="int-multiverse-adv" title="Multiverse-Core — Advanced World Management" icon="🌐"
            blurb="Per-world gamemode, PvP, difficulty, regeneration, and generators.">
            <p className="leading-relaxed">
              Multiverse-Core (MV) is the multi-world manager. The basics (create/import/tp) are in
              the Command Reference; this section covers the advanced per-world properties every
              staff member needs. ImperiumMC&apos;s void generator integrates with MV via the{' '}
              <Code>-g VoidGenerator</Code> argument, and the public mine system spawns one world per
              mine (<Code>Mine_I</Code> through <Code>Mine_C</Code>).
            </p>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Per-world properties (mv modify set)</h4>
            <p className="leading-relaxed">
              The <Code>/mv modify set</Code> family is how you tune each world independently. Most
              useful for prison servers:
            </p>
            <DataTable
              head={['Property', 'Command & example']}
              monoFirstOnly={false}
              rows={[
                [<span className="text-imperium-marble">gamemode</span>, <span><Code>/mv modify set gamemode creative BuildWorld</Code> — forces everyone who enters BuildWorld into creative.</span>],
                [<span className="text-imperium-marble">pvp</span>, <span><Code>/mv modify set pvp true Mine_V</Code> — enable PvP in Mine V (the PvP mine). <Code>false</Code> elsewhere.</span>],
                [<span className="text-imperium-marble">difficulty</span>, <span><Code>/mv modify set difficulty peaceful Mine_I</Code> — mines run peaceful so mobs never interrupt mining.</span>],
                [<span className="text-imperium-marble">spawning</span>, <span><Code>/mv modify set spawning false Spawn</Code> — no creature spawning at all (good for void/lobby worlds).</span>],
                [<span className="text-imperium-marble">animals</span>, <span><Code>/mv modify set animals false Mine_I</Code> — disable passive mobs only.</span>],
                [<span className="text-imperium-marble">monsters</span>, <span><Code>/mv modify set monsters false Spawn</Code> — disable hostile mobs only.</span>],
                [<span className="text-imperium-marble">alias</span>, <span><Code>/mv modify set alias "&amp;6Mine V" Mine_V</Code> — the pretty name shown in /mv list and tab.</span>],
                [<span className="text-imperium-marble">currency / price</span>, <span><Code>/mv modify set price 1000 Mine_V</Code> + <Code>currency -1</Code> — charge Denarius to enter (donor-gated mines).</span>],
                [<span className="text-imperium-marble">allow-flight</span>, <span><Code>/mv modify set allow-flight true Spawn</Code> — let donors /fly here.</span>],
                [<span className="text-imperium-marble">autoheal</span>, <span><Code>/mv modify set autoheal 5 Spawn</Code> — heal players 5 HP/sec in spawn.</span>],
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Regen &amp; remove (destructive)</h4>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Backup first.</strong> <Code>/mv regen &lt;world&gt;</Code> wipes every player-built block in the world and regenerates it from the seed. There is no undo.</span>,
                <span><Code>/mv regen BuildWorld</Code> — regenerates the world. Use this to reset a creative test world, never on production mines.</span>,
                <span><Code>/mv remove &lt;world&gt;</Code> goes further: it removes the world from MV config AND deletes the world folder. Use only on worlds you are certain you want gone.</span>,
                <span>Soft option: <Code>/mv unload &lt;world&gt;</Code> removes it from memory (frees RAM) but keeps the folder; you can <Code>/mv import</Code> it later.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Import with a generator</h4>
            <p className="leading-relaxed">
              When you have a world folder on disk that MV does not know about, import it. The{' '}
              <Code>-g</Code> flag attaches a chunk generator — required for void worlds and any
              custom terrain:
            </p>
            <DataTable
              head={['Import command', 'Result']}
              monoFirstOnly={false}
              rows={[
                [<Code>/mv import oldspawn normal</Code>, 'Import oldspawn as a normal overworld.'],
                [<Code>/mv import voidarena normal -g VoidGenerator</Code>, 'Import voidarena using the void generator (no terrain).'],
                [<Code>/mv import nether_world nether</Code>, 'Import a nether environment world.'],
                [<Code>/mv import end_world end</Code>, 'Import an End environment world.'],
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">World scaling &amp; portals</h4>
            <p className="leading-relaxed">
              Scaling controls how nether-style portals translate coordinates between worlds. The
              classic nether is 8x (one block in the nether = 8 in the overworld). ImperiumMC mines
              are 1:1 — each mine is its own world with no portal scaling.
            </p>
            <Steps
              items={[
                <span>Set scaling: <Code>/mv scale set 8 nether_world</Code> and <Code>/mv scale set 1 overworld</Code>.</span>,
                <span>Check coordinates: <Code>/mv coord</Code> shows your position and the equivalent in scaled worlds (so you know where a portal will drop you).</span>,
                <span>Build a portal: with Multiverse-Portals installed, frame a portal with <Code>//wand</Code> (select the inside air), then <Code>/mvp create mine_v_portal</Code>.</span>,
                <span>Set the destination: <Code>/mvp modify set dest p:Mine_V</Code> (the <Code>p:</Code> prefix means "player spawn of that world").</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Full command reference</h4>
            <CommandTable rows={MULTIVERSE_ADV_CMDS} />
          </Category>

          {/* ─── WorldEdit (advanced) ─── */}
          <Category id="int-worldedit-adv" title="FastAsyncWorldEdit — Stacking, Schematics &amp; Brushes" icon="🧱"
            blurb="FAWE is the async block-mutation engine. Mine resets and bulk edits route through it.">
            <p className="leading-relaxed">
              ImperiumMC ships <strong>FastAsyncWorldEdit (FAWE)</strong> — the async fork of
              WorldEdit. Every mine reset, every bulk-break enchant, and every large builder edit
              runs through FAWE off the main thread, so you can paste a 10,000-block schematic
              without freezing the server. The basics (//set, //replace, //walls, //copy, //paste)
              are in the Command Reference; this section covers the power tools.
            </p>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Stack, move, rotate</h4>
            <DataTable
              head={['Command', 'Effect']}
              monoFirstOnly={false}
              rows={[
                [<Code>//stack 5</Code>, 'Repeat your selection 5 times in the direction you face (great for colonnades, walls).'],
                [<Code>//stack 3 up</Code>, 'Stack 3 upward (towers, multi-floor buildings).'],
                [<Code>//move 10 up</Code>, 'Shift every block in the selection up 10 (lifts a build).'],
                [<Code>//move 5 north</Code>, 'Slide the selection 5 blocks north.'],
                [<Code>//rotate 90</Code>, 'Rotate your clipboard 90° (must //copy first).'],
                [<Code>//flip up</Code>, 'Mirror the clipboard vertically (good for symmetrical builds).'],
                [<Code>//smooth 3</Code>, 'Smooth the terrain in the selection over 3 passes (hills, paths).'],
                [<Code>//hollow 2 stone</Code>, 'Hollow the selection leaving 2-block-thick stone walls.'],
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Undo / redo (your safety net)</h4>
            <Steps
              items={[
                <span><Code>//undo</Code> reverses your last edit. <Code>//undo 5</Code> reverses the last 5. FAWE keeps a long history per player.</span>,
                <span><Code>//redo</Code> re-applies an edit you just undid. <Code>//redo 3</Code> redoes 3.</span>,
                <span><Code>//clearhistory</Code> wipes your undo stack (frees memory). Do this only when you are certain you will not need to roll back.</span>,
                <span>For region-level grief rollbacks (not your own edits), use CoreProtect or the FAWE <Code>//inspect</Code> log if enabled — <Code>//undo</Code> only tracks your own session.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Schematics (//schem)</h4>
            <p className="leading-relaxed">
              Schematics are saved builds you can paste anywhere. The plugin&apos;s public mine
              system loads its mine shells from <Code>plugins/FastAsyncWorldEdit/schematics/</Code>{' '}
              (see <Code>mines.yml</Code>: <Code>pmine.schem</Code>, <Code>pmine100.schem</Code>,
              etc.). To save and reuse your own builds:
            </p>
            <Steps
              items={[
                <span>Select the build with <Code>//wand</Code> (or <Code>//pos1</Code>/<Code>//pos2</Code>).</span>,
                <span>Copy it: <Code>//copy</Code>. Your position when you copy becomes the paste origin — stand at a memorable corner (e.g. the front-door block).</span>,
                <span>Save: <Code>//schem save forum_arch</Code>. The file lands in <Code>plugins/FastAsyncWorldEdit/schematics/forum_arch.schem</Code>.</span>,
                <span>Load later: <Code>//schem load forum_arch</Code> puts it back in your clipboard.</span>,
                <span>Paste: walk to the new origin and <Code>//paste</Code>. Add <Code>-a</Code> to skip air blocks (so you do not overwrite existing terrain with air): <Code>//paste -a</Code>.</span>,
                <span>List / delete: <Code>//schem list</Code>, <Code>//schem delete forum_arch</Code>.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Brushes</h4>
            <p className="leading-relaxed">
              Brushes bind a shaping operation to the item in your hand — right-click terrain to
              apply. They are the fastest way to sculpt terrain or stamp repeated details:
            </p>
            <Steps
              items={[
                <span>Hold an item (a pickaxe or stick works) and bind a sphere brush: <Code>//brush sphere stone 5</Code>. Right-click the ground to stamp a 5-radius stone sphere.</span>,
                <span>Hollow version: <Code>//brush sphere -h glass 4</Code> stamps a hollow glass dome.</span>,
                <span>Cylinder: <Code>//brush cylinder -h stone 3 8</Code> stamps a hollow 3-radius 8-tall column.</span>,
                <span>Smooth brush: <Code>//brush smooth 5 3</Code> smooths terrain in a 5-radius over 3 passes — right-click bumpy ground to flatten it.</span>,
                <span>Clipboard brush: <Code>//copy</Code> a small build, then <Code>//brush clipboard</Code> to stamp it where you click (great for placing repeated decorations like statues, lamps, market stalls).</span>,
                <span>Resize on the fly: <Code>//size 8</Code> changes the brush radius without rebinding. <Code>//mat cobblestone</Code> swaps the material.</span>,
                <span>Unbind: <Code>//brush none</Code> returns the item to a normal tool.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">//gmask for ore generation</h4>
            <p className="leading-relaxed">
              A mask limits which blocks an edit can affect. <Code>//gmask</Code> (global mask)
              applies to every edit you make until you clear it. This is how you safely generate ore
              veins without overwriting existing stone:
            </p>
            <Steps
              items={[
                <span>Set a mask so you only replace stone: <Code>//gmask stone</Code>. Now <Code>//set coal_ore</Code> only changes stone blocks — dirt, grass, builds are untouched.</span>,
                <span>Carve an ore vein: select a region inside your mine fill area, <Code>//gmask stone</Code>, then <Code>//replace stone coal_ore</Code> (or use a percentage pattern: <Code>//set 70%stone,30%coal_ore</Code>).</span>,
                <span>Protect bedrock from every edit: <Code>//gmask !bedrock</Code>. Until you clear it, no edit you make can touch bedrock.</span>,
                <span>Combine masks with <Code>,</Code> (AND), <Code>|</Code> (OR), <Code>!</Code> (NOT): <Code>//gmask stone,dirt</Code> = only stone or dirt.</span>,
                <span>Clear the mask when done: <Code>//gmask</Code> with no argument resets to "everything".</span>,
              ]}
            />
            <Callout type="warn">
              Forgetting a <Code>//gmask</Code> is the classic WE mistake. If your edits suddenly do
              nothing, you probably have a leftover mask — run <Code>//gmask</Code> bare to clear it.
            </Callout>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Full command reference</h4>
            <CommandTable rows={WORLDEDIT_ADV_CMDS} />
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
        {/*  STORY NPC PLACEMENT GUIDE                                      */}
        {/* -------------------------------------------------------------- */}
        <section id="story-npcs" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="font-display text-3xl font-bold text-imperium-gold border-l-4 border-imperium-gold pl-4">
            📖 Story NPC Placement Guide
          </h2>
          <p className="text-imperium-muted leading-relaxed">
            The story system pairs <Code>story.yml</Code> (chapter progression — what the player must
            DO) with <Code>npc_interactions.yml</Code> (48 authored NPCs — what the player HEARS).
            The 48 NPCs are grouped into eight narrative factions. Each NPC has a canonical role,
            suggested placement, and a recommended skin. This guide is the staff blueprint: place
            them all, link each to its story chapter, and the saga plays itself.
          </p>

          <Callout type="info">
            All dialogue, roles, and groupings below are sourced verbatim from{' '}
            <Code>npc_interactions.yml</Code>. The match key is the NPC&apos;s color-stripped name —
            so the <Code>display_name</Code> in the YAML must equal the name you give the NPC via{' '}
            <Code>/npcadmin create</Code>. See the Citizens section above for the matching contract.
          </Callout>

          {/* ─── Chapter walkthrough ─── */}
          <Category id="story-chapters" title="Chapter-by-Chapter Walkthrough" icon="📜" defaultOpen
            blurb="How story.yml chapters map to NPCs and where they live in the world.">
            <p className="leading-relaxed">
              <Code>story.yml</Code> currently defines three authored chapters (with hooks for IV+ in
              the Roman-rise arc). Each chapter unlocks at a rank gate and is anchored by one or two
              NPCs. Place the anchor NPC where players naturally pass at that rank.
            </p>

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Chapter I — Arrival (rank I)</h4>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Objective:</strong> Break 100 blocks. Reward: 500 Denarius. This is the tutorial chapter — every new player hits it on first mine run.</span>,
                <span><strong className="text-imperium-marble">Anchor NPC:</strong> <Code>Titus</Code> (Dockworker). Place him at the spawn docks where players land off the boat. He is the first NPC every player meets — his dialog greets them and points at <Code>/mines</Code>.</span>,
                <span><strong className="text-imperium-marble">Supporting NPCs near spawn:</strong> <Code>Marcus</Code> (dockworker, economy basics — /sellall, /bank), <Code>Lucia</Code> (fishwife, gossip — envoys, KOTH), <Code>Gaius</Code> (beggar, hidden features — crates, cursed enchants). Cluster these four around the spawn plaza so a new player can talk to all of them within 30 seconds of joining.</span>,
                <span><strong className="text-imperium-marble">Link:</strong> <Code>/npcadmin setstory titus arrival</Code> (the chapter id in story.yml is <Code>arrival</Code>).</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Chapter II — A Strong Back (rank II)</h4>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Objectives:</strong> Reach rank II AND hold 32 cobblestone at once. Reward: 25 Auctoritas. Introduces multi-objective chapters (rank + item collect).</span>,
                <span><strong className="text-imperium-marble">Anchor NPC:</strong> <Code>Rufus</Code> (Centurion). Place him at the Forum recruitment desk. His dialog references watching the player work and gates PvP mines (rank II + 1 hour playtime).</span>,
                <span><strong className="text-imperium-marble">Supporting NPCs at the Forum:</strong> <Code>Cicero</Code> (orator, /story hook), <Code>Cato</Code> (censor, /balance & /season), <Code>Octavian</Code> (consul, endgame prestige tease). Place these around the Forum rostrum.</span>,
                <span><strong className="text-imperium-marble">Link:</strong> <Code>/npcadmin setstory rufus strong_back</Code>.</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Chapter III — The Choice (rank V)</h4>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Objective:</strong> Reach rank V. Reward: 5 Civitas. This is the faction-choice chapter (Imperial, Republican, Underclass, Merchant) — the end of Act One.</span>,
                <span><strong className="text-imperium-marble">Anchor NPCs:</strong> The four faction recruiters. <Code>Maximus</Code> (legion commander, Imperial), <Code>Aurelius</Code> (senator, Republican), <Code>Catiline</Code> (conspirator, Underworld), <Code>Apicius</Code> (merchant, Merchant). Place each in their faction hall so the player walks among them before choosing.</span>,
                <span><strong className="text-imperium-marble">Link:</strong> <Code>/npcadmin setstory maximus the_choice</Code>, <Code>... aurelius the_choice</Code>, etc. (the chapter id is <Code>the_choice</Code>).</span>,
              ]}
            />

            <h4 className="font-display text-lg font-bold text-imperium-marble pt-2">Chapter IV+ — Proving Grounds (rank VI+)</h4>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Objectives (Chapter IV):</strong> Break 5,000 blocks AND deliver 64 iron ore. Reward scales with progress.</span>,
                <span><strong className="text-imperium-marble">Anchors:</strong> The merchant/military NPCs that teach mid-game loops: <Code>Gallus</Code> (smith, pickaxe enchants), <Code>Livia</Code> (alchemist, professions), <Code>Petronius</Code> (auctioneer, /ah), <Code>Cassius</Code> (combat mentor, /abilities), <Code>Brutus</Code> &amp; <Code>Flaccus</Code> (daily quests, boosters, battle pass).</span>,
                <span><strong className="text-imperium-marble">Mars&apos; Blessing arc (rank 14):</strong> <Code>Mars</Code> (God of War). Place him in the Mars temple or Mine XIV (Camp of Mars). Dialog explicitly cites <Code>rank 14</Code> for the blessing chapter.</span>,
                <span><strong className="text-imperium-marble">Venus&apos; Gift (rank 60):</strong> <Code>Venus</Code>, garden shrine. <strong className="text-imperium-marble">Athena&apos;s Wisdom (rank 85):</strong> <Code>Minerva</Code>, library sanctum. <strong className="text-imperium-marble">Apollo&apos;s Prophecy (90,000 blocks):</strong> <Code>Apollo</Code>, sun temple. <strong className="text-imperium-marble">Apotheosis arc (rank 90+):</strong> <Code>Jupiter</Code>, Olympus sanctum.</span>,
                <span><strong className="text-imperium-marble">Descent into Hades (Chapter XXVI+):</strong> <Code>Pluto</Code> at the underworld portal. <Code>Theseus</Code> &amp; <Code>Daedalus</Code> at the labyrinth dungeon entrance as advisors.</span>,
              ]}
            />

            <Callout type="warn">
              The exact chapter ids in your <Code>story.yml</Code> are <Code>arrival</Code>,{' '}
              <Code>strong_back</Code>, <Code>the_choice</Code>, <Code>proving_grounds</Code>, and so
              on. Always run <Code>/npcadmin setstory</Code> with the literal key from the YAML — the
              command rejects unknown chapter ids.
            </Callout>
          </Category>

          {/* ─── Full 48-NPC roster ─── */}
          <Category id="story-npc-roster" title="All 48 Story NPCs — Placement &amp; Skins" icon="🎭"
            blurb="Every NPC in npc_interactions.yml with its faction, where to place it, and a suggested skin.">
            <p className="leading-relaxed">
              The roster is grouped by the eight narrative factions defined in the YAML comments.
              Place them in clusters by faction — Common Folk at spawn, Military at the barracks,
              Gods in their themed sanctums. The skin column is a suggested Minecraft username; use{' '}
              <Code>/npcadmin create &lt;id&gt; &lt;skin&gt;</Code> or{' '}
              <Code>/npcadmin setskin &lt;id&gt; &lt;skin&gt;</Code>.
            </p>

            <DataTable
              head={['NPC', 'Role', 'Faction', 'Placement', 'Skin']}
              monoFirstOnly={false}
              rows={STORY_NPCS.map((npc) => [
                <span className="text-imperium-marble font-semibold">{npc.name}</span>,
                <span>{npc.role}</span>,
                <FactionBadge>{npc.faction}</FactionBadge>,
                <span>{npc.placement}</span>,
                <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">{npc.skin}</code>,
              ])}
            />

            <Callout type="info">
              <strong>Naming convention for placement ids:</strong> use the lowercase NPC name with
              underscores for spaces (e.g. <Code>titus</Code>, <Code>pontifex_maximus</Code>,{' '}
              <Code>the_sibyl</Code>). This matches the keys in <Code>npc_interactions.yml</Code> and
              makes <Code>/npcadmin list</Code> readable. The Citizens NPC name must equal the{' '}
              <Code>display_name</Code> (color-stripped) for the dialogue to match.
            </Callout>
          </Category>

          {/* ─── Placement checklist ─── */}
          <Category id="story-placement-checklist" title="Placement Checklist (do these in order)" icon="✅">
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Build the spawn docks.</strong> Place <Code>Titus</Code>, <Code>Marcus</Code>, <Code>Lucia</Code>, <Code>Gaius</Code> in a tight cluster. These are the 4 NPCs every new player sees in their first 60 seconds.</span>,
                <span><strong className="text-imperium-marble">Build the Forum.</strong> Place <Code>Rufus</Code>, <Code>Cicero</Code>, <Code>Cato</Code>, <Code>Octavian</Code>, <Code>Aurelius</Code> around the central rostrum.</span>,
                <span><strong className="text-imperium-marble">Build the barracks.</strong> Place <Code>Cassius</Code>, <Code>Brutus</Code>, <Code>Flaccus</Code>, <Code>Maximus</Code>, <Code>Sextus</Code> in the legion training yard.</span>,
                <span><strong className="text-imperium-marble">Build the bazaar.</strong> Place <Code>Apicius</Code>, <Code>Gallus</Code>, <Code>Livia</Code>, <Code>Petronius</Code> at their respective stalls.</span>,
                <span><strong className="text-imperium-marble">Build the temple district.</strong> Place <Code>Pontifex Maximus</Code>, <Code>Aquila</Code>, <Code>Marcellus</Code>, <Code>Tiberius</Code> at the Pantheon and shrines.</span>,
                <span><strong className="text-imperium-marble">Build the Colosseum.</strong> Place <Code>Spartacus</Code>, <Code>Flamma</Code>, <Code>Crassus</Code> at the arena entrance and gladiator school.</span>,
                <span><strong className="text-imperium-marble">Build the libraries &amp; back-alleys.</strong> Place <Code>Pliny</Code>, <Code>Vitruvius</Code>, <Code>Sibyl</Code> in the scholarly district; <Code>Catiline</Code> and <Code>Spiculus</Code> in a hidden underworld alley.</span>,
                <span><strong className="text-imperium-marble">Build the mythological garden.</strong> Place <Code>Hercules</Code>, <Code>Orpheus</Code>, <Code>Theseus</Code>, <Code>Daedalus</Code> near the statue garden and dungeon entrances.</span>,
                <span><strong className="text-imperium-marble">Build the god sanctums.</strong> Place the 13 gods (<Code>Jupiter</Code> through <Code>Vesta</Code>) in their rank-gated temples. These are late-game — players reach them at rank 14 (Mars) up to rank 90+ (Jupiter, Apotheosis).</span>,
                <span><strong className="text-imperium-marble">Link the anchors.</strong> Run <Code>/npcadmin setstory</Code> for each chapter-anchor NPC (Titus→arrival, Rufus→strong_back, the four faction recruiters→the_choice, etc.).</span>,
                <span><strong className="text-imperium-marble">Reload &amp; test.</strong> <Code>/npcadmin reload</Code>, then walk the route as a test account: spawn → Forum → barracks → bazaar. Right-click every NPC and confirm dialogue plays.</span>,
              ]}
            />
            <Callout type="warn">
              The dialogue match is on color-stripped name. If you spawn an NPC as{' '}
              <Code>&lt;gold&gt;Titus</Code>, the service sees <Code>titus</Code> and matches. If you
              spawn it as <Code>Titus the Dockworker</Code>, no match — silent right-click. Keep NPC
              names identical to the <Code>display_name</Code> field.
            </Callout>
          </Category>
        </section>

        {/* -------------------------------------------------------------- */}
        {/*  TASKS FOR STAFF                                                */}
        {/* -------------------------------------------------------------- */}
        <section id="tasks" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="font-display text-3xl font-bold text-imperium-gold border-l-4 border-imperium-gold pl-4">
            ✅ Tasks for Staff
          </h2>
          <p className="text-imperium-muted leading-relaxed">
            Actionable, ordered checklists for the recurring setup tasks. Each one is a complete
            runbook: do the steps in order, tick them off, and the system is configured. These are
            the tasks that come up every wipe, every content drop, and every on-call shift.
          </p>

          {/* ─── Task: spawn area ─── */}
          <Category id="task-spawn" title="Task: Set Up the Spawn Area" icon="🏛️" defaultOpen
            blurb="The first 60 seconds of every player's session. Get this right or they leave.">
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Pick the spawn world.</strong> Create or import it: <Code>/mv create spawn normal</Code> (or <Code>/mv import spawn normal</Code> if the build exists). Set it as the server default in <Code>server.properties</Code> (<Code>level-name=spawn</Code>) or use Multiverse&apos;s <Code>/mv setspawn</Code>.</span>,
                <span><strong className="text-imperium-marble">Build the docks + Forum shell.</strong> Use WorldEdit/FAWE for the big shapes (see the WorldEdit tutorials). Save the build as a schematic so a future wipe is one <Code>//paste</Code>: <Code>//schem save spawn_v1</Code>.</span>,
                <span><strong className="text-imperium-marble">Set the exact spawn point.</strong> Stand where players should land and run <Code>/mv setspawn</Code> (and the plugin&apos;s own <Code>/setspawn</Code> if you use it — permission <Code>imperiummc.warp.admin</Code>).</span>,
                <span><strong className="text-imperium-marble">Protect it with WorldGuard.</strong> Select the plaza + buffer (<Code>//wand</Code>, <Code>//expand vert</Code>, <Code>//expand 30</Code> each direction), <Code>/rg define spawn</Code>, then lock it down: <Code>/rg flag spawn build deny</Code>, <Code>/rg flag spawn pvp deny</Code>, <Code>/rg flag spawn mob-spawning deny</Code>, <Code>/rg flag spawn tnt deny</Code>, <Code>/rg flag spawn interact allow</Code>, <Code>/rg setpriority spawn 100</Code>. See the WorldGuard tutorial for the full recipe.</span>,
                <span><strong className="text-imperium-marble">Place the 4 tutorial NPCs.</strong> <Code>Titus</Code>, <Code>Marcus</Code>, <Code>Lucia</Code>, <Code>Gaius</Code> — see the Story NPC guide. Link Titus to the arrival chapter.</span>,
                <span><strong className="text-imperium-marble">Add information holograms.</strong> <Code>/holo multiline welcome &lt;gold&gt;&lt;bold&gt;ImperiumMC | &lt;white&gt;/mines to start | &lt;white&gt;/story for your saga</Code>. Add a rules hologram and a /vote hologram near spawn.</span>,
                <span><strong className="text-imperium-marble">Place the starter crates.</strong> <Code>/crate place vote</Code>, <Code>/crate place basic</Code> on prominent pedestals. See the crate task for the full crate-placement runbook.</span>,
                <span><strong className="text-imperium-marble">Set the per-world properties.</strong> <Code>/mv modify set gamemode survival spawn</Code>, <Code>/mv modify set pvp false spawn</Code>, <Code>/mv modify set difficulty peaceful spawn</Code>, <Code>/mv modify set spawning false spawn</Code>.</span>,
                <span><strong className="text-imperium-marble">Walk the new-player path.</strong> Make a fresh alt account, join, and walk the route: spawn → Titus → mines → back. Time it. If it takes more than 90 seconds to reach a mine, move the mine warp closer.</span>,
              ]}
            />
          </Category>

          {/* ─── Task: crates ─── */}
          <Category id="task-crates" title="Task: Create &amp; Place All Crates" icon="🎁"
            blurb="41 crates ship in crates.yml. Place the player-facing ones; tune the rest.">
            <p className="leading-relaxed">
              <Code>crates.yml</Code> ships 41 crates across 7 tiers (common → godly) plus themed,
              seasonal, faction, event, achievement, monthly, and vote crates. The 7 tier crates
              (<Code>basic</Code>, <Code>uncommon</Code>, <Code>rare</Code>, <Code>epic</Code>,{' '}
              <Code>legendary</Code>, <Code>mythic</Code>, <Code>godly</Code>) and the{' '}
              <Code>vote</Code> crate are the ones players see at spawn. The rest are reward-pool
              sources (given out by quests, events, achievements).
            </p>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Audit the shipped crates.</strong> <Code>/crate list</Code> shows every crate with id, tier, reward count, and enabled status. Confirm the 7 tier crates + <Code>vote</Code> are enabled.</span>,
                <span><strong className="text-imperium-marble">Build the crate pedestals.</strong> Place 8 pedestals in a row at spawn (one per visible crate). Use WorldEdit to copy one pedestal 8 times: build one, <Code>//copy</Code>, then <Code>//stack 7</Code> facing the row direction.</span>,
                <span><strong className="text-imperium-marble">Place each crate.</strong> Stand looking at each pedestal top (within 5 blocks) and run <Code>/crate place basic</Code>, <Code>/crate place uncommon</Code>, <Code>/crate place rare</Code>, <Code>/crate place epic</Code>, <Code>/crate place legendary</Code>, <Code>/crate place mythic</Code>, <Code>/crate place godly</Code>, <Code>/crate place vote</Code>.</span>,
                <span><strong className="text-imperium-marble">Label each with a hologram.</strong> <Code>/holo create basic_label &lt;gray&gt;Plebeian&apos;s Chest</Code>, etc. Use the tier color from crates.yml for consistency.</span>,
                <span><strong className="text-imperium-marble">Tune weights.</strong> Open each editor (<Code>/crate edit &lt;id&gt;</Code>) and confirm reward weights produce the intended rarity. Use <Code>/crate odds &lt;id&gt;</Code> to see the effective drop rates.</span>,
                <span><strong className="text-imperium-marble">Set the pity timer.</strong> The whole-file <Code>pity:</Code> block in crates.yml forces a rare-tier reward after N opens without one. Tune <Code>rare-weight-percentile</Code> to control what counts as "rare".</span>,
                <span><strong className="text-imperium-marble">Wire key sources.</strong> Keys should come from gameplay: voting (<Code>/crate give &lt;player&gt; vote 1</Code> on vote event), mining milestones, bosses, and the /voteshop. Configure the reward sources in their respective yml files (vote sites in the Votifier config, etc.).</span>,
                <span><strong className="text-imperium-marble">Test end-to-end.</strong> <Code>/crate give &lt;yourname&gt; legendary 1</Code>, right-click the legendary crate, confirm the animation plays and a reward lands. Check <Code>/crate stats legendary</Code> afterward — the open should be logged.</span>,
                <span><strong className="text-imperium-marble">Reload after any hand-edit.</strong> If you edit crates.yml directly, <Code>/crate reload</Code> to apply. The editor GUI saves automatically.</span>,
              ]}
            />
            <Callout type="info">
              The tier list is <Code>common</Code>, <Code>uncommon</Code>, <Code>rare</Code>,{' '}
              <Code>epic</Code>, <Code>legendary</Code>, <Code>mythic</Code>, <Code>godly</Code>.
              Animations: <Code>SPIN</Code> (3-reel), <Code>ROTATE</Code> (5-reel),{' '}
              <Code>CSGO</Code> (horizontal scroll), <Code>MATRIX</Code> (54-slot). All from the
              crates.yml header.
            </Callout>
          </Category>

          {/* ─── Task: mines ─── */}
          <Category id="task-mines" title="Task: Configure the First 10 Public Mines" icon="⛏️"
            blurb="public_mines.yml ships 100 mines. I-X are the rank-1-to-10 progression.">
            <p className="leading-relaxed">
              <Code>public_mines.yml</Code> ships 100 mine definitions (numerals I through C). Mines
              I-X are the rank-1-to-10 progression every player walks through; XI+ are endgame
              (unlock at rank 10+, scale into prestige territory). Each mine auto-creates its own
              world (<Code>Mine_I</Code>, <Code>Mine_II</Code>, ...) and two WorldGuard regions
              (<Code>pmine_&lt;id&gt;_protected</Code> and <Code>pmine_&lt;id&gt;_minable</Code>).
              The first 10 are:
            </p>
            <DataTable
              head={['#', 'Name', 'Theme', 'Unlock', 'World']}
              monoFirstOnly={false}
              rows={[
                [<span className="text-imperium-gold font-bold">I</span>, <span className="text-imperium-marble">Quarry of the Founders</span>, 'Tutorial stone + coal quarry.', 'rank 1', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_I</code>],
                [<span className="text-imperium-gold font-bold">II</span>, <span className="text-imperium-marble">Catacombs of the Damned</span>, 'Ossuary dig — andesite, iron veins.', 'rank 2', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_II</code>],
                [<span className="text-imperium-gold font-bold">III</span>, <span className="text-imperium-marble">Aqueduct Excavation</span>, 'Granite bedrock, iron + copper.', 'rank 3', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_III</code>],
                [<span className="text-imperium-gold font-bold">IV</span>, <span className="text-imperium-marble">Diorite Cistern Dig</span>, 'Pale diorite, copper-streaked.', 'rank 4', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_IV</code>],
                [<span className="text-imperium-gold font-bold">V</span>, <span className="text-imperium-marble">Salinae Salt Mine</span>, 'Rock-salt excavation, redstone.', 'rank 5', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_V</code>],
                [<span className="text-imperium-gold font-bold">VI</span>, <span className="text-imperium-marble">Marmor Marble Quarry</span>, 'Marble quarry.', 'rank 6', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_VI</code>],
                [<span className="text-imperium-gold font-bold">VII</span>, <span className="text-imperium-marble">Vesuvian Forge Pit</span>, 'Volcanic forge pit.', 'rank 7', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_VII</code>],
                [<span className="text-imperium-gold font-bold">VIII</span>, <span className="text-imperium-marble">Argentum Deep Vault</span>, 'Silver deep vault.', 'rank 8', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_VIII</code>],
                [<span className="text-imperium-gold font-bold">IX</span>, <span className="text-imperium-marble">Plutonis Underworld Shaft</span>, 'Underworld shaft, richer ores.', 'rank 9', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_IX</code>],
                [<span className="text-imperium-gold font-bold">X</span>, <span className="text-imperium-marble">Elysium Grand Vein</span>, 'Endgame grand vein.', 'rank 10', <code className="font-mono text-[12px] text-imperium-gold bg-imperium-black/60 px-1.5 py-0.5 rounded">Mine_X</code>],
              ]}
            />
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Verify the worlds exist.</strong> <Code>/mv list</Code> should show <Code>Mine_I</Code> through <Code>Mine_X</Code>. If any are missing, the void generator failed to provision them — check console at Phase 4 (mine load) for errors.</span>,
                <span><strong className="text-imperium-marble">Teleport into each and inspect.</strong> <Code>/mines tp I</Code>, <Code>/mines tp II</Code>, ... <Code>/mines tp X</Code>. Confirm the ore body filled correctly, the protected lobby is walkable, and the spawn point is safe (not inside a block).</span>,
                <span><strong className="text-imperium-marble">Force a reset on each to verify the regen path.</strong> <Code>/mines admin reset I</Code> ... <Code>/mines admin reset X</Code>. Each should refill to 100% via FAWE async. Watch <Code>/performance</Code> for backlog.</span>,
                <span><strong className="text-imperium-marble">Confirm the WorldGuard regions.</strong> <Code>/rg list</Code> inside <Code>Mine_I</Code> should show <Code>pmine_1_protected</Code> and <Code>pmine_1_minable</Code>. Do not edit these by hand — the plugin owns them.</span>,
                <span><strong className="text-imperium-marble">Verify block values.</strong> <Code>mines.yml</Code> defines sell values per material. Break blocks in each mine, run <Code>/sellall</Code>, confirm the payout matches the table. Tune values in <Code>mines.yml</Code> and restart if pricing is off.</span>,
                <span><strong className="text-imperium-marble">Tune reset thresholds.</strong> Each mine has <Code>depletion_threshold_pct</Code> (auto-reset when X% mined) and <Code>timed_fallback_minutes</Code> (force reset after N minutes). Defaults are in <Code>public_mines.yml</Code> (e.g. Mine I: 60% / 120 min). Adjust per mine if resets feel too slow or too fast.</span>,
                <span><strong className="text-imperium-marble">Wire the /mines menu.</strong> <Code>/mines</Code> opens the PublicMineMenuGUI. Confirm every mine I-X appears, shows its unlock rank, and teleports correctly when clicked.</span>,
                <span><strong className="text-imperium-marble">Set up the PvP mine (Mine V).</strong> If Mine V is the PvP mine, force-enable PvP in its world: <Code>/mv modify set pvp true Mine_V</Code>. Confirm the WorldGuard <Code>pmine_5_minable</Code> region allows <Code>pvp allow</Code> and <Code>build allow</Code>.</span>,
                <span><strong className="text-imperium-marble">Set up warp NPCs/holograms.</strong> Place a hologram at each mine lobby entrance: <Code>/holo create mine_I_label &lt;gold&gt;&lt;bold&gt;Mine I | &lt;white&gt;Quarry of the Founders | &lt;aqua&gt;Unlock: Rank I</Code>.</span>,
                <span><strong className="text-imperium-marble">Stress test.</strong> <Code>/loadtest</Code> fires real BlockBreakEvents through the mine → economy hot path. Run it inside a mine and watch <Code>/performance</Code> — TPS should stay above 19.5.</span>,
              ]}
            />
            <Callout type="warn">
              Mine resets go through FAWE async. Never stack overlapping{' '}
              <Code>/mines admin regen</Code> calls on the same mine — wait for the background job to
              finish (the console prints a completion line) before triggering another.
            </Callout>
          </Category>

          {/* ─── Task: NPC story line ─── */}
          <Category id="task-npc-story" title="Task: Set Up the NPC Story Line" icon="📖"
            blurb="Place all 48 NPCs, link anchors to chapters, walk the route.">
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Confirm Citizens is installed.</strong> <Code>/citizens</Code> should respond. If not, drop Citizens.jar into <Code>plugins/</Code> and restart — ImperiumMC lists it as a soft dependency.</span>,
                <span><strong className="text-imperium-marble">Build the eight placement zones.</strong> Spawn docks (Common Folk), Forum (Politicians + Rufus), barracks (Military), bazaar (Merchants), temple district (Priests), Colosseum (Arena), scholarly district + underworld alley (Scholars + Criminals), mythological garden (Mythological), god sanctums (Gods — rank-gated). See the Story NPC guide for which NPC goes where.</span>,
                <span><strong className="text-imperium-marble">Spawn the Common Folk cluster first.</strong> These are the tutorial-critical NPCs. <Code>/npcadmin create titus mstudboy</Code> at the spawn dock, then <Code>/npcadmin setstory titus arrival</Code>. Repeat for Marcus, Lucia, Gaius.</span>,
                <span><strong className="text-imperium-marble">Spawn the Forum cluster.</strong> <Code>/npcadmin create rufus Technoblade</Code> at the recruitment desk, <Code>/npcadmin setstory rufus strong_back</Code>. Then Cicero, Cato, Octavian, Aurelius.</span>,
                <span><strong className="text-imperium-marble">Spawn the faction recruiters.</strong> Maximus, Aurelius (already placed), Catiline, Apicius — link each to <Code>the_choice</Code>.</span>,
                <span><strong className="text-imperium-marble">Spawn the remaining 36 NPCs.</strong> Work faction by faction (Military → Merchants → Priests → Arena → Scholars → Underworld → Mythological → Gods). Use the roster table in the Story NPC guide for placement and skins.</span>,
                <span><strong className="text-imperium-marble">Verify dialogue on every NPC.</strong> Right-click each one. If an NPC is silent, its name does not match a <Code>display_name</Code> in <Code>npc_interactions.yml</Code> — rename it.</span>,
                <span><strong className="text-imperium-marble">Reload placements.</strong> After any <Code>npc_placements.yml</Code> hand-edit: <Code>/npcadmin reload</Code>. Confirm the count: <Code>/npcadmin list</Code> should show 48.</span>,
                <span><strong className="text-imperium-marble">Walk the full new-player route.</strong> Fresh alt account: spawn → Titus (arrival chapter fires) → mine → rank up → Rufus (strong_back chapter fires) → rank V → faction recruiters (the_choice fires). Each chapter should advance <Code>/story</Code>.</span>,
              ]}
            />
          </Category>

          {/* ─── Task: holograms ─── */}
          <Category id="task-holograms" title="Task: Configure Holograms" icon="✨"
            blurb="Welcome text, mine labels, crate labels, rules, leaderboards.">
            <p className="leading-relaxed">
              ImperiumMC&apos;s hologram system (<Code>/holo</Code>, alias <Code>/hologram</Code>)
              supports MiniMessage tags for color and style. Holograms auto-save and persist across
              restarts. Use them for: spawn welcome, rules, mine labels, crate labels, /vote, and
              /shop pointers.
            </p>
            <Steps
              items={[
                <span><strong className="text-imperium-marble">Spawn welcome hologram.</strong> Stand at the spawn arrival point. <Code>/holo multiline welcome &lt;gold&gt;&lt;bold&gt;IMPERIUMMC | &lt;white&gt;A Roman Prison Saga | &lt;aqua&gt;/mines to begin | &lt;yellow&gt;/story for your saga</Code>. It spawns 2 blocks above your head.</span>,
                <span><strong className="text-imperium-marble">Rules hologram.</strong> Near the spawn exit: <Code>/holo multiline rules &lt;dark_red&gt;&lt;bold&gt;SERVER RULES | &lt;white&gt;1. Be kind. | &lt;white&gt;2. No hacking. | &lt;white&gt;3. No exploits. | &lt;white&gt;4. /help for help</Code>.</span>,
                <span><strong className="text-imperium-marble">Vote hologram.</strong> By the vote crates: <Code>/holo create vote_label &lt;gold&gt;&lt;bold&gt;VOTE FOR REWARDS | &lt;white&gt;Type /vote</Code>.</span>,
                <span><strong className="text-imperium-marble">Mine labels.</strong> At each mine lobby (I-X): <Code>/holo create mine_I_label &lt;gold&gt;&lt;bold&gt;Mine I | &lt;white&gt;Quarry of the Founders | &lt;aqua&gt;Unlock: Rank I</Code>. Repeat per mine.</span>,
                <span><strong className="text-imperium-marble">Crate labels.</strong> Above each placed crate: <Code>/holo create basic_label &lt;gray&gt;Plebeian&apos;s Chest</Code>, etc. Use the tier color from <Code>crates.yml</Code>.</span>,
                <span><strong className="text-imperium-marble">Leaderboard holograms (optional).</strong> ImperiumMC holograms are static text — for a live leaderboard you need PlaceholderAPI integration. Set the text with PAPI tokens (e.g. <Code>&lt;gold&gt;Top Legion: %imperiummc_legion_top_1_name%</Code>) and a compatible hologram-extension plugin to refresh them. The base <Code>/holo</Code> command renders the placeholder once at creation.</span>,
                <span><strong className="text-imperium-marble">Verify &amp; save.</strong> <Code>/holo list</Code> shows every hologram with its first line. <Code>/holo near 30</Code> finds ones around you. <Code>/holo save</Code> forces a flush (though saves are automatic).</span>,
                <span><strong className="text-imperium-marble">Use MiniMessage tags.</strong> Color: <Code>&lt;gold&gt;</Code>, <Code>&lt;red&gt;</Code>, <Code>&lt;aqua&gt;</Code>. Style: <Code>&lt;bold&gt;</Code>, <Code>&lt;italic&gt;</Code>, <Code>&lt;underlined&gt;</Code>. Gradients: <Code>&lt;gradient:gold:red&gt;text&lt;/gradient&gt;</Code>. Never use legacy <Code>&amp;</Code> codes or section signs.</span>,
              ]}
            />
            <Callout type="info">
              Holograms are part of ImperiumMC itself (not a separate plugin) — they work without
              HolographicDisplays or DecentHolograms. The trade-off: text is static unless a PAPI
              refresh extension is installed. For live-updating boards, pair it with such an
              extension.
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
