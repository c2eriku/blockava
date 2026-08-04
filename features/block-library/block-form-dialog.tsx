"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";

import { BlockIconMark } from "@/components/block/block-icon";
import { CATEGORY_OPTIONS, COLOR_OPTIONS, ICON_OPTIONS, colorStyles } from "@/lib/planner-constants";
import { usePlannerStore } from "@/store/use-planner-store";
import { usePlannerUiStore } from "@/store/use-planner-ui-store";
import type { BlockColor, BlockIcon, BlockInput } from "@/types/planner";

const blockSchema = z.object({
  title: z.string().trim().min(1, "Give this block a title.").max(60),
  duration: z.number().int().min(15).max(240).multipleOf(15),
  location: z.string().trim().max(80),
  category: z.enum(["Focus", "Personal", "Health", "Meeting", "Errand"]),
  color: z.enum(["plum", "coral", "sage", "sky", "amber"]),
  icon: z.enum(["sparkles", "coffee", "dumbbell", "users", "map-pin"]),
  note: z.string().trim().max(280),
});

const emptyBlock: BlockInput = {
  title: "",
  duration: 60,
  location: "",
  category: "Focus",
  color: "plum",
  icon: "sparkles",
  note: "",
};

export function BlockFormDialog() {
  const isOpen = usePlannerUiStore((state) => state.isBlockDialogOpen);
  const editingBlockId = usePlannerUiStore((state) => state.editingBlockId);
  const closeBlockDialog = usePlannerUiStore((state) => state.closeBlockDialog);
  const setNotice = usePlannerUiStore((state) => state.setNotice);
  const editingBlock = usePlannerStore((state) => state.blocks.find((block) => block.id === editingBlockId));
  const addBlock = usePlannerStore((state) => state.addBlock);
  const updateBlock = usePlannerStore((state) => state.updateBlock);
  const deleteBlock = usePlannerStore((state) => state.deleteBlock);
  const form = useForm<BlockInput>({ resolver: zodResolver(blockSchema), defaultValues: emptyBlock });
  const selectedColor = useWatch({ control: form.control, name: "color" });
  const selectedIcon = useWatch({ control: form.control, name: "icon" });

  useEffect(() => {
    form.reset(editingBlock ?? emptyBlock);
  }, [editingBlock, form, isOpen]);

  if (!isOpen) return null;

  function onSubmit(values: BlockInput) {
    if (editingBlock) {
      updateBlock(editingBlock.id, values);
      setNotice("Block updated");
    } else {
      addBlock(values);
      setNotice("Block added to your library");
    }
    closeBlockDialog();
  }

  function removeBlock() {
    if (!editingBlock || !window.confirm(`Delete “${editingBlock.title}” and its scheduled instances?`)) return;
    deleteBlock(editingBlock.id);
    setNotice("Block deleted");
    closeBlockDialog();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/20 p-5 backdrop-blur-[2px]" role="presentation" onMouseDown={closeBlockDialog}>
      <section role="dialog" aria-modal="true" aria-labelledby="block-dialog-title" className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-[0_28px_80px_rgba(15,23,42,0.2)]" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-600">Block library</p>
            <h2 id="block-dialog-title" className="mt-1 text-xl font-semibold tracking-[-0.03em] text-slate-900">{editingBlock ? "Edit block" : "Create a block"}</h2>
          </div>
          <button type="button" onClick={closeBlockDialog} className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700" aria-label="Close dialog"><X className="size-5" /></button>
        </div>

        <form className="mt-6 space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          <Field label="Title" error={form.formState.errors.title?.message}><input autoFocus placeholder="e.g. Pitch rehearsal" className="field-input" {...form.register("title")} /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Duration" error={form.formState.errors.duration?.message}>
              <select className="field-input" {...form.register("duration", { valueAsNumber: true })}>{[30, 45, 60, 90, 120].map((duration) => <option key={duration} value={duration}>{duration} minutes</option>)}</select>
            </Field>
            <Field label="Category"><select className="field-input" {...form.register("category")}>{CATEGORY_OPTIONS.map((category) => <option key={category} value={category}>{category}</option>)}</select></Field>
          </div>
          <Field label="Location"><input placeholder="Where does this happen?" className="field-input" {...form.register("location")} /></Field>
          <Field label="A short note"><textarea rows={3} placeholder="Helpful context for future you." className="field-input resize-none" {...form.register("note")} /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Color">
              <div className="flex gap-2">{COLOR_OPTIONS.map((color) => {
                const selected = selectedColor === color;
                return <button key={color} type="button" onClick={() => form.setValue("color", color as BlockColor)} className={`size-8 rounded-full ${colorStyles[color].accent} ring-offset-2 transition ${selected ? "ring-2 ring-slate-800" : "hover:scale-110"}`} aria-label={`Use ${color} color`} />;
              })}</div>
            </Field>
            <Field label="Icon">
              <div className="flex gap-2">{ICON_OPTIONS.map((icon) => {
                const selected = selectedIcon === icon;
                return <button key={icon} type="button" onClick={() => form.setValue("icon", icon as BlockIcon)} className={`flex size-8 items-center justify-center rounded-lg text-slate-500 transition ${selected ? "bg-slate-900 text-white" : "bg-slate-100 hover:bg-slate-200"}`} aria-label={`Use ${icon} icon`}><BlockIconMark icon={icon} className="size-4" /></button>;
              })}</div>
            </Field>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 pt-5">
            {editingBlock ? <button type="button" onClick={removeBlock} className="text-sm font-medium text-rose-500 transition hover:text-rose-700">Delete block</button> : <span />}
            <div className="flex gap-3"><button type="button" onClick={closeBlockDialog} className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-100">Cancel</button><button type="submit" className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700">{editingBlock ? "Save changes" : "Add to library"}</button></div>
          </div>
        </form>
      </section>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="block text-sm font-medium text-slate-700"><span>{label}</span><div className="mt-2">{children}</div>{error && <span className="mt-1 block text-xs font-medium text-rose-500">{error}</span>}</label>;
}
