import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { api } from "@/lib/api";

interface User { id: string; name: string; email: string; avatar?: string; }
interface AuthState { user: User | null; token: string | null; status: "idle" | "loading"; error?: string; }

const initialState: AuthState = {
  user: typeof window !== "undefined" && localStorage.getItem("careeros_user")
    ? JSON.parse(localStorage.getItem("careeros_user")!)
    : null,
  token: typeof window !== "undefined" ? localStorage.getItem("careeros_token") : null,
  status: "idle",
};

function persist(user: User, token: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem("careeros_user", JSON.stringify(user));
  localStorage.setItem("careeros_token", token);
}

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (payload: { email: string; password: string }) => {
    const res = await api<{ user: User; token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    persist(res.user, res.token);
    return res;
  }
);

export const signupThunk = createAsyncThunk(
  "auth/signup",
  async (payload: { name: string; email: string; password: string }) => {
    const res = await api<{ user: User; token: string }>("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    persist(res.user, res.token);
    return res;
  }
);

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<{ user: User; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      persist(action.payload.user, action.payload.token);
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
  extraReducers: (b) => {
    b.addCase(loginThunk.pending, (s) => { s.status = "loading"; s.error = undefined; });
    b.addCase(loginThunk.fulfilled, (s, a) => {
      s.status = "idle"; s.user = a.payload.user; s.token = a.payload.token;
    });
    b.addCase(loginThunk.rejected, (s, a) => { s.status = "idle"; s.error = a.error.message; });
    b.addCase(signupThunk.pending, (s) => { s.status = "loading"; s.error = undefined; });
    b.addCase(signupThunk.fulfilled, (s, a) => {
      s.status = "idle"; s.user = a.payload.user; s.token = a.payload.token;
    });
    b.addCase(signupThunk.rejected, (s, a) => { s.status = "idle"; s.error = a.error.message; });
  },
});

export const { loginSuccess, logout } = slice.actions;
export default slice.reducer;
