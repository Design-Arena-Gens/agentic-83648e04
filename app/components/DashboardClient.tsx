"use client";

import { useState } from "react";
import type { Story } from "@/types/story";
import { RunPipelineButton } from "./RunPipelineButton";
import { StoryStream } from "./StoryStream";

type DashboardClientProps = {
  initialStories: Story[];
};

export const DashboardClient = ({ initialStories }: DashboardClientProps) => {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <section className="space-y-6">
      <RunPipelineButton onComplete={() => setRefreshKey((value) => value + 1)} />
      <StoryStream initialStories={initialStories} refreshTrigger={refreshKey} />
    </section>
  );
};
