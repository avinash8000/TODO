import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ tasks = [], onEdit, onDelete, onToggle }) {
  if (!tasks.length) return <div className="text-sm text-gray-500">No tasks yet. Add some!</div>;

  return (
    <ul className="space-y-2">
      {tasks.map((t) => (
        <TodoItem key={t._id} todo={t} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </ul>
  );
}
