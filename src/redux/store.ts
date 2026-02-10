import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "./studentSlice";

export const store = configureStore({
  reducer: {
    students: studentsReducer,
  },
});

// ADD THESE EXPORTS
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
