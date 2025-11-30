import { create } from "zustand";
import { axiosInstance } from "../lib/axios";

export const useDashboardStore = create((set) => ({
    channelStats: [],
    allContent: [],
    isFetching: false,
    isError: false,

    getChannelStats: async () => {
      set({isFetching: true});
      try {
        const res = await axiosInstance.get("/dashboard/stats", {
            withCredentials: true
        });
        set({ channelStats: res.data.data })
      } catch (error) {
        console.log('error in get stats: ', error)
        set({ isError: true });
      } finally {
        set({ isFetching: false });
      }
    },

    getAllContent: async () => {
      set({ isFetching: true });
      try {
        const res = await axiosInstance.get("/dashboard/my-content", {
          withCredentials: true
        });
        set({ allContent: res.data.data });
      } catch (error) {
        console.log('error in get my content ', error);
        set({ isError: true });
      } finally {
        set({ isFetching: false });
      }
    }
}));