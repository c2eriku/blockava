"use client";

import { useDraggable } from "@dnd-kit/core";
import { GripVertical, MapPin, MoreHorizontal } from "lucide-react";

import { BlockIconMark } from "@/components/block/block-icon";
import { colorStyles } from "@/lib/planner-constants";
import type { PlannerBlock } from "@/types/planner";

type BlockCardProps = {
  block: PlannerBlock;
  onEdit: (blockId: string) => void;
};

export function BlockCard({ block, onEdit }: BlockCardProps) {
  const { attributes, isDragging, listeners, setNodeRef } = useDraggable({
    id: `block:${block.id}`,
    data: { kind: "block", blockId: block.id },
  });
  const colors = colorStyles[block.color];

  return (
    <article
      ref={setNodeRef}
      className={`group relative overflow-hidden rounded-2xl border bg-white p-4 shadow-[0_1px_0_rgba(18,24,40,0.02)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(18,24,40,0.08)] ${
        isDragging ? "opacity-35" : "opacity-100"
      } ${colors.border}`}
    >
      <div className={`absolute inset-y-0 left-0 w-1 ${colors.accent}`} />
      <div className="flex items-start gap-3 pl-1">
        <button
          type="button"
          className="mt-0.5 cursor-grab rounded-md p-0.5 text-slate-300 transition hover:bg-slate-100 hover:text-slate-500 active:cursor-grabbing"
          aria-label={`Drag ${block.title} to your timeline`}
          {...attributes}
          {...listeners}
        >
          <GripVertical className="size-4" />
        </button>
        <div className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${colors.soft} ${colors.text}`}>
          <BlockIconMark icon={block.icon} className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold tracking-[-0.01em] text-slate-800">{block.title}</h3>
              <p className="mt-1 flex items-center gap-1 truncate text-xs text-slate-400">
                <MapPin className="size-3 shrink-0" />
                {block.location || "No location"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEdit(block.id)}
              className="-mr-1 -mt-1 rounded-lg p-1 text-slate-300 opacity-0 transition hover:bg-slate-100 hover:text-slate-700 group-hover:opacity-100 focus:opacity-100"
              aria-label={`Edit ${block.title}`}
            >
              <MoreHorizontal className="size-4" />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2 text-[11px] font-medium">
            <span className={`rounded-full px-2 py-1 ${colors.soft} ${colors.text}`}>{block.category}</span>
            <span className="text-slate-400">{block.duration} min</span>
          </div>
        </div>
      </div>
    </article>
  );
}
