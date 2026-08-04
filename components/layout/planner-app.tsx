"use client";

import dynamic from "next/dynamic";

const PlannerDashboard = dynamic(
  () => import("./planner-dashboard").then((module) => module.PlannerDashboard),
  {
    ssr: false,
    loading: () => <div className="min-h-dvh bg-[#f6f7f8]" aria-label="Loading Blockava" />,
  },
);

export function PlannerApp() {
  return <PlannerDashboard />;
}
