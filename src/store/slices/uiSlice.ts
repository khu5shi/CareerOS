import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UI { theme: "dark" | "light"; sidebarOpen: boolean; }

const initialTheme = (): "dark" | "light" => {
  if (typeof window === "undefined") return "dark";
  return (localStorage.getItem("careeros_theme") as "dark" | "light") ?? "dark";
};

const slice = createSlice({
  name: "ui",
  initialState: { theme: initialTheme(), sidebarOpen: true } as UI,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") localStorage.setItem("careeros_theme", state.theme);
    },
    setTheme(state, action: PayloadAction<"dark" | "light">) {
      state.theme = action.payload;
      if (typeof window !== "undefined") localStorage.setItem("careeros_theme", state.theme);
    },
    toggleSidebar(state) { state.sidebarOpen = !state.sidebarOpen; },
  },
});
export const { toggleTheme, setTheme, toggleSidebar } = slice.actions;
export default slice.reducer;
