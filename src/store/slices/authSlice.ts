import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User { id: string; name: string; email: string; avatar?: string; }
interface AuthState { user: User | null; token: string | null; }

const initialState: AuthState = {
  user: typeof window !== "undefined" && localStorage.getItem("careeros_user")
    ? JSON.parse(localStorage.getItem("careeros_user")!)
    : null,
  token: typeof window !== "undefined" ? localStorage.getItem("careeros_token") : null,
};

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<{ user: User; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      if (typeof window !== "undefined") {
        localStorage.setItem("careeros_user", JSON.stringify(action.payload.user));
        localStorage.setItem("careeros_token", action.payload.token);
      }
    },
    logout(state) {
      state.user = null;
      state.token = null;
      if (typeof window !== "undefined") {
        localStorage.removeItem("careeros_user");
        localStorage.removeItem("careeros_token");
      }
    },
  },
});

export const { loginSuccess, logout } = slice.actions;
export default slice.reducer;
