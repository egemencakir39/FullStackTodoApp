"use client";
import React, { useEffect, useState } from "react";
import { LiaEdit } from "react-icons/lia";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { useDispatch } from "react-redux";
import { updateTodo } from "@/redux/todoSlice";
import { deleteTodo } from "@/redux/todoSlice";

const Todo = ({ todo }) => {
  const dispatch = useDispatch();
  const [completed, setCompleted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [todoText, setTodoText] = useState(todo.content);

  const handleUpdate = async () => {
    const content = todoText.trim();
    if (!content) return;
    await dispatch(
      updateTodo({ id: todo._id, updatedData: { content: todoText } })
    );
    window.location.reload();
  };
  const handleDelete = async () => {
    await dispatch(deleteTodo(todo._id));
    window.location.reload();
  };

  return (
    <div className=" text-xl flex justify-between mt-5 py-4 px-3 bg-gradient-to-r from-[#3517bb] to-[#9f2ce2]">
      <div>
        {isEditing ? (
          <div>
            <input
              type="text"
              value={todoText}
              onChange={(e) => setTodoText(e.target.value)}
              className="text-white border-b-1"
            />{" "}
            <button
              onClick={() => {
                handleUpdate();
                setIsEditing(false);
              }}
              className="bg-[#3517bb] cursor-pointer px-4 text-sm py-2 rounded-md text-white"
            >
              Gönder
            </button>
          </div>
        ) : (
          todo.content
        )}
      </div>
      <div>
        <div className=" cursor-pointer flex items-center gap-2">
          <LiaEdit
            onClick={() => setIsEditing(true)}
            className="text-2xl cursor-pointer hover:text-green-500"
          />
          <IoMdCloseCircleOutline
            onClick={() => handleDelete()}
            className="text-2xl cursor-pointer hover:text-red-400"
          />
        </div>
      </div>
    </div>
  );
};

export default Todo;
