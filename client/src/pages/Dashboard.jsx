import { useEffect, useState } from "react";
import api from "../services/api";
import TaskCard from "../components/TaskCard";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Plus, LogOut, Search } from "lucide-react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editTask, setEditTask] = useState(null);

  const navigate = useNavigate();

  const fetchTasks = async () => {
    const { data } = await api.get("/tasks");
    setTasks(data);
  };

  const createTask = async () => {
    if (!title.trim()) {
      toast.error("Task title required");
      return;
    }

    await api.post("/tasks", { title, priority, dueDate });
    toast.success("Task created");

    setTitle("");
    setPriority("medium");
    setDueDate("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    await api.delete(`/tasks/${id}`);
    toast.success("Task deleted");
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await api.put(`/tasks/${task._id}`, {
      status: task.status === "completed" ? "pending" : "completed",
    });

    toast.success("Task updated");
    fetchTasks();
  };

  const updateTask = async () => {
    if (!editTask.title.trim()) {
      toast.error("Title required");
      return;
    }

    await api.put(`/tasks/${editTask._id}`, editTask);
    toast.success("Task updated");

    setEditTask(null);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const filteredTasks = tasks
    .filter((task) => (filter === "all" ? true : task.status === filter))
    .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-semibold shadow-sm">
              TM
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-slate-50">
                Task Manager
              </h2>
              <p className="hidden sm:block text-xs text-slate-500">
                Stay on top of your tasks.
              </p>
            </div>
          </div>

          <button
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-200 hover:bg-slate-800 hover:border-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Create task form */}
        <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-slate-100">
            Create new task
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <input
              className="col-span-2 md:col-span-2 rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <select
              className="rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>

            <input
              type="date"
              className="rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <button
              onClick={createTask}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add</span>
            </button>
          </div>
        </section>

        {/* Filters + search + quick add (existing logic kept) */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {["all", "pending", "completed"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    filter === status
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "bg-slate-900 text-slate-300 border border-slate-700 hover:bg-slate-800 hover:border-slate-600"
                  }`}
                >
                  <span className="capitalize">{status}</span>
                </button>
              ))}
            </div>

            <div className="w-full sm:w-64">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>

          {filteredTasks.length === 0 && (
            <p className="text-center text-sm text-slate-500 mt-2">
              No tasks found.
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add new task..."
              className="flex-1 rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
            <button
              onClick={createTask}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              Add
            </button>
          </div>
        </section>

        {/* Task list (logic unchanged: still uses tasks, not filteredTasks) */}
        <section className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onDelete={deleteTask}
              onToggle={toggleTask}
              onEdit={setEditTask}
            />
          ))}
        </section>
      </main>
    </div>
  );
}