"use client";

import { create } from "zustand";

type PlannerUiStore = {
  isBlockDialogOpen: boolean;
  editingBlockId: string | null;
  searchQuery: string;
  notice: string | null;
  openNewBlock: () => void;
  openEditBlock: (id: string) => void;
  closeBlockDialog: () => void;
  setSearchQuery: (query: string) => void;
  setNotice: (notice: string | null) => void;
};

export const usePlannerUiStore = create<PlannerUiStore>((set) => ({
  isBlockDialogOpen: false,
  editingBlockId: null,
  searchQuery: "",
  notice: null,
  openNewBlock: () => set({ isBlockDialogOpen: true, editingBlockId: null }),
  openEditBlock: (id) => set({ isBlockDialogOpen: true, editingBlockId: id }),
  closeBlockDialog: () => set({ isBlockDialogOpen: false, editingBlockId: null }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setNotice: (notice) => set({ notice }),
}));
