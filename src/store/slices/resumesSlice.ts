import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";
import { Resume, seedResumes } from "@/lib/mockData";

interface State { items: Resume[]; }
const initialState: State = { items: seedResumes() };

const slice = createSlice({
  name: "resumes",
  initialState,
  reducers: {
    addResume: {
      reducer(state, action: PayloadAction<Resume>) { state.items.unshift(action.payload); },
      prepare(name: string, tag: string) {
        return { payload: { id: nanoid(), name, tag, atsScore: 70 + Math.floor(Math.random() * 25), uploadedAt: new Date().toISOString(), version: 1 } as Resume };
      },
    },
    deleteResume(state, action: PayloadAction<string>) { state.items = state.items.filter(r => r.id !== action.payload); },
  },
});
export const { addResume, deleteResume } = slice.actions;
export default slice.reducer;
