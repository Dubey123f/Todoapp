// import { Card, Button, TextField } from "@mui/material";
// import { useEffect, useState } from "react";
// import api from "../../utills/axios";

// export default function TodoDashboard() {
//   const [todos, setTodos] = useState<any[]>([]);
//   const [title, setTitle] = useState("");

//   const fetchTodos = async () => {
//     const res = await api.get("/todos?page=1&limit=5");
//     setTodos(res.data.todos);
//   };

//   const addTodo = async () => {
//     await api.post("/todos", { title });
//     setTitle("");
//     fetchTodos();
//   };

//   useEffect(() => {
//     fetchTodos();
//   }, []);

//   return (
//     <div className="p-6">
//       <Card className="p-4 mb-6 flex gap-4">
//         <TextField
//           fullWidth
//           label="New Todo"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//         <Button variant="contained" onClick={addTodo}>
//           Add
//         </Button>
//       </Card>

//       <div className="grid gap-4">
//         {todos.map(todo => (
//           <Card key={todo._id} className="p-4">
//             {todo.title}
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import api from "../../utills/axios";

// const LIMIT = 5;

// const TodoDashboard = () => {
//   const [todos, setTodos] = useState<any[]>([]);
//   const [title, setTitle] = useState("");
//   const [page, setPage] = useState(1);
//   const [total, setTotal] = useState(0);

//   const fetchTodos = async () => {
//     const res = await api.get(`/todos?page=${page}&limit=${LIMIT}`);
//     setTodos(res.data.todos);
//     setTotal(res.data.total);
//   };

//   useEffect(() => {
//     fetchTodos();
//   }, [page]);

//   const createTodo = async () => {
//     await api.post("/todos", { title });
//     setTitle("");
//     fetchTodos();
//   };

//   const deleteTodo = async (id: string) => {
//     const ok = window.confirm("Delete this todo?");
//     if (!ok) return;
//     await api.delete(`/todos/${id}`);
//     fetchTodos();
//   };

//   const totalPages = Math.ceil(total / LIMIT);

//   return (
//     <div className="max-w-xl mx-auto p-6">
//       <h2 className="text-xl font-bold mb-4">My Todos</h2>

//       <div className="flex gap-2 mb-4">
//         <input
//           className="border p-2 flex-1"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           placeholder="New todo"
//         />
//         <button onClick={createTodo} className="bg-green-600 text-white px-4">
//           Add
//         </button>
//       </div>

//       {todos.map((todo) => (
//         <div
//           key={todo._id}
//           className="flex justify-between border p-2 mb-2"
//         >
//           {todo.title}
//           <button
//             onClick={() => deleteTodo(todo._id)}
//             className="text-red-600"
//           >
//             Delete
//           </button>
//         </div>
//       ))}

//       {/* Pagination */}
//       <div className="flex justify-between mt-4">
//         <button
//           disabled={page === 1}
//           onClick={() => setPage((p) => p - 1)}
//         >
//           Prev
//         </button>

//         <span>
//           Page {page} / {totalPages || 1}
//         </span>

//         <button
//           disabled={page === totalPages}
//           onClick={() => setPage((p) => p + 1)}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TodoDashboard;
import { useEffect, useState } from "react";
import {todosApi} from "../../utills/axios";

const LIMIT = 5;

