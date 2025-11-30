import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import { persist } from "zustand/middleware";
import toast from "react-hot-toast";

export const useAuthStore = create(
  persist((set, get) => ({
    // isLoggedIn: JSON.parse(localStorage.getItem("isLoggedIn")) || false,
    isLoggedIn: false,
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingAvatar: false,
    isCheckingAuth: true,
    isResettingPassword: false,
    isEmailSent: false,

    checkAuth: async () => {
      try {
        const res = await axiosInstance.get("/users/current-user");
        set({ authUser: res.data });
      } catch (error) {
        console.log("error in checkAuth: ", error);
        set({ authUser: null, isLoggedIn: false });
      } finally {
        set({ isCheckingAuth: false });
      }
    },

    signup: async (data) => {
      set({ isSigningUp: true });
      try {
        await axiosInstance.post("/users/register", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        console.log("data in signup: ", data);
        set({ isLoggedIn: true });
        await get().checkAuth();
        toast.success("Account created successfully");
        return true;
      } catch (error) {
        console.log("error in signup store:- ", error);
        toast.error(error.response?.data?.message);
        return false;
      } finally {
        set({ isSigningUp: false });
      }
    },

    login: async (data) => {
      set({ isLoggingIn: true });
      try {
        await axiosInstance.post("/users/login", data);
        set({ isLoggedIn: true });
        toast.success("Logged in successfully");
        return true;
      } catch (error) {
        console.log("error in login: ", error);
        toast.error(error.response?.data?.message || "Something went wrong");
        return false;
      } finally {
        set({ isLoggingIn: false });
      }
    },

    logout: async () => {
      try {
        await axiosInstance.post("/users/logout");
        set({ isLoggedIn: false, authUser: null });
        useAuthStore.persist.clearStorage();
        toast.success("Logged Out Successfully");
      } catch (error) {
        console.log("error in logout", error);
        toast.error(error.response?.data?.message);
      }
    },

    resetPassword: async (token, data) => {
      set({ isResettingPassword: true });
      console.log('data', data);
      try {
        await axiosInstance.post(`/users/reset-password/${token}`, data);
        set({ isLoggedIn: false, authUser: null})
        toast.success("Password reset successfully");
        return true;
      } catch (error) {
        console.log("error in resetPassword: ", error);
        toast.error(error.response?.data?.message);
        return false;
      } finally {
        set({ isResettingPassword: false });
      }
    },

    forgotPassword: async (data) => {
      set({ isEmailSent: true });
      try {
        await axiosInstance.post("/users/forgot-password", data);
        set({ isLoggedIn: false, authUser: null});
      } catch (error) {
        console.log("error in forgotPassword: ", error);
        toast.error(error.response?.data?.message);
      } finally {
        set({ isEmailSent: false });
      }
    }
  }),
{
    name: "auth-storage",
    getStorage: () => localStorage,
    partialize: (state) => ({
        isLoggedIn: state.isLoggedIn,
        authUser: state.authUser,
    })
})
);
