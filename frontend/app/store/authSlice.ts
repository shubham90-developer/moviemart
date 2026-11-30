import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  _id: string;
  name?: string;
  email?: string;
  phone?: string;
  img?: string;
  role: "admin" | "vendor" | "user";
  [key: string]: unknown;
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  hydrated: boolean; // true once localStorage has been read
}

const KEY = "moviemart_auth";

const initialState: AuthState = { token: null, user: null, hydrated: false };

const save = (token: string | null, user: AuthUser | null) => {
  try {
    if (token && user) localStorage.setItem(KEY, JSON.stringify({ token, user }));
    else localStorage.removeItem(KEY);
  } catch {
    /* storage blocked – ignore */
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateAuth(state) {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
          const { token, user } = JSON.parse(raw);
          state.token = token ?? null;
          state.user = user ?? null;
        }
      } catch {
        /* ignore corrupt storage */
      }
      state.hydrated = true;
    },
    setCredentials(
      state,
      action: PayloadAction<{ token: string; user: AuthUser }>,
    ) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.hydrated = true;
      save(action.payload.token, action.payload.user);
    },
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      save(state.token, action.payload);
    },
    logout(state) {
      state.token = null;
      state.user = null;
      save(null, null);
    },
  },
});

export const { hydrateAuth, setCredentials, setUser, logout } =
  authSlice.actions;
export default authSlice.reducer;
