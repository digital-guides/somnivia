import {
  Activity,
  Brain,
  Moon,
  RotateCcw,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "../data/somnivia";

const icons: Record<IconName, LucideIcon> = {
  moon: Brain,
  cloud: Moon,
  wave: Activity,
  return: RotateCcw,
  star: Sparkles,
};

export function NightIcon({
  name,
  compact = false,
}: {
  name: IconName;
  compact?: boolean;
}) {
  const Icon = icons[name];
  return (
    <span
      className={`night-icon${compact ? " night-icon--compact" : ""}`}
      aria-hidden="true"
    >
      <Icon strokeWidth={2} />
    </span>
  );
}
