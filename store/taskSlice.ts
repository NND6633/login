// src/store/taskSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Task = { id: string; title: string; completed: boolean };
type State = { list: Task[] };

const initialState: State = { list: [] };

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setTasks(state, action: PayloadAction<Task[]>) {
      state.list = action.payload;
    },
    addTask(state, action: PayloadAction<{ id: string; title: string }>) {
      state.list.unshift({ id: action.payload.id, title: action.payload.title, completed: false });
    },
    toggleTask(state, action: PayloadAction<string>) {
      const t = state.list.find((x) => x.id === action.payload);
      if (t) t.completed = !t.completed;
    },
    removeTask(state, action: PayloadAction<string>) {
      state.list = state.list.filter((x) => x.id !== action.payload);
    },
    clearTasks(state) {
      state.list = [];
    },
  },
});

export const { addTask, toggleTask, removeTask, setTasks, clearTasks } = taskSlice.actions;
export default taskSlice.reducer;
