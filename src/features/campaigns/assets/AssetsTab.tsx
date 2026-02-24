"use client";

import { useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { AssetUploadZone } from "./AssetUploadZone";
import { AssetList } from "./AssetList";
import { useAssets } from "@/shared/hooks/useAssets";

export interface AssetsTabProps {
  campaignId: string;
}

export function AssetsTab({ campaignId }: AssetsTabProps) {
  const { assets, isLoading, error, upload } = useAssets(campaignId);
  const [confirmModal, setConfirmModal] = useState<{
    files: { name: string; size: number; type: string }[];
  } | null>(null);

  const handleFilesSelected = useCallback(
    (files: { name: string; size: number; type: string }[]) => {
      setConfirmModal({ files });
    },
    []
  );

  const handleConfirmUpload = useCallback(async () => {
    if (!confirmModal) return;
    for (const f of confirmModal.files) {
      await upload(f.name, f.size, f.type);
    }
    setConfirmModal(null);
  }, [confirmModal, upload]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-destructive text-sm" role="alert">
        {error.message}
      </p>
    );
  }

  return (
    <div>
      <AssetUploadZone onFilesSelected={handleFilesSelected} />

      {assets.length === 0 ? (
        <Card className="py-8">
          <CardContent className="flex flex-col items-center justify-center gap-2 pt-4 text-center text-muted-foreground">
            <p className="font-medium text-foreground">No assets yet</p>
            <p className="text-sm">Upload files using the drop zone above.</p>
          </CardContent>
        </Card>
      ) : (
        <AssetList assets={assets} />
      )}

      <Dialog open={!!confirmModal} onOpenChange={(open) => !open && setConfirmModal(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm upload</DialogTitle>
          </DialogHeader>
          {confirmModal && (
            <p className="text-muted-foreground text-sm">
              You are about to upload {confirmModal.files.length} file(s). This is a simulation;
              no files will be sent to a server.
            </p>
          )}
          <DialogFooter showCloseButton={false}>
            <Button variant="secondary" onClick={() => setConfirmModal(null)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmUpload}>
              Upload {confirmModal?.files.length ?? 0} file(s)
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
