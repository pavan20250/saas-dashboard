"use client";

import { formatNumber } from "@/shared/lib/utils";
import type { Asset } from "@/shared/types/asset";

export interface AssetListProps {
  assets: Asset[];
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AssetList({ assets }: AssetListProps) {
  if (assets.length === 0) return null;

  return (
    <ul className="mt-4 space-y-2">
      {assets.map((a) => (
        <li
          key={a.id}
          className="flex items-center justify-between py-2 px-4 rounded-lg bg-slate-50 border border-slate-100"
        >
          <span className="font-medium text-slate-800 truncate">{a.name}</span>
          <span className="text-sm text-slate-500">{formatBytes(a.size)}</span>
          {a.status === "uploading" && (
            <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${a.progress}%` }}
              />
            </div>
          )}
          {a.status === "ready" && (
            <span className="text-xs text-green-600 font-medium">Ready</span>
          )}
          {a.status === "failed" && (
            <span className="text-xs text-red-600 font-medium">Failed</span>
          )}
        </li>
      ))}
    </ul>
  );
}
