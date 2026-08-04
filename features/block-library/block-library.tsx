"use client";

import { Plus, Search } from "lucide-react";

import { BlockCard } from "@/components/block/block-card";
import { usePlannerStore } from "@/store/use-planner-store";
import { usePlannerUiStore } from "@/store/use-planner-ui-store";

export function BlockLibrary() {
  const blocks = usePlannerStore((state) => state.blocks);
  const searchQuery = usePlannerUiStore((state) => state.searchQuery);
  const setSearchQuery = usePlannerUiStore((state) => state.setSearchQuery);
  const openNewBlock = usePlannerUiStore((state) => state.openNewBlock);
  const openEditBlock = usePlannerUiStore((state) => state.openEditBlock);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleBlocks = blocks.filter((block) => [block.title, block.location, block.category].some((value) => value.toLowerCase().includes(normalizedQuery)));

  return (
    <aside className="flex h-full min-h-0 w-full flex-col border-l border-slate-200/80 bg-white lg:w-[380px]">
      <div className="border-b border-slate-100 px-5 pb-4 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Reusable templates</p>
            <h2 className="mt-1 text-lg font-semibold tracking-[-0.025em] text-slate-900">Block library</h2>
          </div>
          <button type="button" onClick={openNewBlock} className="inline-flex size-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm transition hover:bg-slate-700" aria-label="Create a new block"><Plus className="size-4" /></button>
        </div>
        <label className="relative mt-4 block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-50" placeholder="Search your blocks" />
        </label>
      </div>
      <div className="flex items-center justify-between px-5 py-3"><span className="text-xs font-medium text-slate-400">{visibleBlocks.length} {visibleBlocks.length === 1 ? "block" : "blocks"}</span><span className="text-xs font-medium text-slate-400">Drag to schedule</span></div>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 pb-6">
        {visibleBlocks.map((block) => <BlockCard key={block.id} block={block} onEdit={openEditBlock} />)}
        {visibleBlocks.length === 0 && <div className="rounded-2xl border border-dashed border-slate-200 p-7 text-center"><p className="text-sm font-medium text-slate-600">No blocks found</p><button type="button" onClick={() => setSearchQuery("")} className="mt-2 text-sm font-medium text-violet-600">Clear search</button></div>}
      </div>
    </aside>
  );
}
