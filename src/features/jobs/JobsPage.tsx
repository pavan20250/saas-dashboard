"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, PlayIcon } from "lucide-react";
import { JobList } from "./JobList";
import { useJobSimulation } from "@/shared/hooks/useJobSimulation";
import type { JobType } from "@/shared/types/job";

const JOB_OPTIONS: { type: JobType; label: string }[] = [
  { type: "export", label: "Export data" },
  { type: "import", label: "Import data" },
  { type: "sync", label: "Sync campaign" },
  { type: "report", label: "Generate report" },
];

export function JobsPage() {
  const { jobs, runJob } = useJobSimulation();
  const [loadingType, setLoadingType] = useState<JobType | null>(null);

  const handleStartJob = async (type: JobType, label: string) => {
    setLoadingType(type);
    try {
      await runJob(type, label);
    } finally {
      setLoadingType(null);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-1.5 pt-3 px-4">
          <CardTitle className="text-sm">Run a job</CardTitle>
          <CardDescription className="text-xs">
            Simulated jobs run in the frontend. Status: Pending → Processing → Completed or Failed.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0 pb-3 px-4">
          <div className="flex flex-wrap gap-2">
            {JOB_OPTIONS.map((opt) => (
              <Button
                key={opt.type}
                onClick={() => handleStartJob(opt.type, opt.label)}
                disabled={!!loadingType}
                variant="secondary"
                className="gap-2"
              >
                {loadingType === opt.type ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    {opt.label}…
                  </>
                ) : (
                  <>
                    <PlayIcon className="size-4" />
                    {opt.label}
                  </>
                )}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
      <div>
        <h2 className="mb-2 text-xs font-medium text-foreground">Recent jobs</h2>
        <JobList jobs={jobs} />
      </div>
    </div>
  );
}
