import { create } from "zustand";
import { axiosInstance } from "../lib/axios";

export const useCommentStore = create((set) => ({
  totalComments: 0,
  allComments: [],

  addComment: async (videoId, content) => {
    console.log('content', content);
    try {
      const res = await axiosInstance.post(`/comments/${videoId}`, content);
      console.log("res", res.data.data);
    } catch (error) {
        console.log('error', error);
    }
  },

  getVideoComments: async(videoId) => {
    try {
        const res = await axiosInstance.get(`/comments/${videoId}`);
        set({ allComments: res.data.data });
    } catch (error) {
        console.log('error', error);
    }
  },

  deleteComment: async(commentId, owner) => {
    console.log('owner in store: ', {owner});
    try {
     const res = await axiosInstance.delete(`/comments/c/${commentId}`, {data: {owner}});
     console.log('res in dlt comment: ', res);
     set(state => ({
      allComments: state.allComments.filter(c => c._id !== commentId),
      totalComments: state.totalComments - 1
     }));
    } catch (error) {
      console.log('error', error);
    }
  }
}));

// TODO: update comment