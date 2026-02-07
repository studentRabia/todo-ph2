"use client";

import * as React from "react";
import { TaskCard } from "./task-card";
import { EmptyState } from "./empty-state";
import { SkeletonCard } from "@/components/ui/skeleton";
import type { Task } from "@/types";

interface TaskListProps {
  tasks: Task[];
  loading?: boolean;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onAddTask?: () => void;
}

export function TaskList({
  tasks,
  loading = false,
  onToggleComplete,
  onDelete,
  onEdit,
  onAddTask,
}: TaskListProps) {
  // Show skeleton loading state
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  // Show empty state when no tasks
  if (tasks.length === 0) {
    return (
      <EmptyState
        title="No tasks yet"
        description="Create your first task to get started and stay organized."
        action={
          onAddTask
            ? {
                label: "Add Task",
                onClick: onAddTask,
              }
            : undefined
        }
        illustration="tasks"
      />
    );
  }

  // Separate completed and pending tasks
  const pendingTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="space-y-6">
      {/* Pending tasks */}
      {pendingTasks.length > 0 && (
        <div className="space-y-3">
          {pendingTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}

      {/* Completed tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-gray-500">
            Completed ({completedTasks.length})
          </h2>
          {completedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}
