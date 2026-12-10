
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import API from "../components/api";

const initialForm = {
  title: "",
  description: "",
  status: "Pending",
  dueDate: "",
  assignedTo: "",
};

const taskRequest = async (method, url, body) => {
  try {
    const config = {
      method,
      url,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    };

    if (body !== undefined) config.data = body;

    const response = await API.request(config);
    return response.data;
  } catch (err) {
    throw new Error(
      err.response?.data?.message || err.message || "Task request failed"
    );
  }
};

const getTasks = () => taskRequest("get", "/api/tasks");
const createTask = (payload) => taskRequest("post", "/api/tasks", payload);
const getTaskById = (id) => taskRequest("get", `/api/tasks/${id}`);
const updateTask = (id, payload) =>
  taskRequest("patch", `/api/tasks/${id}`, payload);
const deleteTask = (id) => taskRequest("delete", `/api/tasks/${id}`);

export default function TasksPage({ user }) {
  let tokenRole = "";
  try {
    tokenRole = jwtDecode(localStorage.getItem("token") || "").role || "";
  } catch {
    tokenRole = "";
  }
  const isAdmin =
    (user?.role || tokenRole).toLowerCase() === "admin";

  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [editing, setEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    if (!isAdmin) return;

    let active = true;
    taskRequest("get", "/api/user/task-assignees")
      .then((response) => {
        if (active) setUsers(response.data || []);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });

    return () => {
      active = false;
    };
  }, [isAdmin]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditing(false);
    setShowForm(false);
  };

  // CREATE TASK
  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const payload = { ...form };

      if (!isAdmin) delete payload.assignedTo;

      const data = await createTask(payload);

      await loadTasks();
      setSelectedTask(data.task);
      resetForm();
    } catch (err) {
      setError(err.message);
    }
  };

  // SELECT TASK
  const handleSelect = async (id) => {
    try {
      setError("");
      const data = await getTaskById(id);
      setSelectedTask(data.task);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  };

  // OPEN EDIT FORM
  const handleEdit = () => {
    setForm({
      title: selectedTask.title || "",
      description: selectedTask.description || "",
      status: selectedTask.status || "Pending",
      dueDate: selectedTask.dueDate
        ? new Date(selectedTask.dueDate).toISOString().slice(0, 10)
        : "",
      assignedTo:
        selectedTask.assignedTo?._id ||
        selectedTask.assignedTo ||
        "",
    });

    setEditing(true);
  };

  // UPDATE TASK
  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const payload = { ...form };

      if (!isAdmin) delete payload.assignedTo;

      const data = await updateTask(selectedTask._id, payload);

      setSelectedTask(data.task);
      await loadTasks();
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  };

  // DELETE TASK
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTask(selectedTask._id);

      setTasks((prev) =>
        prev.filter((task) => task._id !== selectedTask._id)
      );

      setSelectedTask(null);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not set";
    return new Date(date).toLocaleDateString();
  };

  const assignedUser = (task) => {
    const assigned = task.assignedTo;
    return assigned?.name || assigned?.email || assigned?._id || assigned;
  };

  const statusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "In Progress":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen flex justify-center bg-slate-100 p-6">
      <div className="w-full max-w-5xl">

        {/* HEADER */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-600">
              Tasks
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage and track your tasks
            </p>
          </div>

          <button
            onClick={() => {
              setForm(initialForm);
              setEditing(false);
              setShowForm(!showForm);
            }}
            className="rounded-md bg-green-500 px-4 py-2 text-black"
          >
            + Create Task
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-4 rounded-md border border-red-300 bg-white p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* CREATE FORM */}
        {showForm && (
          <form
            onSubmit={handleCreate}
            className="mb-6 rounded-2xl border border-slate-200 bg-white p-6"
          >
            <h2 className="mb-4 font-semibold text-gray-700">
              Create New Task
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                name="title"
                placeholder="Task title"
                value={form.title}
                onChange={handleChange}
                required
                minLength={3}
                maxLength={120}
                className="w-full border border-blue-300 rounded-2xl p-2"
              />

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full border border-blue-300 rounded-2xl p-2"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                className="w-full border border-blue-300 rounded-2xl p-2"
              />

              {isAdmin && (
                <label className="block text-gray-700 font-medium mb-1">
                  Assigned To
                  <select
                    name="assignedTo"
                    value={form.assignedTo}
                    onChange={handleChange}
                    required
                    className="w-full border border-blue-300 rounded-2xl p-2"
                  >
                    <option value="">Select a user</option>
                    {users.map((user) => (
                      <option key={user._id} value={user._id}>
                        {user.name} ({user.email})
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <textarea
                name="description"
                placeholder="Task description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="w-full border border-blue-300 rounded-2xl p-2 sm:col-span-2"
              />
            </div>

            <div className="mt-4 flex gap-3">
              <button
                type="submit"
                className="rounded-md bg-green-500 px-4 py-2 text-black"
              >
                Create
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="rounded-md border border-blue-300 px-4 py-2 text-gray-700"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* TASK CARDS */}
        <div className="mb-6">
          <h2 className="mb-4 font-semibold text-gray-700">
            {isAdmin ? "All Tasks" : "My Tasks"}
          </h2>

          {loading ? (
            <p className="text-gray-600">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
              <p className="text-gray-600">No tasks available.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {tasks.map((task) => (
                <button
                  key={task._id}
                  onClick={() => handleSelect(task._id)}
                  className={`rounded-xl border border-slate-200 bg-white p-4 text-left ${
                      selectedTask?._id === task._id
                        ? "border-blue-500"
                        : ""
                    }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      Task
                    </span>
                    <span
                      className={`rounded-full px-2 py-1 text-xs
                        ${statusStyle(task.status)}`}
                    >
                      {task.status}
                    </span>
                  </div>

                  <h3 className="font-semibold text-gray-700">
                    {task.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-600">
                    {task.description || "No description"}
                  </p>

                  <p className="mt-4 text-xs text-gray-500">
                    Due: {formatDate(task.dueDate)}
                  </p>

                  {isAdmin && (
                    <p className="mt-2 text-xs text-blue-600">
                      Assigned: {assignedUser(task)}
                    </p>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* TASK DETAILS */}
        {selectedTask && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-gray-700">
                Task Details
              </h2>

              {!editing && (
                <div className="flex gap-2">
                  <button
                    onClick={handleEdit}
                    className="rounded-md border border-blue-300 px-3 py-2 text-sm text-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="rounded-md border border-red-300 px-3 py-2 text-sm text-red-700"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>

            {editing ? (
              <form onSubmit={handleUpdate} className="space-y-4">
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full border border-blue-300 rounded-2xl p-2"
                />

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="w-full border border-blue-300 rounded-2xl p-2"
                />

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full border border-blue-300 rounded-2xl p-2"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={handleChange}
                  className="w-full border border-blue-300 rounded-2xl p-2"
                />

                {isAdmin && (
                  <label className="block text-gray-700 font-medium mb-1">
                    Assigned To
                    <select
                      name="assignedTo"
                      value={form.assignedTo}
                      onChange={handleChange}
                      required
                      className="w-full border border-blue-300 rounded-2xl p-2"
                    >
                      {!users.some((user) => user._id === form.assignedTo) && (
                        <option value={form.assignedTo}>
                          {assignedUser(selectedTask)}
                        </option>
                      )}
                      {users.map((user) => (
                        <option key={user._id} value={user._id}>
                          {user.name} ({user.email})
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="rounded-md bg-green-500 px-4 py-2 text-black"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="rounded-md border border-blue-300 px-4 py-2 text-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    {[
                      ["Task ID", selectedTask._id],
                      ["Title", selectedTask.title],
                      ["Description", selectedTask.description || "-"],
                      ["Status", selectedTask.status],
                      ["Due Date", formatDate(selectedTask.dueDate)],
                      ["Created Date", formatDate(selectedTask.createDate)],
                      ["Assigned To", assignedUser(selectedTask)],
                    ].map(([label, value]) => (
                      <tr key={label} className="border-b last:border-0">
                        <th className="w-1/3 py-3 pr-4 text-left font-medium text-gray-600">
                          {label}
                        </th>
                        <td className="py-3 text-gray-700">
                          {value || "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
