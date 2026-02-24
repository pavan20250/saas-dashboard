"use client";

import { useCallback, useState } from "react";

export interface AssetUploadZoneProps {
  onFilesSelected: (files: { name: string; size: number; type: string }[]) => void;
  disabled?: boolean;
}

export function AssetUploadZone({ onFilesSelected, disabled }: AssetUploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      if (disabled) return;
      const files = Array.from(e.dataTransfer.files).map((f) => ({
        name: f.name,
        size: f.size,
        type: f.type,
      }));
      if (files.length) onFilesSelected(files);
    },
    [onFilesSelected, disabled]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files?.length) return;
      const list = Array.from(files).map((f) => ({
        name: f.name,
        size: f.size,
        type: f.type,
      }));
      onFilesSelected(list);
      e.target.value = "";
    },
    [onFilesSelected]
  );

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`
        border-2 border-dashed rounded-xl p-8 text-center transition-colors
        ${isDragOver && !disabled ? "border-indigo-500 bg-indigo-50/50" : "border-slate-200"}
        ${disabled ? "opacity-60 pointer-events-none" : "cursor-pointer hover:border-slate-300"}
      `}
    >
      <input
        type="file"
        multiple
        className="hidden"
        id="asset-upload"
        onChange={handleInputChange}
        disabled={disabled}
      />
      <label htmlFor="asset-upload" className="cursor-pointer">
        <p className="text-slate-600">
          Drag & drop files here, or <span className="text-indigo-600 font-medium">browse</span>
        </p>
      </label>
    </div>
  );
}
