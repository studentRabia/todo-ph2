"use client";

import * as React from "react";
import { ClipboardList, Search, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  illustration?: "tasks" | "search" | "error";
  className?: string;
}

const illustrations = {
  tasks: ClipboardList,
  search: Search,
  error: AlertCircle,
};

export function EmptyState({
  title,
  description,
  action,
  illustration = "tasks",
  className,
}: EmptyStateProps) {
  const Icon = illustrations[illustration];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-12 text-center",
        className
      )}
    >
      {/* Illustration */}
      <div className="mb-4 rounded-full bg-gray-100 p-4">
        <Icon className="h-12 w-12 text-gray-400" strokeWidth={1.5} />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>

      {/* Description */}
      <p className="mt-1 max-w-sm text-sm text-gray-500">{description}</p>

      {/* Action button */}
      {action && (
        <Button
          variant="primary"
          className="mt-6"
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
