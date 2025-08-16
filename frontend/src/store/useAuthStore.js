import { create } from "zustand";
import toast from "react-hot-toast";

import { axiosInstance } from "../lib/axios.js";

export const authStore = create((set) => ({
  authUser: null, // current user
  isSigningUp: false,
  isLoggingIn: false,
  isCheckingAuth: true, // fetching the current user

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data, isCheckingAuth: false });
    } catch (error) {
      console.log("Error in checkAuth", error); // temp line for dubugging
      toast.error(error.response.data.message);
      set({ authUser: null, isCheckingAuth: false });
    }
  },

  signUp: async (data) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      set({ authUser: res.data, isSigningUp: false });
      toast.success("Account created successfully");
    } catch (error) {
      toast.error(error.response.data.message); //might remove later
      console.log("Error in signup", error);
      set({ isSigningUp: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authUser: res.data, isLoggingIn: false });
      toast.success("Logged in successfully");
    } catch (error) {
      toast.error(error.response.data.message);
      set({ isLoggingIn: false });
    }
  },

  logOut: async () => {
    try {
      await axiosInstance.post("/auth/logout"); // backend clears cookie
      set({ authUser: null });
      toast.success("Logged out successfully");
    } catch (error) {
      console.log("Logout failed", error);
    }
  },
}));
