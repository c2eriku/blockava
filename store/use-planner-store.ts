"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { DAY_IN_MINUTES, QUARTER_HOUR } from "@/lib/planner-constants";
import type { BlockInput, PlannerBlock, Schedule, WorkspaceExport } from "@/types/planner";

type PlannerStore = {
  blocks: PlannerBlock[];
  schedules: Schedule[];
  addBlock: (block: BlockInput) => void;
  updateBlock: (id: string, block: BlockInput) => void;
  deleteBlock: (id: string) => void;
  createSchedule: (blockId: string, startTime: number) => void;
  moveSchedule: (id: string, startTime: number) => void;
  deleteSchedule: (id: string) => void;
  replaceWorkspace: (workspace: WorkspaceExport) => void;
};

const starterBlocks: PlannerBlock[] = [
  {
    id: "block-deep-work",
    title: "Deep work sprint",
    duration: 90,
    location: "Studio desk",
    category: "Focus",
    color: "plum",
    icon: "sparkles",
    note: "Protect this time for the product brief.",
  },
  {
    id: "block-lunch",
    title: "Lunch with Mia",
    duration: 60,
    location: "Sora Café",
    category: "Personal",
    color: "coral",
    icon: "coffee",
    note: "Try the seasonal set menu.",
  },
  {
    id: "block-gym",
    title: "Strength training",
    duration: 60,
    location: "Nexus Fitness",
    category: "Health",
    color: "sage",
    icon: "dumbbell",
    note: "Upper body program.",
  },
  {
    id: "block-design-sync",
    title: "Design sync",
    duration: 45,
    location: "Atlas room",
    category: "Meeting",
    color: "sky",
    icon: "users",
    note: "Review the onboarding flow.",
  },
];

const starterSchedules: Schedule[] = [
  { id: "schedule-deep-work", blockId: "block-deep-work", startTime: 540, endTime: 630 },
  { id: "schedule-lunch", blockId: "block-lunch", startTime: 735, endTime: 795 },
  { id: "schedule-gym", blockId: "block-gym", startTime: 1050, endTime: 1110 },
  { id: "schedule-design-sync", blockId: "block-design-sync", startTime: 855, endTime: 900 },
];

function createId(prefix: string) {
  return `${prefix}-${crypto.randomUUID()}`;
}

function clampStart(startTime: number, duration: number) {
  const rounded = Math.round(startTime / QUARTER_HOUR) * QUARTER_HOUR;
  return Math.max(0, Math.min(rounded, DAY_IN_MINUTES - duration));
}

export const usePlannerStore = create<PlannerStore>()(
  persist(
    (set, get) => ({
      blocks: starterBlocks,
      schedules: starterSchedules,
      addBlock: (block) => set((state) => ({ blocks: [...state.blocks, { ...block, id: createId("block") }] })),
      updateBlock: (id, block) => set((state) => ({
        blocks: state.blocks.map((current) => (current.id === id ? { ...block, id } : current)),
      })),
      deleteBlock: (id) => set((state) => ({
        blocks: state.blocks.filter((block) => block.id !== id),
        schedules: state.schedules.filter((schedule) => schedule.blockId !== id),
      })),
      createSchedule: (blockId, requestedStartTime) => {
        const block = get().blocks.find((current) => current.id === blockId);
        if (!block) return;

        const startTime = clampStart(requestedStartTime, block.duration);
        set((state) => ({
          schedules: [
            ...state.schedules,
            { id: createId("schedule"), blockId, startTime, endTime: startTime + block.duration },
          ],
        }));
      },
      moveSchedule: (id, requestedStartTime) => set((state) => ({
        schedules: state.schedules.map((schedule) => {
          if (schedule.id !== id) return schedule;
          const duration = schedule.endTime - schedule.startTime;
          const startTime = clampStart(requestedStartTime, duration);
          return { ...schedule, startTime, endTime: startTime + duration };
        }),
      })),
      deleteSchedule: (id) => set((state) => ({ schedules: state.schedules.filter((schedule) => schedule.id !== id) })),
      replaceWorkspace: (workspace) => set({ blocks: workspace.blocks, schedules: workspace.schedules }),
    }),
    {
      name: "blockava-workspace",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ blocks: state.blocks, schedules: state.schedules }),
    },
  ),
);
