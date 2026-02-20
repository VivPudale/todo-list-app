import { configureStore } from '@reduxjs/toolkit'
import todoReducer from "./todos/todoSlice";

export const store = configureStore({
// reducer: {
//   todo: todoReducer
// }

// state = {
//   todo: {
//     todos: [
//       { id: 1, todo: "Learn Redux", isCompleted: false },
//       { id: 2, todo: "Learn React", isCompleted: true }
//     ]
//   }
// }
  reducer: {
    todo:todoReducer,
  },
})