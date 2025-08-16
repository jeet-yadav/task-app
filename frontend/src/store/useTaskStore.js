import { create } from "zustand";
import toast from "react-hot-toast";

import { axiosInstance } from "../lib/axios.js";

export const useTaskStore = create((set) => ({
  tasks: [],
  totalPages: 0,
  currentPage: 1,
  singleTask: {},

  fetchTasks: async (page = 1, limit = 4) => {
    try {
      const res = await axiosInstance.get(`/task?page=${page}&limit=${limit}`);
      // console.log(res.data); // remove this
      set({
        tasks: res.data.tasks,
        totalPages: res.data.totalPages,
        currentPage: page,
      });
    } catch (err) {
      console.log("Error fetching tasks", err);
    }
  },

  fetchSingleTask: async (id) => {
    try {
      const res = await axiosInstance.get(`/task/${id}`);
      // console.log(res.data.task); // remove this
      set({ singleTask: res.data.task });
    } catch (err) {
      console.log("Error fetching task", err);
    }
  },

  updateTask: async (id, updates) => {
    try {
      const res = await axiosInstance.put(`/task/${id}`, updates);
      // console.log(res.data.task);
      set({ singleTask: res.data.task });
      toast.success("Task updated successfully");
    } catch (err) {
      console.log9("Error updating task", err.message);
      toast.error(err.message);
    }
  },

  toggleCompleted: async (id, completed = true) => {
    try {
      const res = await axiosInstance.put(`/task/${id}`, {
        completed,
      });
      set({ singleTask: res.data.task });
      toast.success("Task Completed YAAY!!! 🎊");
    } catch (error) {
      console.log("Error in toggleCompleted", error);
    }
  },

  deleteTask: async (id) => {
    try {
      const res = await axiosInstance.delete(`/task/${id}`);
      if (res) toast.success("Task deleted successfully");

      // this is the most optimized way
      set((state) => ({
        tasks: state.tasks.filter((task) => task._id !== id),
      }));
    } catch (error) {
      console.log("Error in deleteTask", error);
    }
  },

  createTask: async (task) => {
    try {
      const res = await axiosInstance.post("/task", task);
      if (res) toast.success("Task created successfully");
    } catch (error) {
      toast.error(error.response.data.message);
      console.log("Error in createTask", error);
    }
  },
}));
