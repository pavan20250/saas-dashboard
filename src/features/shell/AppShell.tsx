"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboardIcon, FolderIcon, BriefcaseIcon } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

const navItems: { href: string; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { href: "/dashboard", label: "Campaigns", icon: FolderIcon },
  { href: "/dashboard/jobs", label: "Jobs", icon: BriefcaseIcon },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="border-r border-sidebar-border">
        <SidebarHeader className="border-b border-sidebar-border px-3 py-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 text-sidebar-foreground font-semibold tracking-tight"
          >
            <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <LayoutDashboardIcon className="size-4" />
            </div>
            <span className="truncate group-data-[collapsible=icon]:hidden">SaaS Dashboard</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map((item) => {
                  const isActive =
                    pathname === item.href || pathname.startsWith(item.href + "/");
                  const Icon = item.icon;
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link href={item.href} className="flex items-center gap-2.5">
                          <Icon className="size-4 shrink-0" />
                          {item.label}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="min-h-0">
        <header className="sticky top-0 z-10 flex h-11 shrink-0 items-center gap-4 border-b border-border bg-card/95 px-3 backdrop-blur supports-[backdrop-filter]:bg-card/80 md:px-4">
          <h1 className="text-lg font-semibold text-foreground tracking-tight truncate">
            {pathname.startsWith("/dashboard/campaigns")
              ? "Campaign detail"
              : pathname === "/dashboard/jobs"
                ? "Jobs"
                : "Campaigns"}
          </h1>
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-auto p-3 md:p-4">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
