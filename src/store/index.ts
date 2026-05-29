import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import auth from "./slices/authSlice";
import applications from "./slices/applicationsSlice";
import resumes from "./slices/resumesSlice";
import reminders from "./slices/remindersSlice";
import ui from "./slices/uiSlice";

export const store = configureStore({
  reducer: { auth, applications, resumes, reminders, ui },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
