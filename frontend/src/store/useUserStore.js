import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";

export const useUserStore = create((set) => ({
  watchHistory: [],
  isError: false,
  isFetching: false,

  getWatchHistory: async () => {
    try {
      const res = await axiosInstance.get("/users/history");
      set({ watchHistory: res.data.data });
    } catch (error) {
      console.log("error in getHistory: ", error);
      set({ isError: true });
    } finally {
      set({ isFetching: false });
    }
  },

  addToWatchHistory: async (videoId) => {
    try {
      await axiosInstance.post(`/users/add-to-history/${videoId}`);
    } catch (error) {
      console.log("error in add to watchHistory: ", error);
      ({ isError: true });
    }
  },

  deleteOneVideoFromHistory: async (videoId) => {
    set({ isFetching: true });
    try {
      await axiosInstance.delete("/users/delete-video-from-history", {
        data: { videoId },
      });

      const res1 = await axiosInstance.get("/users/history");
      set({ watchHistory: res1.data.data, isError: false });
    } catch (error) {
      console.log("error in dlt one video", error);
      set({ isError: true });
    } finally {
      set({ isFetching: false });
    }
  },

  deleteAllVideos: async () => {
    const confirm = window.confirm("Do you want to delete all history?");
    if (!confirm) return;
    try {
      const res = await axiosInstance.delete("/users/delete-all-videos");
      set({ watchHistory: [] })
    } catch (error) {
      console.log("error in dlt all vids", error);
      set({ isError: true });
    }
  },
}));
