import { create } from "zustand";
import { axiosInstance } from "../lib/axios";

export const useVideoStore = create((set, get) => ({
    videos: null,
    videoById: null,
    isError: false,
    isVideoFetching: false,

    getAllVideos: async () => {
        set({ isVideoFetching: true })
        try {
            const res = await axiosInstance.get("/videos");
            set({ videos: res.data.data });
        } catch (error) {
            console.log('error in getAllVideos: ', error);
            set({ isError: true });
        } finally {
            set({ isVideoFetching: false });
        }
        
    },

    getVideoById: async (videoId) => {
        set({ isVideoFetching: true });
       try {
        const res = await axiosInstance.get(`/videos/${videoId}`);
        set({ videoById: res.data.data });
       } catch (error) {
        console.log('err in getVideoById: ', error);
        set({ isError: true });
       } finally {
        set({ isVideoFetching: false })
       }
    }
}))