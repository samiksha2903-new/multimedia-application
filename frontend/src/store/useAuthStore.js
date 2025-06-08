import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useAuthStore = create((set, get) => ({
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingAvatar: false,
    isCheckingAuth: true,

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get("/current-user");
            set({ authUser: res.data });
        } catch (error) {
            console.log("error in checkAuth: ", error);
            set({ authUser: null });
        } finally {
            set({ isCheckingAuth: false });
        }
    },

    signup: async (data) => {
        set({ isSigningUp: true });
        try {
           const res = await axiosInstance.post("/users/register", data, {
            headers: { "Content-Type": "multipart/form-data" }}); 
           console.log("res in signup store:- ", res);
           set({ authUser: res.data });
           toast.success("Account created successfully");
        } catch (error) {
            console.log('error in signup store:- ', error)
            toast.error(error.response?.data?.message);
        } finally {
            set({ isSigningUp: false });
        }
    },

    login: async (data) => {
        set({ isLoggingIn: true });
        try {
            const res = await axiosInstance.post("/users/login",data);
            console.log("res in login store:- ", res);
            set({ authUser: res.data });
            toast.success("Logged in successfully");
        } catch (error) {
            console.log('error in login: ', error);
            toast.error(error.response?.data?.message);
        } finally {
            set({ isLoggingIn: false })
        }
    },

    logout: async () => {
        try {
            await axiosInstance.post("/users/logout");
            set({ authUser: null });
            toast.success("Logged Out Successfully");
        } catch (error) {
            console.log("error in logout", error);
            toast.error(error.response?.data?.message);
        }
    }
}));

