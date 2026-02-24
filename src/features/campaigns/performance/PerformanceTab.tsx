"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { PerformanceCharts } from "./PerformanceCharts";
import { usePerformance } from "@/shared/hooks/usePerformance";

export interface PerformanceTabProps {
  campaignId: string;
}

export function PerformanceTab({ campaignId }: PerformanceTabProps) {
  const { metrics, summary, isLoading, error, refetch } = usePerformance(campaignId);

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
        <p className="font-medium">{error.message}</p>
        <Button variant="outline" size="sm" className="mt-2" onClick={refetch}>
          Retry
        </Button>
      </div>
    );
  }

  if (metrics.length === 0 && !summary) {
    return (
      <Card className="py-8">
        <CardContent className="flex flex-col items-center justify-center gap-2 pt-4 text-center text-muted-foreground">
          <p className="font-medium text-foreground">No performance data</p>
          <p className="text-sm">Metrics will appear here once the campaign has activity.</p>
        </CardContent>
      </Card>
    );
  }

  return <PerformanceCharts metrics={metrics} summary={summary} />;
}
