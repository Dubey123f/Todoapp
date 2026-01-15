import { configureStore } from "@reduxjs/toolkit";

/**
 * NOTE:
 * Abhi reducers empty hain.
 * Jab tu future me authSlice / todoSlice add karega,
 * yahin pe plug karega.
 */

export const store = configureStore({
  reducer: {
    // auth: authReducer,
    // todo: todoReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});

// ===============================
// TYPES
// ===============================

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
