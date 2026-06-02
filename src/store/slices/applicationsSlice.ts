import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { AppStatus, JobApplication } from "@/lib/mockData";
import { api, norm, normList } from "@/lib/api";

interface State {
  items: JobApplication[];
  query: string;
  statusFilter: AppStatus | "all";
  loaded: boolean;
}

const initialState: State = { items: [], query: "", statusFilter: "all", loaded: false };

export const fetchApplications = createAsyncThunk("applications/fetch", async () => {
  const res = await api<{ items: any[] }>("/api/applications");
  return normList(res.items) as JobApplication[];
});

export const addApplication = createAsyncThunk(
  "applications/add",
  async (data: Omit<JobApplication, "id" | "appliedAt"> & { appliedAt?: string }) => {
    const res = await api<{ item: any }>("/api/applications", {
      method: "POST",
      body: JSON.stringify(data),
    });
    return norm(res.item) as JobApplication;
  }
);

export const updateStatus = createAsyncThunk(
  "applications/updateStatus",
  async ({ id, status }: { id: string; status: AppStatus }) => {
    const res = await api<{ item: any }>(`/api/applications/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    return norm(res.item) as JobApplication;
  }
);

export const updateApplication = createAsyncThunk(
  "applications/update",
  async (app: JobApplication) => {
    const { id, ...patch } = app;
    const res = await api<{ item: any }>(`/api/applications/${id}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
    return norm(res.item) as JobApplication;
  }
);

export const deleteApplication = createAsyncThunk(
  "applications/delete",
  async (id: string) => {
    await api(`/api/applications/${id}`, { method: "DELETE" });
    return id;
  }
);

const slice = createSlice({
  name: "applications",
  initialState,
  reducers: {
    setQuery(s, a: PayloadAction<string>) { s.query = a.payload; },
    setStatusFilter(s, a: PayloadAction<AppStatus | "all">) { s.statusFilter = a.payload; },
    resetApplications(s) { s.items = []; s.loaded = false; },
  },
  extraReducers: (b) => {
    b.addCase(fetchApplications.fulfilled, (s, a) => { s.items = a.payload; s.loaded = true; });
    b.addCase(addApplication.fulfilled, (s, a) => { s.items.unshift(a.payload); });
    b.addCase(updateStatus.fulfilled, (s, a) => {
      const i = s.items.findIndex(x => x.id === a.payload.id);
      if (i >= 0) s.items[i] = a.payload;
    });
    b.addCase(updateApplication.fulfilled, (s, a) => {
      const i = s.items.findIndex(x => x.id === a.payload.id);
      if (i >= 0) s.items[i] = a.payload;
    });
    b.addCase(deleteApplication.fulfilled, (s, a) => {
      s.items = s.items.filter(x => x.id !== a.payload);
    });
  },
});

export const { setQuery, setStatusFilter, resetApplications } = slice.actions;
export default slice.reducer;
