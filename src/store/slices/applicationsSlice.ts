import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";
import { AppStatus, JobApplication, seedApplications } from "@/lib/mockData";

interface State { items: JobApplication[]; query: string; statusFilter: AppStatus | "all"; }

const initialState: State = {
  items: seedApplications(),
  query: "",
  statusFilter: "all",
};

const slice = createSlice({
  name: "applications",
  initialState,
  reducers: {
    addApplication: {
      reducer(state, action: PayloadAction<JobApplication>) { state.items.unshift(action.payload); },
      prepare(data: Omit<JobApplication, "id" | "appliedAt"> & { appliedAt?: string }) {
        return { payload: { ...data, id: nanoid(), appliedAt: data.appliedAt ?? new Date().toISOString() } as JobApplication };
      },
    },
    updateApplication(state, action: PayloadAction<JobApplication>) {
      const i = state.items.findIndex(x => x.id === action.payload.id);
      if (i >= 0) state.items[i] = action.payload;
    },
    updateStatus(state, action: PayloadAction<{ id: string; status: AppStatus }>) {
      const it = state.items.find(x => x.id === action.payload.id);
      if (it) it.status = action.payload.status;
    },
    deleteApplication(state, action: PayloadAction<string>) {
      state.items = state.items.filter(x => x.id !== action.payload);
    },
    setQuery(state, action: PayloadAction<string>) { state.query = action.payload; },
    setStatusFilter(state, action: PayloadAction<AppStatus | "all">) { state.statusFilter = action.payload; },
  },
});

export const { addApplication, updateApplication, updateStatus, deleteApplication, setQuery, setStatusFilter } = slice.actions;
export default slice.reducer;
