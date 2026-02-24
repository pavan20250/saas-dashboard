"use client";

import { useMemo } from "react";
import {
  BarChart2,
  MousePointer,
  Target,
  DollarSign,
  TrendingUp,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn, formatCurrency, formatNumber, formatPercent } from "@/shared/lib/utils";
import type {
  PerformanceMetric,
  PerformanceSummary,
} from "@/shared/types/performance";

export interface PerformanceChartsProps {
  metrics: PerformanceMetric[];
  summary: PerformanceSummary | null;
}

const MAX_BAR = 140;
const MIN_BAR_HEIGHT = 4;

function formatChartDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function BarChartSection({
  title,
  dataKey,
  metrics,
  maxVal,
  barColor,
  formatter,
}: {
  title: string;
  dataKey: keyof Pick<
    PerformanceMetric,
    "impressions" | "clicks" | "conversions" | "spend"
  >;
  metrics: PerformanceMetric[];
  maxVal: number;
  barColor: string;
  formatter: (v: number) => string;
}) {
  const displayMetrics = metrics.slice(-14);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-1 h-[160px]">
          {displayMetrics.map((m) => {
            const value = m[dataKey] as number;
            const height = Math.max(
              MIN_BAR_HEIGHT,
              maxVal > 0 ? (value / maxVal) * MAX_BAR : 0
            );
            return (
              <Tooltip key={m.date}>
                <TooltipTrigger asChild>
                  <div
                    className="flex-1 min-w-0 flex flex-col items-center gap-1 cursor-default"
                    tabIndex={0}
                  >
                    <div
                      className={cn(
                        "w-full rounded-t transition-all hover:opacity-90",
                        barColor
                      )}
                      style={{ height: `${height}px` }}
                    />
                    <span className="text-xs text-muted-foreground truncate w-full text-center">
                      {formatChartDate(m.date)}
                    </span>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top" className="font-medium">
                  {formatChartDate(m.date)}: {formatter(value)}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

export function PerformanceCharts({ metrics, summary }: PerformanceChartsProps) {
  const { maxImpressions, maxClicks, maxSpend } = useMemo(() => {
    if (metrics.length === 0)
      return { maxImpressions: 1, maxClicks: 1, maxSpend: 1 };
    const impressions = Math.max(...metrics.map((m) => m.impressions), 1);
    const clicks = Math.max(...metrics.map((m) => m.clicks), 1);
    const spend = Math.max(...metrics.map((m) => m.spend), 1);
    return { maxImpressions: impressions, maxClicks: clicks, maxSpend: spend };
  }, [metrics]);

  if (metrics.length === 0) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        No performance data for this period.
      </p>
    );
  }

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {summary && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Eye className="size-4" />
                  <span className="text-xs font-medium">Impressions</span>
                </div>
                <p className="mt-1 text-xl font-semibold tabular-nums">
                  {formatNumber(summary.totalImpressions)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MousePointer className="size-4" />
                  <span className="text-xs font-medium">Clicks</span>
                </div>
                <p className="mt-1 text-xl font-semibold tabular-nums">
                  {formatNumber(summary.totalClicks)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Target className="size-4" />
                  <span className="text-xs font-medium">Conversions</span>
                </div>
                <p className="mt-1 text-xl font-semibold tabular-nums">
                  {formatNumber(summary.totalConversions)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <DollarSign className="size-4" />
                  <span className="text-xs font-medium">Spend</span>
                </div>
                <p className="mt-1 text-xl font-semibold tabular-nums">
                  {formatCurrency(summary.totalSpend)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <BarChart2 className="size-4" />
                  <span className="text-xs font-medium">CTR</span>
                </div>
                <p className="mt-1 text-xl font-semibold tabular-nums">
                  {formatPercent(summary.ctr)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <TrendingUp className="size-4" />
                  <span className="text-xs font-medium">Conv. rate</span>
                </div>
                <p className="mt-1 text-xl font-semibold tabular-nums">
                  {formatPercent(summary.conversionRate)}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="space-y-6">
          <BarChartSection
            title="Impressions over time"
            dataKey="impressions"
            metrics={metrics}
            maxVal={maxImpressions}
            barColor="bg-chart-1"
            formatter={formatNumber}
          />
          <BarChartSection
            title="Clicks over time"
            dataKey="clicks"
            metrics={metrics}
            maxVal={maxClicks}
            barColor="bg-chart-2"
            formatter={formatNumber}
          />
          <BarChartSection
            title="Spend over time"
            dataKey="spend"
            metrics={metrics}
            maxVal={maxSpend}
            barColor="bg-chart-4"
            formatter={formatCurrency}
          />
        </div>
      </div>
    </TooltipProvider>
  );
}
