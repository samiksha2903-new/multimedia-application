import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { persist } from "zustand/middleware";

// toast error message or subscribed msg
// check for subscriber count and also subscribe btn
// check for state thats not updating on refresh
export const useSubscribeStore = create(
  persist(
    (set) => ({
      totalSubscribers: 0,
      isSubscribed: false,
      subscribeMsg: "",

      toggleSubscription: async (channelId) => {
        try {
          const res = await axiosInstance.post(`/subscriptions/c/${channelId}`);
          const msg = res.data.message;

          set({
            isSubscribed: msg === "Subscribed successfully",
            subscribeMsg: msg,
          });

          toast.success(msg);

          // ✅ Re-fetch updated subscriber count after subscribing/unsubscribing
          const res2 = await axiosInstance.get(`/subscriptions/c/${channelId}`);
          set({ totalSubscribers: res2.data.data });
        } catch (error) {
          toast.error(error.response?.data?.message);
        }
      },

      totalSubscribersCount: async (channelId) => {
        try {
          const res = await axiosInstance.get(`/subscriptions/c/${channelId}`);
          set({ totalSubscribers: res.data.data });
        } catch (error) {
          console.log("error in toggleSubscription: ", error);
          toast.error(error.response?.data?.message);
        }
      },
    }),

    {
      name: "isSubscribed",
      getStorage: () => localStorage,
      partialize: (state) => ({
        isSubscribed: state.isSubscribed,
      }),
    }
  )
);
