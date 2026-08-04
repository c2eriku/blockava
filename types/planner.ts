export type BlockCategory = "Focus" | "Personal" | "Health" | "Meeting" | "Errand";

export type BlockColor = "plum" | "coral" | "sage" | "sky" | "amber";

export type BlockIcon = "sparkles" | "coffee" | "dumbbell" | "users" | "map-pin";

export type PlannerBlock = {
  id: string;
  title: string;
  duration: number;
  location: string;
  category: BlockCategory;
  color: BlockColor;
  icon: BlockIcon;
  note: string;
};

export type Schedule = {
  id: string;
  blockId: string;
  startTime: number;
  endTime: number;
};

export type BlockInput = Omit<PlannerBlock, "id">;

export type WorkspaceExport = {
  blocks: PlannerBlock[];
  schedules: Schedule[];
};
