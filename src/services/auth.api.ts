import { authApi as axiosInstance } from "../utills/axios";
import { LoginPayload, SignupPayload, AuthResponse, User } from "../types/user";

export const authApi = {
  login: async (data: LoginPayload): Promise<AuthResponse> => {
    const res = await axiosInstance.post<AuthResponse>("/login", data);
    return res.data;
  },

  signup: async (data: SignupPayload): Promise<AuthResponse> => {
    const res = await axiosInstance.post<AuthResponse>("/signup", data);
    return res.data;
  },

  getMe: async (): Promise<User> => {
    const res = await axiosInstance.get<User>("/me");
    return res.data;
  },

  logout: () => {
    localStorage.clear();
  },
};
