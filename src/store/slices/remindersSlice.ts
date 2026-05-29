import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";
import { Reminder, seedReminders } from "@/lib/mockData";

interface State { items: Reminder[]; }
const initialState: State = { items: seedReminders() };

const slice = createSlice({
  name: "reminders",
  initialState,
  reducers: {
    addReminder: {
      reducer(state, action: PayloadAction<Reminder>) { state.items.unshift(action.payload); },
      prepare(data: Omit<Reminder, "id" | "done">) {
        return { payload: { ...data, id: nanoid(), done: false } as Reminder };
      },
    },
    toggleReminder(state, action: PayloadAction<string>) {
      const r = state.items.find(x => x.id === action.payload);
      if (r) r.done = !r.done;
    },
    deleteReminder(state, action: PayloadAction<string>) { state.items = state.items.filter(x => x.id !== action.payload); },
  },
});
export const { addReminder, toggleReminder, deleteReminder } = slice.actions;
export default slice.reducer;
