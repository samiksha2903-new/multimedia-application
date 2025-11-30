import { create } from "zustand";

export const useToggleStore = create((set) => ({
    toggle: true,

    toggleHandler: () => {
        set((state) => ({ toggle: !state.toggle }));
    },

    // can pass values(true/false) from each page where required.

}))