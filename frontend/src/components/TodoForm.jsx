import React, { useEffect, useState } from "react";

const defaultForm = { title: "", note: "", priority: "normal", reminderAt: "", completed: false };

export default function TodoForm({ onAdd, editing, onUpdate, onCancel }) {
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (editing) {
      setForm({
        title: editing.title || "",
        note: editing.note || "",
        priority: editing.priority || "normal",
        // convert ISO to local datetime-local value (YYYY-MM-DDTHH:mm)
        reminderAt: editing.reminderAt ? editing.reminderAt.slice(0, 16) : "",
        completed: !!editing.completed,
      });
    } else {
      setForm(defaultForm);
    }
  }, [editing]);

  const submit = (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      note: form.note,
      priority: form.priority,
      reminderAt: form.reminderAt ? new Date(form.reminderAt).toISOString() : null,
      completed: !!form.completed,
    };

    if (editing) onUpdate(editing._id, payload);
    else onAdd(payload);

    setForm(defaultForm);
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <input
        className="w-full border rounded px-3 py-2"
        placeholder="Task title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <textarea
        className="w-full border rounded px-3 py-2"
        placeholder="Note (optional)"
        rows={3}
        value={form.note}
        onChange={(e) => setForm({ ...form, note: e.target.value })}
      />
      <div className="flex gap-2">
        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
          className="border rounded px-3 py-2"
        >
          <option value="low">Low</option>
          <option value="normal">Normal</option>
          <option value="high">High</option>
        </select>
        <input
          type="datetime-local"
          value={form.reminderAt}
          onChange={(e) => setForm({ ...form, reminderAt: e.target.value })}
          className="border rounded px-3 py-2"
        />
      </div>

      <div className="flex gap-2">
        <button type="submit" className="bg-indigo-600 text-white px-3 py-2 rounded">
          {editing ? "Update Task" : "Add Task"}
        </button>
        {editing ? (
          <button type="button" onClick={onCancel} className="px-3 py-2 border rounded">
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
