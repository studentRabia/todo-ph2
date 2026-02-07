import { Task } from "@/types";
import { authClient } from "./auth-client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// Get the current user ID from the auth client
const getCurrentUserId = async (): Promise<string> => {
  if (typeof window !== "undefined") {
    try {
      const session = await authClient.getSession();
      if (session?.user) {
        return session.user.id;
      }
    } catch (error) {
      console.error("Error getting user session:", error);
    }
  }
  return "unknown-user";
};

// Get auth token from the auth client
const getAuthToken = async (): Promise<string | null> => {
  if (typeof window !== "undefined") {
    try {
      const session = await authClient.getSession();
      if (session?.session) {
        return session.session.token;
      }
    } catch (error) {
      console.error("Error getting auth token:", error);
      return null;
    }
  }
  return null;
};

// Generic API request helper
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const authToken = await getAuthToken();

  const headers = {
    "Content-Type": "application/json",
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: "Unknown error" }));
    throw new Error(errorData.detail || errorData.message || `HTTP error! status: ${response.status}`);
  }

  // Handle responses that don't have JSON body (like DELETE)
  if (response.status === 204) {
    return null;
  }

  return response.json();
};

// Task API functions
export const taskApi = {
  // Get all tasks for a user with optional filters
  getTasks: async (
    completed?: boolean | null,
    titleFilter?: string | null,
    startDate?: string | null,
    endDate?: string | null
  ): Promise<Task[]> => {
    const userId = await getCurrentUserId();
    let url = `/${userId}/tasks`;

    const params = new URLSearchParams();
    if (completed !== undefined && completed !== null) {
      params.append('completed', completed.toString());
    }
    if (titleFilter) {
      params.append('title', titleFilter);
    }
    if (startDate) {
      params.append('start_date', startDate);
    }
    if (endDate) {
      params.append('end_date', endDate);
    }

    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    const response = await apiRequest(url);
    return response.tasks || []; // The backend returns a TaskListResponse object
  },

  // Create a new task
  createTask: async (taskData: Omit<Task, "id" | "userId" | "createdAt" | "updatedAt">): Promise<Task> => {
    const userId = await getCurrentUserId();
    const response = await apiRequest(`/${userId}/tasks`, {
      method: "POST",
      body: JSON.stringify({
        title: taskData.title,
        description: taskData.description || "",
        start_date: taskData.startDate || null,
        end_date: taskData.endDate || null,
      }),
    });
    return response;
  },

  // Update a task
  updateTask: async (taskId: string, taskData: Partial<Omit<Task, "id" | "userId" | "createdAt" | "updatedAt">>): Promise<Task> => {
    const userId = await getCurrentUserId();
    const response = await apiRequest(`/${userId}/tasks/${taskId}`, {
      method: "PUT",
      body: JSON.stringify({
        title: taskData.title,
        description: taskData.description,
        start_date: taskData.startDate,
        end_date: taskData.endDate,
      }),
    });
    return response;
  },

  // Delete a task
  deleteTask: async (taskId: string): Promise<void> => {
    const userId = await getCurrentUserId();
    await apiRequest(`/${userId}/tasks/${taskId}`, {
      method: "DELETE",
    });
  },

  // Toggle task completion
  toggleTaskCompletion: async (taskId: string, completed: boolean): Promise<Task> => {
    const userId = await getCurrentUserId();
    const response = await apiRequest(`/${userId}/tasks/${taskId}/complete`, {
      method: "PATCH",
      body: JSON.stringify({ completed }),
    });
    return response;
  },
};

// User ID helper (to ensure we're always using the current user's ID)
export const getUserId = async (): Promise<string> => {
  return getCurrentUserId();
};