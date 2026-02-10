import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { getAllStudents } from "@/Services/studentService";

/* -------------------- STUDENT TYPE -------------------- */
export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  rollNumber: string;
  class: string;
  division: string;
  email: string;
  mobileNumber: string;
  address: string;
  createdAt: string;
}

/* -------------------- STATE TYPE -------------------- */
interface StudentsState {
  list: Student[];
  loading: boolean;
  error: string | null;
}

/* -------------------- INITIAL STATE -------------------- */
const initialState: StudentsState = {
  list: [],
  loading: false,
  error: null,
};

/* -------------------- THUNK -------------------- */
export const fetchStudents = createAsyncThunk<Student[]>(
  "students/fetchStudents",
  async (_, { rejectWithValue }) => {
    try {
      const data = await getAllStudents();
      return data;
    } catch {
      return rejectWithValue("Failed to fetch students");
    }
  }
);

/* -------------------- SLICE -------------------- */
const studentsSlice = createSlice({
  name: "students",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchStudents.fulfilled,
        (state, action: PayloadAction<Student[]>) => {
          state.loading = false;
          state.list = action.payload;
        }
      )
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || "Failed to fetch students";
      });
  },
});

/* -------------------- EXPORT -------------------- */
export default studentsSlice.reducer;




// Component → Dispatch → Thunk → Service(API) → Store → UI
