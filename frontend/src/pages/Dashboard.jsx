import React, { useEffect, useState, useRef } from "react";
import API from "../services/api";
import { clearToken } from "../utils/auth";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("all");
  const timersRef = useRef({});

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data || []);
      scheduleReminders(res.data || []);
    } catch (e) {
      console.error("fetch tasks error", e);
    }
  };

  useEffect(() => {
    fetchTasks();
    // ask for notification permission
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  function scheduleReminders(list) {
    // clear existing
    Object.values(timersRef.current).forEach(clearTimeout);
    timersRef.current = {};

    (list || []).forEach((t) => {
      if (!t.reminderAt || t.completed) return;
      const then = new Date(t.reminderAt).getTime();
      const diff = then - Date.now();
      if (diff > 0) {
        const id = setTimeout(() => {
          if (Notification && Notification.permission === "granted") {
            new Notification("Reminder", { body: t.title });
          } else {
            alert(`Reminder: ${t.title}`);
          }
        }, diff);
        timersRef.current[t._id] = id;
      }
    });
  }

  const addTask = async (payload) => {
    await API.post("/tasks", payload);
    fetchTasks();
  };

  const updateTask = async (id, payload) => {
    await API.put(`/tasks/${id}`, payload);
    setEditing(null);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const toggleComplete = async (id, completed) => {
    await API.put(`/tasks/${id}`, { completed });
    fetchTasks();
  };

  const logout = () => {
    clearToken();
    window.location.href = "/login";
  };

  const visible = tasks
    .filter((t) => {
      if (filter === "all") return true;
      if (filter === "active") return !t.completed;
      if (filter === "completed") return t.completed;
      return true;
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">My To-Do</h1>
          <div className="flex items-center gap-3">
            <button onClick={fetchTasks} className="px-3 py-1 border rounded">Refresh</button>
            <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white p-4 rounded shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium">Tasks</h2>
              <div className="space-x-2">
                <button onClick={() => setFilter("all")} className={`px-2 py-1 rounded ${filter==="all" ? "bg-indigo-600 text-white":"border"}`}>All</button>
                <button onClick={() => setFilter("active")} className={`px-2 py-1 rounded ${filter==="active" ? "bg-indigo-600 text-white":"border"}`}>Active</button>
                <button onClick={() => setFilter("completed")} className={`px-2 py-1 rounded ${filter==="completed" ? "bg-indigo-600 text-white":"border"}`}>Done</button>
              </div>
            </div>

            <TodoList
              tasks={visible}
              onEdit={(t) => setEditing(t)}
              onDelete={deleteTask}
              onToggle={toggleComplete}
            />
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-medium mb-2">{editing ? "Edit Task" : "New Task"}</h2>
            <TodoForm
              onAdd={addTask}
              editing={editing}
              onUpdate={updateTask}
              onCancel={() => setEditing(null)}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
