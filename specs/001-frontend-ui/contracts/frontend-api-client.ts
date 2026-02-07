/**
 * Frontend API Client Contract
 *
 * This file defines the TypeScript types and API client interface
 * that the frontend must implement to communicate with the backend.
 *
 * Source: Backend OpenAPI spec at specs/002-phase2-fullstack-backend/contracts/api-openapi.yaml
 * Feature: 001-frontend-ui
 * Date: 2026-01-08
 */

// =============================================================================
// Core Entity Types
// =============================================================================

/**
 * User entity as returned by the API
 */
export interface User {
  id: string;           // UUID
  name: string;         // 1-100 characters
  email: string;        // Valid email format
  created_at: string;   // ISO 8601 timestamp
}

/**
 * Task entity as returned by the API
 */
export interface Task {
  id: string;              // UUID
  title: string;           // 1-255 characters
  description: string | null;  // Optional, max 10,000 chars
  is_completed: boolean;   // Completion status
  created_at: string;      // ISO 8601 timestamp
  updated_at: string;      // ISO 8601 timestamp
}

// =============================================================================
// API Request Types
// =============================================================================

/**
 * POST /api/auth/register request body
 */
export interface RegisterRequest {
  name: string;      // Required, 1-100 chars
  email: string;     // Required, valid email
  password: string;  // Required, min 8 chars
}

/**
 * POST /api/auth/login request body
 */
export interface LoginRequest {
  email: string;     // Required, valid email
  password: string;  // Required
}

/**
 * POST /api/tasks request body
 */
export interface TaskCreateRequest {
  title: string;              // Required, 1-255 chars
  description?: string | null; // Optional, max 10,000 chars
}

/**
 * PATCH /api/tasks/{id} request body
 * All fields optional - only include fields to update
 */
export interface TaskUpdateRequest {
  title?: string;              // 1-255 chars if provided
  description?: string | null; // Max 10,000 chars if provided
  is_completed?: boolean;      // Completion status
}

// =============================================================================
// API Response Types
// =============================================================================

/**
 * Standard success response wrapper
 */
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

/**
 * Standard error response wrapper
 */
export interface ApiErrorResponse {
  success: false;
  error: {
    code: ErrorCode;
    message: string;
  };
}

/**
 * Union type for all API responses
 */
export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

/**
 * Error codes returned by the API
 */
export type ErrorCode =
  | 'VALIDATION_ERROR'     // 400 - Invalid request body
  | 'INVALID_CREDENTIALS'  // 401 - Wrong email/password
  | 'TOKEN_EXPIRED'        // 401 - JWT expired
  | 'TOKEN_INVALID'        // 401 - Malformed JWT
  | 'UNAUTHORIZED'         // 401 - No token provided
  | 'FORBIDDEN'            // 403 - No permission
  | 'NOT_FOUND'            // 404 - Resource not found
  | 'EMAIL_EXISTS'         // 409 - Email already registered
  | 'INTERNAL_ERROR';      // 500 - Server error

// =============================================================================
// Specific Response Data Types
// =============================================================================

/**
 * Auth response data (login/register)
 */
export interface AuthData {
  user: User;
  token: string;
}

/**
 * Health check response data
 */
export interface HealthData {
  status: 'healthy' | 'unhealthy';
  database: 'connected' | 'disconnected';
  version: string;
}

/**
 * Delete operation response data
 */
export interface DeleteData {
  message: string;
}

// =============================================================================
// API Client Interface
// =============================================================================

/**
 * API Client configuration
 */
export interface ApiClientConfig {
  baseUrl: string;  // e.g., 'http://localhost:8000'
}

/**
 * API Client interface that must be implemented
 */
export interface IApiClient {
  // Configuration
  readonly baseUrl: string;

  // Token management
  setToken(token: string): void;
  clearToken(): void;
  getToken(): string | null;

  // Auth endpoints
  register(data: RegisterRequest): Promise<ApiResponse<AuthData>>;
  login(data: LoginRequest): Promise<ApiResponse<AuthData>>;
  getMe(): Promise<ApiResponse<User>>;
  logout(): void;  // Client-side only

  // Task endpoints
  getTasks(): Promise<ApiResponse<Task[]>>;
  getTask(id: string): Promise<ApiResponse<Task>>;
  createTask(data: TaskCreateRequest): Promise<ApiResponse<Task>>;
  updateTask(id: string, data: TaskUpdateRequest): Promise<ApiResponse<Task>>;
  deleteTask(id: string): Promise<ApiResponse<DeleteData>>;

  // Health endpoint
  getHealth(): Promise<ApiResponse<HealthData>>;
}

// =============================================================================
// Helper Type Guards
// =============================================================================

/**
 * Type guard to check if response is successful
 */
export function isSuccess<T>(response: ApiResponse<T>): response is ApiSuccessResponse<T> {
  return response.success === true;
}

/**
 * Type guard to check if response is an error
 */
export function isError<T>(response: ApiResponse<T>): response is ApiErrorResponse {
  return response.success === false;
}

// =============================================================================
// Error Message Mapping
// =============================================================================

/**
 * Human-readable error messages for each error code
 */
export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  VALIDATION_ERROR: 'Please check your input and try again.',
  INVALID_CREDENTIALS: 'Invalid email or password',
  TOKEN_EXPIRED: 'Your session has expired. Please log in again.',
  TOKEN_INVALID: 'Your session has expired. Please log in again.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  EMAIL_EXISTS: 'An account with this email already exists',
  INTERNAL_ERROR: 'Something went wrong. Please try again.',
};

// =============================================================================
// API Endpoints
// =============================================================================

/**
 * API endpoint paths (relative to base URL)
 */
export const API_ENDPOINTS = {
  // Auth
  REGISTER: '/api/auth/register',
  LOGIN: '/api/auth/login',
  ME: '/api/auth/me',

  // Tasks
  TASKS: '/api/tasks',
  TASK: (id: string) => `/api/tasks/${id}`,

  // Health
  HEALTH: '/api/health',
} as const;
