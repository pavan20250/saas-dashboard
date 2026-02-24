export type JobStatus = "pending" | "processing" | "completed" | "failed";

export type JobType = "export" | "import" | "sync" | "report";

export interface Job {
  id: string;
  type: JobType;
  status: JobStatus;
  progress: number;
  createdAt: string;
  completedAt?: string;
  errorMessage?: string;
  label: string;
}
