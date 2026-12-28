import {
  Activity, Archive, Bell, BadgeCheck, BarChart3, Bot, Boxes, Brain, Bug, Building2, Cable, Calendar, Check,
  Clipboard, ClipboardCheck, Clock, Cloud, Code2, Database, DatabaseBackup, Eraser, Eye, FileText, Filter, Flag,
  Globe, GraduationCap, Hammer, Hand, Handshake, Headset, KeyRound, Laptop, Layers, LayoutTemplate, LifeBuoy, List,
  ListChecks, Lock, Mail, Map, MapPin, MessageSquare, Microscope, Minimize2, Monitor, Network, Package, Plug, Printer,
  Radar, Receipt, Recycle, RefreshCw, RotateCcw, Router, Ruler, Scale, Scan, Scissors, Search, Server, Settings, Shield,
  ShieldCheck, ShoppingCart, Siren, SlidersHorizontal, Tag, Target, Ticket, Timer, Truck, Undo2, UserCheck, UserPlus,
  Users, Wallet, Webhook, Wifi, Workflow, Wrench, Zap, BookOpen, ScrollText, type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  activity: Activity, archive: Archive, bell: Bell, "badge-check": BadgeCheck, "bar-chart": BarChart3, bot: Bot,
  boxes: Boxes, brain: Brain, bug: Bug, building: Building2, cable: Cable, calendar: Calendar, check: Check,
  clipboard: Clipboard, "clipboard-check": ClipboardCheck, clock: Clock, cloud: Cloud, code: Code2, database: Database,
  "database-backup": DatabaseBackup, eraser: Eraser, eye: Eye, "file-text": FileText, filter: Filter, flag: Flag,
  globe: Globe, "graduation-cap": GraduationCap, hammer: Hammer, hand: Hand, handshake: Handshake, headset: Headset,
  key: KeyRound, laptop: Laptop, layers: Layers, layout: LayoutTemplate, "life-buoy": LifeBuoy, list: List,
  "list-checks": ListChecks, lock: Lock, mail: Mail, map: Map, "map-pin": MapPin, message: MessageSquare,
  microscope: Microscope, minimize: Minimize2, monitor: Monitor, network: Network, package: Package, plug: Plug,
  printer: Printer, radar: Radar, receipt: Receipt, recycle: Recycle, refresh: RefreshCw, rotate: RotateCcw,
  router: Router, ruler: Ruler, scale: Scale, scan: Scan, scissors: Scissors, search: Search, server: Server,
  settings: Settings, shield: Shield, "shield-check": ShieldCheck, "shopping-cart": ShoppingCart, siren: Siren,
  sliders: SlidersHorizontal, tag: Tag, target: Target, ticket: Ticket, timer: Timer, truck: Truck, undo: Undo2,
  "user-check": UserCheck, "user-plus": UserPlus, users: Users, wallet: Wallet, webhook: Webhook, wifi: Wifi,
  workflow: Workflow, wrench: Wrench, zap: Zap, book: BookOpen, scroll: ScrollText,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = MAP[name] ?? Boxes;
  return <C className={className} />;
}
