// ===============================
// APP CONSTANTS
// ===============================

export const APP_NAME = "Todo Management App";

// ===============================
// API
// ===============================

export const API_BASE_URL = "http://localhost:5000/api";

// ===============================
// AUTH
// ===============================

export const TOKEN_KEY = "token";

export const ROLES = {
  USER: "USER",
  ADMIN: "ADMIN",
} as const;

// ===============================
// ROUTES
// ===============================

export const ROUTES = {
  LOGIN: "/login",
  SIGNUP: "/signup",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  ADMIN: "/admin",
};

// ===============================
// PAGINATION
// ===============================

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 5,
  LIMIT_OPTIONS: [5, 10, 20],
};

// ===============================
// TOAST MESSAGES
// ===============================

export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: "Login successful",
  LOGOUT_SUCCESS: "Logged out successfully",
  TODO_CREATED: "Todo created successfully",
  TODO_UPDATED: "Todo updated successfully",
  TODO_DELETED: "Todo deleted successfully",
  PROFILE_UPDATED: "Profile updated successfully",
  ACCOUNT_DELETED: "Account deleted successfully",
  SOMETHING_WENT_WRONG: "Something went wrong",
};

// ===============================
// CONFIRMATION MESSAGES
// ===============================

export const CONFIRM_MESSAGES = {
  DELETE_TODO: "Are you sure you want to delete this todo?",
  DELETE_ACCOUNT:
    "This action will permanently deactivate your account. Continue?",
  DELETE_USER: "Are you sure you want to delete this user?",
};

// ===============================
// EMPTY STATES
// ===============================

export const EMPTY_STATES = {
  TODOS: "No todos found. Start by creating one!",
  USERS: "No users available",
};
