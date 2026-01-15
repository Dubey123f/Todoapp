// ===============================
// TODO TYPES
// ===============================

export interface Todo {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;

  userId: string;

  createdAt?: string;
  updatedAt?: string;
}

// ===============================
// PAYLOADS
// ===============================

export interface CreateTodoPayload {
  title: string;
  description?: string;
}

export interface UpdateTodoPayload {
  title?: string;
  description?: string;
  completed?: boolean;
}

// ===============================
// PAGINATED RESPONSE
// ===============================

export interface TodoPaginationResponse {
  todos: Todo[];
  total: number;
  page: number;
  limit: number;
}
