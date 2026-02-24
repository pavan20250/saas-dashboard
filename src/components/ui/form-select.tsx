"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/shared/lib/utils";

export interface FormSelectOption {
  value: string;
  label: string;
}

export interface FormSelectProps {
  label?: string;
  options: FormSelectOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  placeholder?: string;
  error?: string;
  id?: string;
  disabled?: boolean;
  className?: string;
  "aria-invalid"?: boolean;
}

function FormSelect({
  label,
  options,
  value,
  onValueChange,
  onChange,
  placeholder = "Select...",
  error,
  id,
  disabled,
  className,
  "aria-invalid": ariaInvalid,
}: FormSelectProps) {
  const selectId = id ?? label?.toLowerCase().replace(/\s/g, "-");
  const handleChange = (v: string) => {
    onValueChange?.(v);
    if (onChange) {
      const synthetic = { target: { value: v } } as React.ChangeEvent<HTMLSelectElement>;
      onChange(synthetic);
    }
  };
  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {label && (
        <Label htmlFor={selectId} className="text-foreground">
          {label}
        </Label>
      )}
      <Select
        value={value ?? ""}
        onValueChange={handleChange}
        disabled={disabled}
      >
        <SelectTrigger
          id={selectId}
          aria-invalid={ariaInvalid ?? !!error}
          className={cn(
            "w-full",
            error && "border-destructive focus-visible:ring-destructive/20"
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export { FormSelect };
