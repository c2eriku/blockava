"use client";

import { Download, Upload } from "lucide-react";
import { useRef } from "react";
import { z } from "zod";

import { usePlannerStore } from "@/store/use-planner-store";
import { usePlannerUiStore } from "@/store/use-planner-ui-store";
import type { WorkspaceExport } from "@/types/planner";

const exportedWorkspaceSchema = z.object({
  blocks: z.array(z.object({
    id: z.string().min(1),
    title: z.string(),
    duration: z.number().int().min(15).max(240).multipleOf(15),
    location: z.string(),
    category: z.enum(["Focus", "Personal", "Health", "Meeting", "Errand"]),
    color: z.enum(["plum", "coral", "sage", "sky", "amber"]),
    icon: z.enum(["sparkles", "coffee", "dumbbell", "users", "map-pin"]),
    note: z.string(),
  })),
  schedules: z.array(z.object({
    id: z.string().min(1),
    blockId: z.string().min(1),
    startTime: z.number().int().min(0).max(1425).multipleOf(15),
    endTime: z.number().int().min(15).max(1440).multipleOf(15),
  }).refine((schedule) => schedule.endTime > schedule.startTime, "End time must be after the start time")),
});

export function ImportExportActions() {
  const inputRef = useRef<HTMLInputElement>(null);
  const blocks = usePlannerStore((state) => state.blocks);
  const schedules = usePlannerStore((state) => state.schedules);
  const replaceWorkspace = usePlannerStore((state) => state.replaceWorkspace);
  const setNotice = usePlannerUiStore((state) => state.setNotice);

  function exportWorkspace() {
    const workspace: WorkspaceExport = { blocks, schedules };
    const file = new Blob([JSON.stringify(workspace, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "blockava-workspace.json";
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice("Workspace exported");
  }

  async function importWorkspace(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      const parsed = exportedWorkspaceSchema.safeParse(JSON.parse(await file.text()));
      if (!parsed.success) throw new Error("Invalid workspace");
      replaceWorkspace(parsed.data);
      setNotice("Workspace imported");
    } catch {
      setNotice("Could not import that JSON file");
    }
  }

  return (
    <div className="flex items-center gap-1">
      <button type="button" onClick={() => inputRef.current?.click()} className="toolbar-button" aria-label="Import workspace JSON"><Upload className="size-4" /><span className="hidden sm:inline">Import</span></button>
      <input ref={inputRef} type="file" accept="application/json,.json" className="hidden" onChange={importWorkspace} />
      <button type="button" onClick={exportWorkspace} className="toolbar-button" aria-label="Export workspace JSON"><Download className="size-4" /><span className="hidden sm:inline">Export</span></button>
    </div>
  );
}
