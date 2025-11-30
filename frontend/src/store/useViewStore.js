import { create } from "zustand";
import { axiosInstance } from "../lib/axios";

export const useViewStore = create((set) => ({
    addView: async(videoId) => {
        try {
            await axiosInstance.post(`/views/v/${videoId}`);
        } catch (error) {
            console.log('error in addview: ', error);
        }
    }
}))