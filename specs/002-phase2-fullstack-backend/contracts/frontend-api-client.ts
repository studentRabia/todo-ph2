/**
 * Frontend API Client Contract
 *
 * This file defines the TypeScript interfaces and function signatures
 * for the frontend API client layer.
 *
 * Feature: 002-phase2-fullstack-backend
 * Date: 2026-01-08
 */

// =============================================================================
// Type Definitions
// =============================================================================

/** User object returned from API */
export interface User {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

/** Task object returned from API */
export interface Task {
  id: string;
  title: string;
  description: string | null;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
}

/** Auth response containing user and token */
export interface AuthData {
  user: User;
  token: string;
}

/** Health check response */
export interface HealthData {
  status: 'healthy' | 'unhealthy';
  database: 'connected' | 'disconnected';
  version: string;
}

/** Error detail structure */
export interface ApiErrorDetail {
  code: string;
  message: string;
}

// =============================================================================
// API Response Types
// =============================================================================

/** Successful API response wrapper */
export interface ApiSuccess<T> {
  success: true;
  data: T;
}

/** Error API response wrapper */
export interface ApiError {
  success: false;
  error: ApiErrorDetail;
}

/** Union type for all API responses */
export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// =============================================================================
// Request Types
// =============================================================================

/** Registration request body */
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

/** Login request body */
export interface LoginRequest {
  email: string;
  password: string;
}

/** Create task request body */
export interface TaskCreateRequest {
  title: string;
  description?: string;
}

/** Update task request body (all fields optional) */
export interface TaskUpdateRequest {
  title?: string;
  description?: string;
  is_completed?: boolean;
}

// =============================================================================
// API Client Interface
// =============================================================================

/**
 * API Client Contract
 *
 * All methods return promises that resolve to ApiResponse types.
 * The implementation must:
 * - Attach JWT token to protected endpoints
 * - Handle network errors gracefully
 * - Return consistent response format
 */
export interface IApiClient {
  // Auth endpoints
  register(data: RegisterRequest): Promise<ApiResponse<AuthData>>;
  login(data: LoginRequest): Promise<ApiResponse<AuthData>>;
  getCurrentUser(): Promise<ApiResponse<User>>;

  // Task endpoints
  listTasks(): Promise<ApiResponse<Task[]>>;
  createTask(data: TaskCreateRequest): Promise<ApiResponse<Task>>;
  getTask(taskId: string): Promise<ApiResponse<Task>>;
  updateTask(taskId: string, data: TaskUpdateRequest): Promise<ApiResponse<Task>>;
  deleteTask(taskId: string): Promise<ApiResponse<{ message: string }>>;

  // Health
  healthCheck(): Promise<ApiResponse<HealthData>>;
}

// =============================================================================
// Error Codes
// =============================================================================

export const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  TOKEN_INVALID: 'TOKEN_INVALID',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  EMAIL_EXISTS: 'EMAIL_EXISTS',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR', // Client-side error for network failures
} as const;

export type ErrorCode = typeof ErrorCodes[keyof typeof ErrorCodes];

// =============================================================================
// Type Guards
// =============================================================================

/** Type guard to check if response is successful */
export function isApiSuccess<T>(response: ApiResponse<T>): response is ApiSuccess<T> {
  return response.success === true;
}

/** Type guard to check if response is an error */
export function isApiError<T>(response: ApiResponse<T>): response is ApiError {
  return response.success === false;
}

// =============================================================================
// Implementation Notes
// =============================================================================

/**
 * Implementation Requirements:
 *
 * 1. Base URL Configuration
 *    - Use NEXT_PUBLIC_API_URL environment variable
 *    - Default to http://localhost:8000
 *
 * 2. Token Management
 *    - Store token in auth context (not localStorage for security)
 *    - Attach to protected endpoints via Authorization header
 *    - Format: "Bearer <token>"
 *
 * 3. Error Handling
 *    - Catch network errors and return NETWORK_ERROR code
 *    - Parse JSON errors from server
 *    - Never throw exceptions, always return ApiResponse
 *
 * 4. Headers
 *    - Always set Content-Type: application/json
 *    - Set Authorization for protected endpoints
 *
 * Example Implementation:
 * ```typescript
 * const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
 *
 * async function apiFetch<T>(
 *   endpoint: string,
 *   options: RequestInit = {},
 *   token?: string
 * ): Promise<ApiResponse<T>> {
 *   try {
 *     const response = await fetch(`${API_BASE}${endpoint}`, {
 *       ...options,
 *       headers: {
 *         'Content-Type': 'application/json',
 *         ...(token && { Authorization: `Bearer ${token}` }),
 *         ...options.headers,
 *       },
 *     });
 *     return response.json();
 *   } catch (error) {
 *     return {
 *       success: false,
 *       error: { code: 'NETWORK_ERROR', message: 'Unable to connect to server' },
 *     };
 *   }
 * }
 * ```
 */
