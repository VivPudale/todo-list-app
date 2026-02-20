import { createSlice } from "@reduxjs/toolkit";

const saveTodoToLs = () => {
  try {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

const initialState = {
  todos: saveTodoToLs(),
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload);
    },
    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.todos.find((item) => item.id === id);
      if (todo) {
        todo.todo = text;
      }
    },
    deleteTodo: (state, action) => {
      const { id } = action.payload;
      state.todos = state.todos.filter((item) => item.id !== id);
    },
    checkboxTodo: (state, action) => {
      const { id } = action.payload;
      const todo = state.todos.find((item) => item.id === id);
      if (todo) {
        todo.isCompleted = !todo.isCompleted;
      }
    },
  },
});

// Action creators are generated for each case reducer function
export const { addTodo, editTodo, deleteTodo, checkboxTodo } =
  todoSlice.actions;

export default todoSlice.reducer;
