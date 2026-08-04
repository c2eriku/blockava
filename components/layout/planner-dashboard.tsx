"use client";

import { closestCenter, DndContext, DragEndEvent, DragOverlay, DragStartEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { ChevronDown, ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { format } from "date-fns";
import { useEffect, useState } from "react";

import { BlockFormDialog } from "@/features/block-library/block-form-dialog";
import { BlockLibrary } from "@/features/block-library/block-library";
import { ImportExportActions } from "@/features/export/import-export-actions";
import { TimelineGrid } from "@/components/timeline/timeline-grid";
import { usePlannerStore } from "@/store/use-planner-store";
import { usePlannerUiStore } from "@/store/use-planner-ui-store";

type DragData =
  | { kind: "block"; blockId: string }
  | { kind: "schedule"; scheduleId: string }
  | { kind: "slot"; minute: number };

type ActiveDrag = { kind: "block" | "schedule"; title: string; duration: number } | null;

const displayDate = new Date(2024, 4, 14);

export function PlannerDashboard() {
  const blocks = usePlannerStore((state) => state.blocks);
  const schedules = usePlannerStore((state) => state.schedules);
  const createSchedule = usePlannerStore((state) => state.createSchedule);
  const moveSchedule = usePlannerStore((state) => state.moveSchedule);
  const deleteSchedule = usePlannerStore((state) => state.deleteSchedule);
  const setNotice = usePlannerUiStore((state) => state.setNotice);
  const notice = usePlannerUiStore((state) => state.notice);
  const [activeDrag, setActiveDrag] = useState<ActiveDrag>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(null), 2800);
    return () => window.clearTimeout(timeout);
  }, [notice, setNotice]);

  function handleDragStart(event: DragStartEvent) {
    const data = event.active.data.current as DragData | undefined;
    if (data?.kind === "block") {
      const block = blocks.find((current) => current.id === data.blockId);
      if (block) setActiveDrag({ kind: "block", title: block.title, duration: block.duration });
    }
    if (data?.kind === "schedule") {
      const schedule = schedules.find((current) => current.id === data.scheduleId);
      const block = schedule && blocks.find((current) => current.id === schedule.blockId);
      if (block && schedule) setActiveDrag({ kind: "schedule", title: block.title, duration: schedule.endTime - schedule.startTime });
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveDrag(null);
    const data = event.active.data.current as DragData | undefined;
    const target = event.over?.data.current as DragData | undefined;
    if (target?.kind !== "slot") return;

    if (data?.kind === "block") {
      createSchedule(data.blockId, target.minute);
      setNotice("Added to your day");
    }
    if (data?.kind === "schedule") {
      moveSchedule(data.scheduleId, target.minute);
      setNotice("Schedule updated");
    }
  }

  function removeSchedule(scheduleId: string) {
    deleteSchedule(scheduleId);
    setNotice("Removed from your day");
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd} onDragCancel={() => setActiveDrag(null)}>
      <div className="flex h-dvh flex-col bg-[#f6f7f8] text-slate-900">
        <header className="flex h-[70px] shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-5 sm:px-7">
          <div className="flex items-center gap-7">
            <div className="flex items-center gap-2.5"><div className="grid size-7 grid-cols-2 gap-0.5 rounded-lg bg-slate-900 p-1"><span className="rounded-[2px] bg-violet-300" /><span className="rounded-[2px] bg-slate-100" /><span className="rounded-[2px] bg-slate-100" /><span className="rounded-[2px] bg-rose-300" /></div><span className="text-[17px] font-bold tracking-[-0.055em] text-slate-900">blockava</span></div>
            <div className="hidden h-5 w-px bg-slate-200 sm:block" />
            <p className="hidden text-sm font-medium text-slate-500 sm:block">Build your day, block by block.</p>
          </div>
          <div className="flex items-center gap-2"><ImportExportActions /><div className="ml-1 flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-rose-300 text-xs font-bold text-white">AK</div></div>
        </header>

        <main className="flex min-h-0 flex-1 flex-col lg:flex-row">
          <section className="flex min-h-[650px] min-w-0 flex-1 flex-col bg-white lg:min-h-0">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
              <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Your day</p><h1 className="mt-1 text-xl font-semibold tracking-[-0.04em] text-slate-900">{format(displayDate, "EEEE, MMMM d")}</h1></div>
              <div className="flex items-center gap-2"><div className="hidden items-center rounded-xl border border-slate-200 p-1 sm:flex"><button type="button" className="toolbar-icon" aria-label="Previous day"><ChevronLeft className="size-4" /></button><button type="button" className="toolbar-icon" aria-label="Next day"><ChevronRight className="size-4" /></button></div><button type="button" className="toolbar-button"><LayoutGrid className="size-4" />Day<ChevronDown className="size-3.5 text-slate-400" /></button></div>
            </div>
            <div className="flex shrink-0 items-center gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-2.5 sm:px-7"><span className="size-2 rounded-full bg-violet-500" /><p className="text-xs font-medium text-slate-500">Drag a block into any 15-minute slot to plan your day.</p></div>
            <TimelineGrid blocks={blocks} schedules={schedules} onDeleteSchedule={removeSchedule} />
          </section>
          <BlockLibrary />
        </main>
        {notice && <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xl">{notice}</div>}
      </div>
      <DragOverlay dropAnimation={null}>{activeDrag && <div className="rounded-xl border border-violet-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-[0_16px_35px_rgba(30,41,59,0.18)]"><span className="mr-2 inline-block size-2 rounded-full bg-violet-500" />{activeDrag.title}<span className="ml-2 text-xs font-medium text-slate-400">{activeDrag.duration} min</span></div>}</DragOverlay>
      <BlockFormDialog />
    </DndContext>
  );
}
