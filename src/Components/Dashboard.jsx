import React, { cacheSignal, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

import { useSelector, useDispatch } from "react-redux";
import {
  addTodo,
  checkboxTodo,
  deleteTodo,
  editTodo,
} from "../../redux/todos/todoSlice";

const Dashboard = () => {
  //Using redux
  const [todo, setTodo] = useState("");
  const [editId, setEditID] = useState(null);
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todo.todos);

  const handleAdd = () => {
    if (!todo.trim()) return;
    if (editId) {
      dispatch(
        editTodo({
          id: editId,
          text: todo,
        }),
      );
      setEditID(null);
      setTodo("");
    } else {
      dispatch(
        addTodo({
          id: uuidv4(),
          todo: todo,
          isCompleted: false,
        }),
      );
      setTodo("");
    }
  };

  const handleEdit = (item) => {
    setTodo(item.todo);
    setEditID(item.id);
  };

  const handleDelete = (item) => {
    dispatch(
      deleteTodo({
        id: item.id,
      }),
    );
  };

  const handleCheckbox = (e) => {
    const id = e.target.name;
    dispatch(
      checkboxTodo({
        id: id,
      }),
    );
  };

  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  useEffect(() => {
    saveToLS();
  }, [todos]);

  return (
    <div className="max-w-4xl mx-auto bg-[#EDE9FE] mt-5 min-h-[80vh] rounded-2xl shadow-lg p-4 sm:p-6">
      {/* Heading */}
      <div className="font-bold text-center pt-2 text-xl sm:text-2xl md:text-3xl">
        VP-Tasks -- Manage your todos at one place
      </div>

      {/* Add Todo Section */}
      <div className="pt-6">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold">Add a Todo</h1>

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <input
            type="text"
            className="rounded-full w-full p-2 sm:p-3 outline-none border border-gray-300 focus:border-[#885DF5]"
            onChange={(e) => setTodo(e.target.value)}
            value={todo}
          />

          <button
            className="px-6 py-2 bg-[#885DF5] rounded-xl text-white hover:bg-[#6d46d6] transition w-full sm:w-auto"
            onClick={handleAdd}
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>
      </div>

      {/* Todo List */}
      <div className="pt-8">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold">Your Todos</h1>

        {todos.length === 0 && (
          <div className="text-gray-500 pt-4 text-center">
            No todos available
          </div>
        )}

        {todos.map((val, index) => {
          return (
            <div
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-b pb-3"
              key={index}
            >
              {/* Left */}
              <div className="flex items-center gap-3 break-all">
                <input
                  type="checkbox"
                  onChange={handleCheckbox}
                  checked={val.isCompleted}
                  name={val.id}
                  className="w-5 h-5 cursor-pointer"
                />

                <div
                  className={`text-sm sm:text-base ${
                    val.isCompleted ? "line-through text-gray-400" : ""
                  }`}
                >
                  {val.todo}
                </div>
              </div>

              {/* Right buttons */}
              <div className="flex gap-2">
                <button
                  className="px-4 py-2 bg-[#885DF5] rounded-xl text-white hover:bg-[#6d46d6] transition w-full sm:w-auto"
                  onClick={() => handleEdit(val)}
                >
                  Edit
                </button>

                <button
                  className="px-4 py-2 bg-red-500 rounded-xl text-white hover:bg-red-600 transition w-full sm:w-auto"
                  onClick={() => handleDelete(val)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
