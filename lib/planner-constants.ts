import type { BlockCategory, BlockColor, BlockIcon } from "@/types/planner";

export const QUARTER_HOUR = 15;
export const DAY_IN_MINUTES = 24 * 60;
export const ROW_HEIGHT_CLASS = "h-[34px]";

export const CATEGORY_OPTIONS: BlockCategory[] = [
  "Focus",
  "Personal",
  "Health",
  "Meeting",
  "Errand",
];

export const COLOR_OPTIONS: BlockColor[] = ["plum", "coral", "sage", "sky", "amber"];
export const ICON_OPTIONS: BlockIcon[] = ["sparkles", "coffee", "dumbbell", "users", "map-pin"];

export const colorStyles: Record<
  BlockColor,
  { accent: string; soft: string; text: string; border: string }
> = {
  plum: { accent: "bg-violet-500", soft: "bg-violet-50", text: "text-violet-700", border: "border-violet-200" },
  coral: { accent: "bg-rose-400", soft: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" },
  sage: { accent: "bg-emerald-500", soft: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  sky: { accent: "bg-sky-500", soft: "bg-sky-50", text: "text-sky-700", border: "border-sky-200" },
  amber: { accent: "bg-amber-400", soft: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
};

export const durationClasses: Record<number, string> = {
  15: "h-7",
  30: "h-[62px]",
  45: "h-[96px]",
  60: "h-[130px]",
  75: "h-[164px]",
  90: "h-[198px]",
  105: "h-[232px]",
  120: "h-[266px]",
};

export function getDurationClass(duration: number) {
  return durationClasses[duration] ?? durationClasses[60];
}

export function formatTime(minutes: number) {
  const hours = Math.floor(minutes / 60)
    .toString()
    .padStart(2, "0");
  const minutesPart = (minutes % 60).toString().padStart(2, "0");
  return `${hours}:${minutesPart}`;
}
