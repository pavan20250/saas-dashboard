import { mockStore } from "@/core/mock-data/store";
import { delay } from "@/shared/lib/delay";
import type { Job, JobStatus, JobType } from "@/shared/types/job";

const POLL_INTERVAL_MS = 800;
const STEP_DELAY_MS = 600;

export type JobStatusListener = (job: Job) => void;

const listeners = new Set<JobStatusListener>();

function notifyListeners(job: Job): void {
  listeners.forEach((cb) => cb(job));
}

export function subscribeToJobUpdates(callback: JobStatusListener): () => void {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export async function createJob(type: JobType, label: string): Promise<Job> {
  await delay(200);

  const job: Job = {
    id: `job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    status: "pending",
    progress: 0,
    createdAt: new Date().toISOString(),
    label,
  };
  mockStore.setJob(job);
  notifyListeners(job);
  return job;
}

export async function startJobSimulation(jobId: string): Promise<Job> {
  const job = mockStore.getJob(jobId);
  if (!job) throw new Error("Job not found");
  if (job.status !== "pending") return job;

  const updated: Job = { ...job, status: "processing", progress: 0 };
  mockStore.setJob(updated);
  notifyListeners(updated);

  const shouldFail = Math.random() < 0.15;
  const steps = 10;
  for (let i = 1; i <= steps; i++) {
    await delay(STEP_DELAY_MS);
    const current = mockStore.getJob(jobId);
    if (!current || current.status !== "processing") break;

    if (i === steps && shouldFail) {
      const failed: Job = {
        ...current,
        status: "failed",
        progress: 100,
        completedAt: new Date().toISOString(),
        errorMessage: "Simulated job failure",
      };
      mockStore.setJob(failed);
      notifyListeners(failed);
      return failed;
    }

    const next: Job = {
      ...current,
      progress: (i / steps) * 100,
      ...(i === steps
        ? {
            status: "completed" as JobStatus,
            completedAt: new Date().toISOString(),
          }
        : {}),
    };
    mockStore.setJob(next);
    notifyListeners(next);
  }

  return mockStore.getJob(jobId)!;
}

export function getJob(jobId: string): Job | undefined {
  return mockStore.getJob(jobId);
}

export function getJobs(): Job[] {
  return mockStore.getJobs();
}

/**
 * Polls job status until terminal state (completed/failed) or timeout.
 * Used by hooks; UI does not contain polling logic.
 */
export function pollJobUntilComplete(
  jobId: string,
  onUpdate: (job: Job) => void,
  options: { intervalMs?: number; timeoutMs?: number } = {}
): Promise<Job> {
  const intervalMs = options.intervalMs ?? POLL_INTERVAL_MS;
  const timeoutMs = options.timeoutMs ?? 60_000;

  return new Promise((resolve, reject) => {
    const start = Date.now();
    const unwrap = () => {
      const job = mockStore.getJob(jobId);
      if (job) onUpdate(job);
      if (job?.status === "completed" || job?.status === "failed") {
        clearInterval(intervalId);
        clearTimeout(timeoutId);
        resolve(job);
        return;
      }
      if (Date.now() - start > timeoutMs) {
        clearInterval(intervalId);
        clearTimeout(timeoutId);
        reject(new Error("Polling timeout"));
      }
    };
    const intervalId = setInterval(unwrap, intervalMs);
    unwrap();
    const timeoutId = setTimeout(() => {
      clearInterval(intervalId);
      reject(new Error("Timeout"));
    }, timeoutMs);
  });
}
