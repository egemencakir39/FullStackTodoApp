"use client";
import React, { useEffect } from "react";
import Todo from "@/components/Todo";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTodos } from "@/redux/todoSlice";
import { createTodo } from "@/redux/todoSlice";

const Homecontent = () => {
  const dispatch = useDispatch();
  const [content, setContent] = useState("");
  const { items, loading, error } = useSelector((state) => state.todos);

  useEffect(() => {
    dispatch(getTodos());
  }, [dispatch]);

  const add = async () => {
    await dispatch(createTodo({ content, userId: "12345" }));
    window.location.reload();
  };

  return (
    <div className="flex items-center justify-center mt-15">
      <div>
        <h1 className="text-center text-5xl">Full Stack To-Do List</h1>
        <div className="mt-5 flex justify-center">
          <input
            className="border-1 rounded-md py-1.5 px-8 text-center mr-3 border-[#9f2ce2]"
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter your todo.."
          />
          <button onClick={add} className="bg-gradient-to-r from-[#3517bb] to-[#9f2ce2] cursor-pointer px-4 py-2 rounded-md text-white">
            Add
          </button>
        </div>
        <div>
          {items.map((todo) => (
            <Todo key={todo._id} todo={todo} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Homecontent;
