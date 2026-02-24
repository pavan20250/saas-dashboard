"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Job } from "@/shared/types/job";

const statusStyles: Record<Job["status"], string> = {
  pending: "bg-muted text-muted-foreground",
  processing: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  completed: "bg-green-500/15 text-green-700 dark:text-green-400",
  failed: "bg-destructive/15 text-destructive",
};

export interface JobListProps {
  jobs: Job[];
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function JobList({ jobs }: JobListProps) {
  if (jobs.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
          <p className="text-xs text-muted-foreground">No jobs yet.</p>
          <p className="mt-0.5 text-xs text-muted-foreground/80">Start a job above to see it here.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <ul className="divide-y divide-border">
        {jobs.slice().reverse().map((job) => (
          <li key={job.id} className="px-4 py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-medium text-foreground truncate">{job.label}</p>
                <p className="text-sm text-muted-foreground">
                  {job.type} · {formatTime(job.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                {job.status === "processing" && (
                  <div className="w-28">
                    <Progress value={job.progress} className="h-2" />
                  </div>
                )}
                <span
                  className={`inline-flex shrink-0 rounded-md px-2 py-1 text-xs font-medium capitalize ${statusStyles[job.status]}`}
                >
                  {job.status}
                </span>
                {job.errorMessage && (
                  <span className="text-sm text-destructive max-w-[12rem] truncate" title={job.errorMessage}>
                    {job.errorMessage}
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
