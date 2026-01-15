// ===============================
// USER TYPES
// ===============================

export type UserRole = "USER" | "ADMIN";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;

  isDeleted?: boolean;

  createdAt?: string;
  updatedAt?: string;
}

// ===============================
// AUTH PAYLOADS
// ===============================

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

// ===============================
// API RESPONSES
// ===============================

export interface AuthResponse {
  token: string;
  user: User;
}
