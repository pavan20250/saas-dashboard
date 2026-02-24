"use client";

import { useState, useCallback, useEffect } from "react";
import { getPerformanceMetrics } from "@/shared/services/performance.service";
import type { PerformanceMetric, PerformanceSummary } from "@/shared/types/performance";

export function usePerformance(campaignId: string | null) {
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([]);
  const [summary, setSummary] = useState<PerformanceSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchPerformance = useCallback(async () => {
    if (!campaignId) {
      setMetrics([]);
      setSummary(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const result = await getPerformanceMetrics(campaignId);
      setMetrics(result.metrics);
      setSummary(result.summary);
    } catch (e) {
      setError(e instanceof Error ? e : new Error("Failed to load performance"));
    } finally {
      setIsLoading(false);
    }
  }, [campaignId]);

  useEffect(() => {
    fetchPerformance();
  }, [fetchPerformance]);

  return { metrics, summary, isLoading, error, refetch: fetchPerformance };
}
