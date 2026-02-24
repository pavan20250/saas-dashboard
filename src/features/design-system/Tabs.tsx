"use client";

import { cn } from "@/shared/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  activeId: string;
  onTabChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeId, onTabChange, className }: TabsProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="border-b border-slate-200">
        <nav className="flex gap-1" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeId === tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "px-4 py-3 text-sm font-medium rounded-t-lg transition-colors",
                activeId === tab.id
                  ? "bg-slate-100 text-indigo-600 border-b-2 border-indigo-600 -mb-px"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="py-4" role="tabpanel">
        {tabs.find((t) => t.id === activeId)?.content}
      </div>
    </div>
  );
}
