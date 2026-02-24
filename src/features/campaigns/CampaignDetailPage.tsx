"use client";

import { useState } from "react";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { OverviewTab } from "./overview/OverviewTab";
import { AssetsTab } from "./assets/AssetsTab";
import { PerformanceTab } from "./performance/PerformanceTab";

export interface CampaignDetailPageProps {
  campaignId: string;
}

export function CampaignDetailPage({ campaignId }: CampaignDetailPageProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild className="-ml-1 gap-1 text-muted-foreground hover:text-foreground text-xs">
          <Link href="/dashboard">
            <ArrowLeftIcon className="size-4" />
            Back to campaigns
          </Link>
        </Button>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-3">
        <TabsList variant="line" className="w-full justify-start border-b border-border bg-transparent p-0">
          <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none">
            Overview
          </TabsTrigger>
          <TabsTrigger value="assets" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none">
            Assets
          </TabsTrigger>
          <TabsTrigger value="performance" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none">
            Performance
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-0">
          <OverviewTab campaignId={campaignId} />
        </TabsContent>
        <TabsContent value="assets" className="mt-0">
          <AssetsTab campaignId={campaignId} />
        </TabsContent>
        <TabsContent value="performance" className="mt-0">
          <PerformanceTab campaignId={campaignId} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
