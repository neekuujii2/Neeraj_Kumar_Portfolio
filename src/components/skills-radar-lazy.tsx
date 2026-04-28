"use client";

import dynamic from "next/dynamic";

const SkillsRadar = dynamic(
  () => import("@/components/skills-radar").then((module) => module.SkillsRadar),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] items-center justify-center rounded-3xl border border-divider bg-black/30 text-sm text-text-secondary">
        Loading chart...
      </div>
    )
  }
);

export function SkillsRadarLazy({
  data
}: {
  data: { subject: string; score: number }[];
}) {
  return <SkillsRadar data={data} />;
}
