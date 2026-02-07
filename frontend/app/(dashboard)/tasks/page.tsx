"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TaskList } from "@/components/tasks/task-list";
import { TaskFilters } from "@/components/tasks/task-filters";
import { taskApi } from "@/lib/api-client";
import type { Task } from "@/types";

export default function TasksPage() {
  const [tasks, setTasks] = React.useState<Task[]>([]);
  const [loading, setLoading] = React.useState(true);

  // State for filters
  const [filters, setFilters] = React.useState({
    completed: null as string | null,
    title: null as string | null,
    startDate: null as Date | null,
    endDate: null as Date | null,
  });

  // Fetch tasks with filters
  React.useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        // Format dates for API
        const startDateString = filters.startDate ? filters.startDate.toISOString() : null;
        const endDateString = filters.endDate ? filters.endDate.toISOString() : null;

        const tasksData = await taskApi.getTasks(
          filters.completed as boolean | null,
          filters.title,
          startDateString,
          endDateString
        );
        setTasks(tasksData);
      } catch (error) {
        console.error("Failed to fetch tasks:", error);
        // Optionally set an error state here
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [filters]);

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  const handleToggleComplete = async (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    // Optimistic update
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
          : t
      )
    );

    try {
      await taskApi.toggleTaskCompletion(taskId, !task.completed);
    } catch (error) {
      // Rollback on error
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId
            ? { ...t, completed: task.completed } // revert to original state
            : t
        )
      );
      console.error("Failed to toggle task:", error);
    }
  };

  const handleDelete = async (taskId: string) => {
    // Optimistic update
    const taskToDelete = tasks.find((t) => t.id === taskId);
    setTasks((prev) => prev.filter((task) => task.id !== taskId));

    try {
      await taskApi.deleteTask(taskId);
    } catch (error) {
      // Rollback on error
      if (taskToDelete) {
        setTasks((prev) => [...prev, taskToDelete]);
      }
      console.error("Failed to delete task:", error);
    }
  };

  const [editingTaskId, setEditingTaskId] = React.useState<string | null>(null);
  const [editTitle, setEditTitle] = React.useState("");
  const [editDescription, setEditDescription] = React.useState("");
  const [editStartDate, setEditStartDate] = React.useState<string | null>(null);
  const [editEndDate, setEditEndDate] = React.useState<string | null>(null);

  const handleEdit = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      setEditingTaskId(taskId);
      setEditTitle(task.title);
      setEditDescription(task.description || "");
      setEditStartDate(task.startDate || null);
      setEditEndDate(task.endDate || null);
    }
  };

  const handleSaveEdit = async () => {
    if (!editingTaskId) return;

    const task = tasks.find(t => t.id === editingTaskId);
    if (!task) return;

    try {
      const updatedTask = await taskApi.updateTask(editingTaskId, {
        title: editTitle,
        description: editDescription,
        startDate: editStartDate,
        endDate: editEndDate,
      });

      setTasks(prev =>
        prev.map(t =>
          t.id === editingTaskId ? updatedTask : t
        )
      );

      setEditingTaskId(null);
      setEditTitle("");
      setEditDescription("");
      setEditStartDate(null);
      setEditEndDate(null);
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const [showAddDialog, setShowAddDialog] = React.useState(false);
  const [newTaskTitle, setNewTaskTitle] = React.useState("");
  const [newTaskDescription, setNewTaskDescription] = React.useState("");
  const [newTaskStartDate, setNewTaskStartDate] = React.useState<string | null>(null);
  const [newTaskEndDate, setNewTaskEndDate] = React.useState<string | null>(null);

  const handleAddTask = () => {
    setShowAddDialog(true);
    setNewTaskTitle("");
    setNewTaskDescription("");
    setNewTaskStartDate(null);
    setNewTaskEndDate(null);
  };

  const handleSaveNewTask = async () => {
    if (!newTaskTitle.trim()) return;

    try {
      const newTask = await taskApi.createTask({
        title: newTaskTitle,
        description: newTaskDescription,
        completed: false,
        startDate: newTaskStartDate,
        endDate: newTaskEndDate,
      });

      setTasks(prev => [...prev, newTask]);

      setShowAddDialog(false);
      setNewTaskTitle("");
      setNewTaskDescription("");
      setNewTaskStartDate(null);
      setNewTaskEndDate(null);
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Tasks</h1>
          <p className="mt-1 text-sm text-gray-500">
            {loading
              ? "Loading your tasks..."
              : `${tasks.filter((t) => !t.completed).length} tasks remaining`}
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={handleAddTask}
        >
          Add Task
        </Button>
      </div>

      {/* Filters */}
      <TaskFilters filters={filters} onFiltersChange={handleFiltersChange} />

      {/* Task list */}
      <TaskList
        tasks={tasks}
        loading={loading}
        onToggleComplete={handleToggleComplete}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onAddTask={handleAddTask}
      />

      {/* Add Task Dialog */}
      {showAddDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-semibold mb-4">Add New Task</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  id="title"
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter task title"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="description"
                  value={newTaskDescription}
                  onChange={(e) => setNewTaskDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter task description (optional)"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <input
                    id="start-date"
                    type="date"
                    value={newTaskStartDate || ""}
                    onChange={(e) => setNewTaskStartDate(e.target.value || null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="end-date" className="block text-sm font-medium text-gray-700 mb-1">
                    End Date
                  </label>
                  <input
                    id="end-date"
                    type="date"
                    value={newTaskEndDate || ""}
                    onChange={(e) => setNewTaskEndDate(e.target.value || null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <Button
                variant="secondary"
                onClick={() => {
                  setShowAddDialog(false);
                  setNewTaskTitle("");
                  setNewTaskDescription("");
                  setNewTaskStartDate(null);
                  setNewTaskEndDate(null);
                }}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleSaveNewTask}
                disabled={!newTaskTitle.trim()}
              >
                Add Task
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Task Dialog */}
      {editingTaskId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-semibold mb-4">Edit Task</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  id="edit-title"
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter task title"
                />
              </div>

              <div>
                <label htmlFor="edit-description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="edit-description"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter task description (optional)"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="edit-start-date" className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <input
                    id="edit-start-date"
                    type="date"
                    value={editStartDate || ""}
                    onChange={(e) => setEditStartDate(e.target.value || null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="edit-end-date" className="block text-sm font-medium text-gray-700 mb-1">
                    End Date
                  </label>
                  <input
                    id="edit-end-date"
                    type="date"
                    value={editEndDate || ""}
                    onChange={(e) => setEditEndDate(e.target.value || null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <Button
                variant="secondary"
                onClick={() => {
                  setEditingTaskId(null);
                  setEditTitle("");
                  setEditDescription("");
                  setEditStartDate(null);
                  setEditEndDate(null);
                }}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleSaveEdit}
                disabled={!editTitle.trim()}
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