type Todo = {
  _id: string;
  title: string;
  completed?: boolean;
  createdAt: string;
  dueDate?: string;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

const TodoDashboard = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDueDate, setEditDueDate] = useState("");

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await todosApi.get(`/todos?page=${page}&limit=${LIMIT}`);
      setTodos(res.data.todos);
      setTotal(res.data.total);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [page]);

  const createTodo = async () => {
    if (!title.trim() || !dueDate) return;
    await todosApi.post("/todos", { title, dueDate });
    setTitle("");
    setDueDate("");
    fetchTodos();
  };

  const deleteTodo = async (id: string) => {
    if (!window.confirm("Delete this todo?")) return;
    await todosApi.delete(`/todos/${id}`);
    fetchTodos();
  };

  const toggleComplete = async (todo: Todo) => {
    await todosApi.patch(`/todos/${todo._id}`, {
      completed: !todo.completed,
    });
    fetchTodos();
  };

  const startEdit = (todo: Todo) => {
    setEditId(todo._id);
    setEditTitle(todo.title);
    setEditDueDate(todo.dueDate || "");
  };

  const saveEdit = async (id: string) => {
    if (!editTitle.trim() || !editDueDate) return;
    await todosApi.patch(`/todos/${id}`, {
      title: editTitle,
      dueDate: editDueDate,
    });
    setEditId(null);
    setEditTitle("");
    setEditDueDate("");
    fetchTodos();
  };

  const totalPages = Math.ceil(total / LIMIT) || 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black px-4 py-10">
      <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          📝 My Todos
        </h2>

        {/* Add Todo */}
        <div className="flex flex-col sm:flex-row gap-2 mb-6">
          <input
            className="flex-1 px-3 py-2 rounded-lg bg-black/30 text-white border border-white/20 outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Todo title"
          />
          <input
            type="datetime-local"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="px-3 py-2 rounded-lg bg-black/30 text-white border border-white/20"
          />
          <button
            onClick={createTodo}
            disabled={!title.trim() || !dueDate}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-50 px-4 rounded-lg text-white"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        {loading ? (
          <p className="text-gray-300 text-center">Loading todos...</p>
        ) : todos.length === 0 ? (
          <p className="text-gray-400 text-center">No todos yet</p>
        ) : (
          <div className="space-y-4">
            {todos.map((todo) => {
              const isOverdue =
                todo.dueDate &&
                new Date(todo.dueDate) < new Date() &&
                !todo.completed;

              return (
                <div
                  key={todo._id}
                  className={`rounded-lg p-4 border transition
                    ${
                      isOverdue
                        ? "bg-red-500/10 border-red-500/40"
                        : "bg-black/30 border-white/10"
                    }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-3 flex-1">
                      <input
                        type="checkbox"
                        checked={!!todo.completed}
                        onChange={() => toggleComplete(todo)}
                      />

                      <div className="flex-1">
                        {editId === todo._id ? (
                          <>
                            <input
                              value={editTitle}
                              onChange={(e) =>
                                setEditTitle(e.target.value)
                              }
                              className="w-full bg-transparent border-b border-white/30 text-white outline-none mb-2"
                            />
                            <input
                              type="datetime-local"
                              value={editDueDate}
                              onChange={(e) =>
                                setEditDueDate(e.target.value)
                              }
                              className="bg-black/30 text-white border border-white/20 rounded px-2 py-1"
                            />
                          </>
                        ) : (
                          <>
                            <p
                              className={`text-white font-medium ${
                                todo.completed
                                  ? "line-through text-gray-400"
                                  : ""
                              }`}
                            >
                              {todo.title}
                            </p>

                            <p className="text-xs text-gray-400 mt-1">
                              Added: {formatDate(todo.createdAt)}
                            </p>

                            {todo.dueDate && (
                              <p
                                className={`text-xs mt-1 ${
                                  isOverdue
                                    ? "text-red-400"
                                    : "text-yellow-400"
                                }`}
                              >
                                Due: {formatDate(todo.dueDate)}
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      {editId === todo._id ? (
                        <button
                          onClick={() => saveEdit(todo._id)}
                          className="text-green-400 hover:text-green-500"
                        >
                          Save
                        </button>
                      ) : (
                        <button
                          onClick={() => startEdit(todo)}
                          className="text-blue-400 hover:text-blue-500"
                        >
                          Edit
                        </button>
                      )}

                      <button
                        onClick={() => deleteTodo(todo._id)}
                        className="text-red-400 hover:text-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6 text-white">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 rounded bg-white/10 disabled:opacity-40"
          >
            Prev
          </button>

          <span className="text-sm">
            Page {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 rounded bg-white/10 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoDashboard;
