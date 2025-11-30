import { create } from "zustand";
import { axiosInstance } from "../lib/axios";

// correct like btn color and maybe persist the like state of isLiked
export const useLikeStore = create((set) => ({
    likes: 0,
    likeMsg: "",
    isLiked: false,
    isFetching: false,
    isError: false,
    allVideos: [],

    toggleVideoLike: async (videoId) => {
        try {
            const res1 = await axiosInstance.post(`/likes/toggle/v/${videoId}`);
            const msg = res1.data.message;

            set({
                isLiked: msg === "Liked successfully",
                likeMsg: msg
            });

            const res2 = await axiosInstance.get(`/likes/toggle/v/${videoId}`);
            set({ likes: res2.data.data });
        } catch (error) {
            console.log('error in toggleVideoLike: ', error);
        }
    },

    getTotalLikesForVideo: async (videoId) => {
        try {
            const res = await axiosInstance.get(`/likes/toggle/v/${videoId}`);
            set({ likes: res.data.data });
        } catch (error) {
            console.log('error in toggleVideoLike: ', error);
        }
    },

    allLikedVideos: async () => {
        set({ isFetching: true });
        try {
          const res = await axiosInstance.get("/likes/videos");
          set({ allVideos: res.data.data });  
        } catch (error) {
            console.log('error in allLikedVideos: ', error)
            set({ isError: true });
        } finally {
            set({ isFetching: false });
        }
    }
}));