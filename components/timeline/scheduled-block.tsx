"use client";

import { useDraggable } from "@dnd-kit/core";
import { GripVertical, MapPin, X } from "lucide-react";

import { BlockIconMark } from "@/components/block/block-icon";
import { colorStyles, formatTime, getDurationClass } from "@/lib/planner-constants";
import type { PlannerBlock, Schedule } from "@/types/planner";

type ScheduledBlockProps = {
  block: PlannerBlock;
  schedule: Schedule;
  onDelete: (scheduleId: string) => void;
};

export function ScheduledBlock({ block, schedule, onDelete }: ScheduledBlockProps) {
  const { attributes, isDragging, listeners, setNodeRef } = useDraggable({
    id: `schedule:${schedule.id}`,
    data: { kind: "schedule", scheduleId: schedule.id },
  });
  const colors = colorStyles[block.color];
  const duration = schedule.endTime - schedule.startTime;

  return (
    <article
      ref={setNodeRef}
      className={`group absolute inset-x-3 top-0 z-10 overflow-hidden rounded-xl border px-3 py-2 shadow-sm transition ${getDurationClass(duration)} ${colors.soft} ${colors.border} ${
        isDragging ? "opacity-30" : "opacity-100"
      }`}
      {...attributes}
      {...listeners}
    >
      <div className="flex h-full gap-2">
        <GripVertical className={`mt-0.5 size-3.5 shrink-0 ${colors.text}`} aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2">
            <BlockIconMark icon={block.icon} className={`mt-0.5 size-3.5 shrink-0 ${colors.text}`} />
            <p className={`truncate text-xs font-bold tracking-[-0.01em] ${colors.text}`}>{block.title}</p>
            <button type="button" onPointerDown={(event) => event.stopPropagation()} onClick={() => onDelete(schedule.id)} className={`-mr-1 -mt-1 rounded-md p-1 opacity-0 transition hover:bg-white/70 group-hover:opacity-100 focus:opacity-100 ${colors.text}`} aria-label={`Remove ${block.title} from schedule`}><X className="size-3" /></button>
          </div>
          <p className="mt-1 truncate pl-[22px] text-[11px] font-medium text-slate-500">{formatTime(schedule.startTime)} – {formatTime(schedule.endTime)}</p>
          <p className="mt-1 hidden items-center gap-1 truncate pl-[22px] text-[11px] text-slate-500 sm:flex"><MapPin className="size-3" />{block.location || "No location"}</p>
        </div>
      </div>
    </article>
  );
}
