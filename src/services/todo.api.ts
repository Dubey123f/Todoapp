import {todosApi} from "../utills/axios";
import {
  Todo,
  CreateTodoPayload,
  UpdateTodoPayload,
  TodoPaginationResponse,
} from "../types/todo";

export const todoApi = {
  createTodo: async (payload: CreateTodoPayload): Promise<Todo> => {
    const res = await todosApi.post<Todo>("/todos", payload);
    return res.data;
  },

  getTodos: async (
    page: number,
    limit: number
  ): Promise<TodoPaginationResponse> => {
    const res = await todosApi.get<TodoPaginationResponse>(
      `/todos?page=${page}&limit=${limit}`
    );
    return res.data;
  },

  updateTodo: async (
    id: string,
    payload: UpdateTodoPayload
  ): Promise<Todo> => {
    const res = await todosApi.patch<Todo>(`/todos/${id}`, payload);
    return res.data;
  },

  deleteTodo: async (id: string): Promise<void> => {
    await todosApi.delete(`/todos/${id}`);
  },
};
