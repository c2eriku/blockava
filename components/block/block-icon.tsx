import {
  Coffee,
  Dumbbell,
  MapPin,
  Sparkles,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import type { BlockIcon } from "@/types/planner";

const icons: Record<BlockIcon, LucideIcon> = {
  sparkles: Sparkles,
  coffee: Coffee,
  dumbbell: Dumbbell,
  users: UsersRound,
  "map-pin": MapPin,
};

export function BlockIconMark({ icon, className }: { icon: BlockIcon; className?: string }) {
  const Icon = icons[icon];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.8} />;
}
