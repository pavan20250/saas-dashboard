"use client";

import { useEffect } from "react";
import type { Resolver } from "react-hook-form";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormInput } from "@/components/ui/form-input";
import { FormSelect } from "@/components/ui/form-select";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import type { CampaignOverviewFormData } from "@/shared/types/campaign";

const schema = z.object({
  name: z.string().min(1, "Name is required").max(200, "Name too long"),
  description: z.string().max(2000).optional().or(z.literal("")),
  channel: z.string().min(1, "Channel is required"),
  budget: z.coerce.number().min(0, "Budget must be non-negative"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  targetAudience: z.string().max(100).optional().or(z.literal("")),
});

interface FormData {
  name: string;
  description: string;
  channel: string;
  budget: number;
  startDate: string;
  endDate: string;
  targetAudience: string;
}

const channelOptions = [
  { value: "Email", label: "Email" },
  { value: "Social", label: "Social" },
  { value: "Display", label: "Display" },
  { value: "Search", label: "Search" },
  { value: "Video", label: "Video" },
];

export interface OverviewFormProps {
  initialData: CampaignOverviewFormData;
  onSave: (data: CampaignOverviewFormData) => Promise<void>;
  onDirtyChange?: (dirty: boolean) => void;
}

export function OverviewForm({
  initialData,
  onSave,
  onDirtyChange,
}: OverviewFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema) as Resolver<FormData>,
    defaultValues: {
      name: initialData.name,
      description: initialData.description ?? "",
      channel: initialData.channel,
      budget: initialData.budget,
      startDate: initialData.startDate.slice(0, 10),
      endDate: initialData.endDate.slice(0, 10),
      targetAudience: initialData.targetAudience ?? "",
    },
  });

  useEffect(() => {
    reset({
      name: initialData.name,
      description: initialData.description ?? "",
      channel: initialData.channel,
      budget: initialData.budget,
      startDate: initialData.startDate.slice(0, 10),
      endDate: initialData.endDate.slice(0, 10),
      targetAudience: initialData.targetAudience ?? "",
    });
  }, [initialData, reset]);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  const onSubmit = async (data: FormData) => {
    await onSave({
      name: data.name,
      description: data.description ?? "",
      channel: data.channel,
      budget: data.budget,
      startDate: data.startDate,
      endDate: data.endDate,
      targetAudience: data.targetAudience ?? "",
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
      <FormInput
        label="Campaign name"
        {...register("name")}
        error={errors.name?.message}
      />
      <div className="space-y-2">
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Description
        </label>
        <textarea
          {...register("description")}
          rows={3}
          className="border-input bg-transparent flex min-h-20 w-full rounded-md border px-3 py-2 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {errors.description && (
          <p className="text-sm text-destructive" role="alert">{errors.description.message}</p>
        )}
      </div>
      <Controller
        name="channel"
        control={control}
        render={({ field }) => (
          <FormSelect
            label="Channel"
            options={channelOptions}
            value={field.value}
            onValueChange={field.onChange}
            error={errors.channel?.message}
          />
        )}
      />
      <FormInput
        label="Budget ($)"
        type="number"
        {...register("budget")}
        error={errors.budget?.message}
      />
      <FormInput
        label="Start date"
        type="date"
        {...register("startDate")}
        error={errors.startDate?.message}
      />
      <FormInput
        label="End date"
        type="date"
        {...register("endDate")}
        error={errors.endDate?.message}
      />
      <FormInput
        label="Target audience"
        {...register("targetAudience")}
        error={errors.targetAudience?.message}
      />
      <div className="pt-2">
        <Button type="submit" disabled={!isDirty || isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Saving...
            </>
          ) : (
            "Save changes"
          )}
        </Button>
      </div>
    </form>
  );
}
