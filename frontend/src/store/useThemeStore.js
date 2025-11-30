import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useThemeStore = create(persist((set) => ({
    theme: "light",
    
    switchTheme: () => {
      set((state) => ({
        theme : state.theme == "light" ? "black" : "light"
      }));
    }
}),

  {
    name: "theme-storage"
  }
))