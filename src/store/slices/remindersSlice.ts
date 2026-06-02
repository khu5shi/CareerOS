import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Reminder } from "@/lib/mockData";
import { api, norm, normList } from "@/lib/api";

interface State { items: Reminder[]; loaded: boolean; }
const initialState: State = { items: [], loaded: false };

export const fetchReminders = createAsyncThunk("reminders/fetch", async () => {
  const res = await api<{ items: any[] }>("/api/reminders");
  return normList(res.items) as Reminder[];
});

export const addReminder = createAsyncThunk(
  "reminders/add",
  async (data: Omit<Reminder, "id" | "done">) => {
    const res = await api<{ item: any }>("/api/reminders", {
      method: "POST",
      body: JSON.stringify({ ...data, done: false }),
    });
    return norm(res.item) as Reminder;
  }
);

export const toggleReminder = createAsyncThunk(
  "reminders/toggle",
  async (id: string, { getState }) => {
    const state = getState() as any;
    const current = state.reminders.items.find((r: Reminder) => r.id === id);
    const res = await api<{ item: any }>(`/api/reminders/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ done: !current?.done }),
    });
    return norm(res.item) as Reminder;
  }
);

export const deleteReminder = createAsyncThunk("reminders/delete", async (id: string) => {
  await api(`/api/reminders/${id}`, { method: "DELETE" });
  return id;
});

const slice = createSlice({
  name: "reminders",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchReminders.fulfilled, (s, a) => { s.items = a.payload; s.loaded = true; });
    b.addCase(addReminder.fulfilled, (s, a) => { s.items.unshift(a.payload); });
    b.addCase(toggleReminder.fulfilled, (s, a) => {
      const i = s.items.findIndex(x => x.id === a.payload.id);
      if (i >= 0) s.items[i] = a.payload;
    });
    b.addCase(deleteReminder.fulfilled, (s, a) => { s.items = s.items.filter(r => r.id !== a.payload); });
  },
});

export default slice.reducer;
