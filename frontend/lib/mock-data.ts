import { User, Task, AuthSession } from "@/types";

// Mock user for development
export const mockUser: User = {
  id: "user-1",
  email: "john@example.com",
  name: "John Doe",
  avatarUrl: undefined,
  createdAt: new Date().toISOString(),
};

// Mock auth session
export const mockAuthSession: AuthSession = {
  user: mockUser,
  token: "mock-jwt-token",
  expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
};

// Mock tasks for development
export const mockTasks: Task[] = [
  {
    id: "task-1",
    title: "Review project requirements",
    description: "Go through the spec document and identify key features",
    completed: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    userId: "user-1",
  },
  {
    id: "task-2",
    title: "Set up development environment",
    description: "Install Node.js, configure VS Code, and clone the repository",
    completed: true,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    userId: "user-1",
  },
  {
    id: "task-3",
    title: "Design the authentication flow",
    description: "Create wireframes for login and registration pages",
    completed: false,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    userId: "user-1",
  },
  {
    id: "task-4",
    title: "Implement task dashboard UI",
    description: "Build the main dashboard with task cards and filtering",
    completed: false,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    userId: "user-1",
  },
  {
    id: "task-5",
    title: "Write unit tests for components",
    description: "Ensure all UI components have proper test coverage",
    completed: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    userId: "user-1",
  },
];

// Empty tasks array for testing empty state
export const emptyTasks: Task[] = [];

// Helper to simulate API delay
export const simulateDelay = (ms: number = 500): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// Mock API functions
export const mockApi = {
  login: async (email: string, password: string): Promise<AuthSession> => {
    await simulateDelay();
    if (email === "test@example.com" && password === "password123") {
      return mockAuthSession;
    }
    throw new Error("Invalid email or password");
  },

  register: async (
    name: string,
    email: string,
    password: string
  ): Promise<AuthSession> => {
    await simulateDelay();
    return {
      ...mockAuthSession,
      user: { ...mockUser, name, email },
    };
  },

  getTasks: async (): Promise<Task[]> => {
    await simulateDelay();
    return mockTasks;
  },

  toggleTaskComplete: async (taskId: string): Promise<Task> => {
    await simulateDelay(200);
    const task = mockTasks.find((t) => t.id === taskId);
    if (!task) throw new Error("Task not found");
    return { ...task, completed: !task.completed, updatedAt: new Date().toISOString() };
  },

  deleteTask: async (taskId: string): Promise<void> => {
    await simulateDelay(300);
    const index = mockTasks.findIndex((t) => t.id === taskId);
    if (index === -1) throw new Error("Task not found");
    // In real app, this would delete from backend
  },
};
