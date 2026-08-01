import {
  Swords,
  Scroll,
  Landmark,
  Handshake,
  Hammer,
  Scale,
  Crown,
  Sparkles,
  Gift,
  Tag,
  Shield,
  Trophy,
  Coins,
  Pickaxe,
  Skull,
  Map,
  Zap,
  Palette,
  Users,
  User,
  Link2,
  CreditCard,
  HelpCircle,
  MessageSquare,
  Mail,
  TrendingUp,
  Store,
  Lock,
  Check,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Package,
  LogIn,
  Star,
  Clock,
  Settings,
  Fish,
  Crosshair,
  ShieldCheck,
  Megaphone,
  RefreshCw,
  Search,
  Activity,
  UserCog,
  Ban,
  VolumeX,
  AlertOctagon,
  LogOut,
  type LucideIcon,
} from 'lucide-react';

/**
 * Icon — the single Lucide-based icon system (design system §5). Maps semantic
 * Roman-themed keys to Lucide line-icons so data stays serializable (RSC-safe)
 * while the UI renders crisp, platform-identical vectors instead of emoji.
 *
 * To add an icon: pick a Lucide component, add it to the map, and use the key in
 * a feature grid / stat tile. Keep the set curated — no duplicate concepts.
 */
export const ICONS = {
  // Combat / progression
  swords: Swords,
  hammer: Hammer,
  scale: Scale,
  crown: Crown,
  pickaxe: Pickaxe,
  skull: Skull,
  trophy: Trophy,
  // Civic / social
  landmark: Landmark,
  handshake: Handshake,
  scroll: Scroll,
  users: Users,
  user: User,
  shield: Shield,
  // Economy / store
  coins: Coins,
  store: Store,
  'trending-up': TrendingUp,
  gift: Gift,
  // Cosmetics / content
  sparkles: Sparkles,
  palette: Palette,
  map: Map,
  zap: Zap,
  star: Star,
  tag: Tag,
  // Account / support
  link: Link2,
  login: LogIn,
  'credit-card': CreditCard,
  help: HelpCircle,
  message: MessageSquare,
  mail: Mail,
  // UI affordances
  package: Package,
  lock: Lock,
  check: Check,
  alert: AlertTriangle,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  clock: Clock,
  settings: Settings,
  fish: Fish,
  crosshair: Crosshair,
  // Admin / moderation
  'shield-check': ShieldCheck,
  megaphone: Megaphone,
  reload: RefreshCw,
  search: Search,
  activity: Activity,
  'user-cog': UserCog,
  ban: Ban,
  mute: VolumeX,
  'alert-octagon': AlertOctagon,
  'log-out': LogOut,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 20,
  className,
  strokeWidth = 1.75,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = ICONS[name];
  if (!Cmp) return null;
  return <Cmp size={size} className={className} strokeWidth={strokeWidth} aria-hidden />;
}
