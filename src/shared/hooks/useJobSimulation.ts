"use client";

import { useState, useCallback, useEffect } from "react";
import {
  createJob,
  startJobSimulation,
  subscribeToJobUpdates,
  getJobs,
} from "@/shared/services/job-simulation.service";
import type { Job, JobType } from "@/shared/types/job";

export function useJobSimulation() {
  const [jobs, setJobs] = useState<Job[]>(() => getJobs());

  useEffect(() => {
    setJobs(getJobs());
    const unsubscribe = subscribeToJobUpdates((updated) => {
      setJobs((prev) => {
        const idx = prev.findIndex((j) => j.id === updated.id);
        if (idx === -1) return [...prev, updated];
        const next = [...prev];
        next[idx] = updated;
        return next;
      });
    });
    return unsubscribe;
  }, []);

  const runJob = useCallback(async (type: JobType, label: string): Promise<Job> => {
    const job = await createJob(type, label);
    // Job is already in state via subscribeToJobUpdates (notifyListeners in createJob)
    startJobSimulation(job.id);
    return job;
  }, []);

  return { jobs, runJob };
}
