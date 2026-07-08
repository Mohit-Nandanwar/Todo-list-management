import React, { useState } from "react";
import { useTodoContext } from "../context/TodoContext";

function TodoItem({ todo }) {
  const { updateTodo, deleteTodo, toggleComplete } = useTodoContext();
  const [editable, setEditable] = useState(false);
  const [newTodo, setNewTodo] = useState(todo.todo);

  const handleUpdate = () => {
    if (!newTodo.trim()) return;
    updateTodo(todo.id, { todo: newTodo });
    setEditable(false);
  };

  return (
    <div className="flex items-center justify-between w-full bg-white/10 px-3 py-2 rounded-lg">
      <input
        type="checkbox"
        checked={todo.isCompleted}
        onChange={() => toggleComplete(todo.id)}
        className="mr-2"
      />

      {editable ? (
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-1 px-2 py-1 rounded bg-white/20 outline-none"
        />
      ) : (
        <span
          className={`flex-1 ${
            todo.isCompleted ? "line-through text-gray-400" : ""
          }`}
        >
          {todo.todo}
        </span>
      )}

      <div className="flex gap-2 ml-2">
        {editable ? (
          <button
            onClick={handleUpdate}
            className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setEditable(true)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
