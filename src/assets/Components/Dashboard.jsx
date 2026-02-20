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
  //  console.log(todos);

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
    // console.log("in se effect todsos")
  }, [todos]);

  //Code using useState//
  // const [todo, setTodo] = useState("");
  // const [todos, setTodos] = useState(() => {
  //   const data = localStorage.getItem("todos");
  //   return data ? JSON.parse(data) : [];
  // });
  // const [editId, setEditID] = useState(null);

  //   console.log(todos);

  // const handleAdd = () => {
  //   if (editId) {
  //     setTodos((prev) => {
  //       return prev.map((item) => {
  //         return item.id === editId ? { ...item, todo: todo } : item;
  //       });
  //     });

  //     setEditID(null);
  //     setTodo("");
  //   } else {
  //     setTodos((prev) => {
  //       const updated = [...prev, { id: uuidv4(), todo, isCompleted: false }];
  //       //   console.log(updated);
  //       return updated;
  //     });
  //     setTodo("");
  //   }
  // };

  // const handleCheckbox = (e) => {
  //   let id = e.target.name;
  //   // console.log(id)
  //   setTodos((prev) => {
  //     return prev.map((item) => {
  //       return item.id === id
  //         ? { ...item, isCompleted: !item.isCompleted }
  //         : item;
  //     });
  //   });
  //   // console.log(todos);
  // };

  // const handleEdit = (id) => {
  //   let editTodo = todos.find((item) => item.id === id);
  //   setTodo(editTodo.todo);
  //   setEditID(id);
  // };

  // const handleDelete = (id) => {
  //   setTodos((prev) => {
  //     return prev.filter((item) => item.id !== id);
  //   });
  //   setTodo("");
  // };

  // const saveToLS = () => {
  //   localStorage.setItem("todos", JSON.stringify(todos));
  // };

  // useEffect(() => {
  //   let todoString = JSON.parse(localStorage.getItem("todos"));
  //   if (todoString) {
  //     let todos = todoString;
  //     setTodos(todos);
  //   }
  //   console.log("in use effect empty")
  // }, []);

  // useEffect(() => {
  //   saveToLS();
  //   // console.log("in se effect todsos")
  // }, [todos]);

  //   console.log(todos);

  return (
    <div className="max-w-[1280px] mx-auto bg-[#EDE9FE] mt-[20px] min-h-[80vh] rounded-[15px]">
      <div className="font-bold text-center pt-[20px] text-[28px]">
        VP-Tasks -- Manage your todos at one place
      </div>
      <div className=" px-[30px] pt-[20px] ">
        <h1 className="text-[24px] font-bold">Add a Todo</h1>
        <div className="flex gap-[10px] pt-[15px] justify-between">
          <input
            type="text"
            className="rounded-[100px] w-full p-[8px]"
            onChange={(e) => setTodo(e.target.value)}
            value={todo}
          />
          <button
            className="px-[25px] bg-[#885DF5] rounded-[15px] text-white"
            onClick={handleAdd}
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>
      </div>
      <div className="pt-[20px] px-[30px]">
        <h1 className="text-[24px] font-bold">Your Todos</h1>
        {/* {console.log(todos)} */}
        {todos.map((val, index) => {
          return (
            <div className="flex justify-between pt-[10px]" key={index}>
              <div className="flex items-center gap-[10px]">
                <input
                  type="checkbox"
                  onChange={handleCheckbox}
                  checked={val.isCompleted}
                  name={val.id}
                />
                <div className={val.isCompleted ? "line-through" : ""}>
                  {val.todo}
                </div>
              </div>
              <div className="flex gap-[10px]">
                <button
                  className="px-[20px] py-[8px] bg-[#885DF5] rounded-[15px] text-white"
                  onClick={() => handleEdit(val)}
                >
                  Edit
                </button>
                <button
                  className="px-[20px] py-[8px] bg-[#885DF5] rounded-[15px] text-white"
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
