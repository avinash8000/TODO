import React from "react";

export default function TodoItem({ todo, onEdit, onDelete, onToggle }) {
  const due = todo.reminderAt ? new Date(todo.reminderAt) : null;

  return (
    <li className={`p-3 rounded border flex items-start justify-between ${todo.completed ? "bg-green-50" : "bg-white"}`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => onToggle(todo._id, e.target.checked)}
          className="mt-1 h-5 w-5"
        />
        <div>
          <div className="flex items-center gap-2">
            <h3 className={`font-medium ${todo.completed ? "line-through text-gray-500" : ""}`}>{todo.title}</h3>
            <span className={`text-xs px-2 py-0.5 rounded ${todo.priority==="high"?"bg-red-100 text-red-700": todo.priority==="low"?"bg-green-100 text-green-700":"bg-yellow-100 text-yellow-700"}`}>{todo.priority}</span>
            {todo.reminderAt && <span title="Has reminder" className="ml-2 text-xs text-indigo-600">⏰</span>}
          </div>
          {todo.note && <p className="text-sm text-gray-600">{todo.note}</p>}
          {due && <p className="text-xs text-gray-500 mt-1">Reminder: {due.toLocaleString()}</p>}
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={() => onEdit(todo)} className="px-2 py-1 border rounded text-sm">Edit</button>
        <button onClick={() => onDelete(todo._id)} className="px-2 py-1 border rounded text-sm text-red-600">Delete</button>
      </div>
    </li>
  );
}
