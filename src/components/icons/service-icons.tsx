import {
  Baby,
  CalendarHeart,
  Flower2,
  HandHeart,
  HeartPulse,
  Leaf,
  Microscope,
  Ribbon,
  ScanLine,
  ShieldCheck,
  Sprout,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export const serviceIcons = {
  stethoscope: Stethoscope,
  baby: Baby,
  heartPulse: HeartPulse,
  scan: ScanLine,
  shield: ShieldCheck,
  calendar: CalendarHeart,
  flower: Flower2,
  leaf: Leaf,
  sprout: Sprout,
  microscope: Microscope,
  ribbon: Ribbon,
  handHeart: HandHeart,
} satisfies Record<string, LucideIcon>;

export type ServiceIconName = keyof typeof serviceIcons;
