"use client";

import * as React from "react";
import { Check, Pencil, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}

export function TaskCard({
  task,
  onToggleComplete,
  onDelete,
  onEdit,
}: TaskCardProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(task.id);
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <>
      <Card
        className={cn(
          "group transition-all duration-normal",
          task.completed && "opacity-70"
        )}
        hoverable
        padding="md"
      >
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggleComplete(task.id)}
            className={cn(
              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-all duration-fast",
              task.completed
                ? "border-primary-600 bg-primary-600 text-white"
                : "border-gray-300 hover:border-primary-600"
            )}
            aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
          >
            {task.completed && <Check className="h-3 w-3" />}
          </button>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <h3
              className={cn(
                "font-medium text-gray-900 truncate",
                task.completed && "text-gray-500 line-through"
              )}
            >
              {task.title}
            </h3>
            {task.description && (
              <p
                className={cn(
                  "mt-1 text-sm text-gray-500 line-clamp-2",
                  task.completed && "text-gray-400"
                )}
              >
                {task.description}
              </p>
            )}
            {(task.startDate || task.endDate) && (
              <div className="mt-1 text-xs text-gray-500 flex flex-wrap gap-2">
                {task.startDate && (
                  <span className="inline-flex items-center">
                    <span className="mr-1">📅 Start:</span>
                    <span>{new Date(task.startDate).toLocaleDateString()}</span>
                  </span>
                )}
                {task.endDate && (
                  <span className="inline-flex items-center">
                    <span className="mr-1">🏁 End:</span>
                    <span>{new Date(task.endDate).toLocaleDateString()}</span>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Actions - always visible on mobile, visible on hover for desktop */}
          <div className="flex shrink-0 items-center gap-1 opacity-100 sm:opacity-0 transition-opacity duration-fast sm:group-hover:opacity-100 sm:gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(task.id)}
              aria-label="Edit task"
              className="h-8 w-8 p-0"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDeleteConfirm(true)}
              aria-label="Delete task"
              className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      <ConfirmDialog
        open={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete task"
        description="Are you sure you want to delete this task? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        loading={isDeleting}
      />
    </>
  );
}
