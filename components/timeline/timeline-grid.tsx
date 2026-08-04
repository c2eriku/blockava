"use client";

import { useDroppable } from "@dnd-kit/core";
import { useEffect, useRef } from "react";

import { QUARTER_HOUR, ROW_HEIGHT_CLASS, formatTime } from "@/lib/planner-constants";
import type { PlannerBlock, Schedule } from "@/types/planner";
import { ScheduledBlock } from "./scheduled-block";

type TimelineGridProps = {
  blocks: PlannerBlock[];
  schedules: Schedule[];
  onDeleteSchedule: (scheduleId: string) => void;
};

export function TimelineGrid({ blocks, schedules, onDeleteSchedule }: TimelineGridProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const schedulesByStart = schedules.reduce<Map<number, Schedule[]>>((result, schedule) => {
    const existing = result.get(schedule.startTime) ?? [];
    result.set(schedule.startTime, [...existing, schedule]);
    return result;
  }, new Map());

  useEffect(() => {
    const morningOffset = (7 * 60 * 34) / QUARTER_HOUR;
    if (scrollRef.current) scrollRef.current.scrollTop = morningOffset;
  }, []);

  return (
    <div ref={scrollRef} className="min-h-0 flex-1 overflow-auto bg-white">
      <div className="min-w-[620px]">
        {Array.from({ length: 96 }, (_, index) => {
          const minute = index * QUARTER_HOUR;
          return <TimelineRow key={minute} minute={minute} blocks={blocks} schedules={schedulesByStart.get(minute) ?? []} onDeleteSchedule={onDeleteSchedule} />;
        })}
      </div>
    </div>
  );
}

function TimelineRow({ minute, blocks, schedules, onDeleteSchedule }: { minute: number; blocks: PlannerBlock[]; schedules: Schedule[]; onDeleteSchedule: (scheduleId: string) => void }) {
  const { isOver, setNodeRef } = useDroppable({ id: `slot:${minute}`, data: { kind: "slot", minute } });
  const isHour = minute % 60 === 0;

  return (
    <div className={`flex ${ROW_HEIGHT_CLASS}`}>
      <div className={`sticky left-0 z-20 flex w-[72px] shrink-0 -translate-y-2 justify-end border-r border-slate-100 bg-white pr-3 text-[11px] font-medium ${isHour ? "text-slate-500" : "text-transparent"}`}>
        {isHour ? formatTime(minute) : "·"}
      </div>
      <div ref={setNodeRef} className={`relative flex-1 border-b border-slate-100/90 transition-colors ${isHour ? "border-t border-slate-200/90" : ""} ${isOver ? "bg-violet-50" : "bg-white"}`}>
        {isOver && <div className="absolute inset-x-3 inset-y-0 rounded-lg border border-dashed border-violet-300 bg-violet-50/60" />}
        {schedules.map((schedule) => {
          const block = blocks.find((current) => current.id === schedule.blockId);
          return block ? <ScheduledBlock key={schedule.id} block={block} schedule={schedule} onDelete={onDeleteSchedule} /> : null;
        })}
      </div>
    </div>
  );
}
