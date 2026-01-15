import { usersApi } from "../utills/axios";
import { User } from "../types/user";

export const userApi = {
  // USER SELF ACTIONS
  updateProfile: async (payload: Partial<User>): Promise<User> => {
    const res = await usersApi.patch<User>("/profile", payload);
    return res.data;
  },

  softDeleteAccount: async (): Promise<void> => {
    await usersApi.patch("/soft-delete");
  },

  // ADMIN ACTIONS
  getAllUsers: async (): Promise<User[]> => {
    const res = await usersApi.get<User[]>("/users");
    return res.data;
  },

  updateUserByAdmin: async (
    userId: string,
    payload: Partial<User>
  ): Promise<User> => {
    const res = await usersApi.patch<User>(`/${userId}`, payload);
    return res.data;
  },

  deleteUserByAdmin: async (userId: string): Promise<void> => {
    await usersApi.delete(`/${userId}`);
  },
};
