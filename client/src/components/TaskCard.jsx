import { Trash2, Pencil, CheckCircle } from "lucide-react";

export default function TaskCard({ task, onDelete, onToggle, onEdit }) {
  const isCompleted = task.status === "completed";

  return (
    <div className="group flex items-start justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 shadow-sm hover:border-indigo-500/70 hover:bg-slate-900 transition-colors">
      <div className="flex-1 space-y-1">
        <h3
          className={`text-sm font-semibold text-slate-100 ${
            isCompleted ? "line-through text-slate-500" : ""
          }`}
        >
          {task.title}
        </h3>
        <p className="text-xs text-slate-400">
          <span className="capitalize">{task.priority}</span>
          {" • "}
          {task.dueDate
            ? new Date(task.dueDate).toDateString()
            : "No due date"}
        </p>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onToggle(task)}
          className={`inline-flex items-center justify-center rounded-lg p-1.5 text-xs font-medium transition-colors ${
            isCompleted
              ? "bg-emerald-600 text-white hover:bg-emerald-500"
              : "bg-slate-800 text-emerald-300 hover:bg-slate-700"
          }`}
        >
          <CheckCircle className="h-4 w-4" />
        </button>
        <button
          onClick={() => onEdit(task)}
          className="inline-flex items-center justify-center rounded-lg p-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="inline-flex items-center justify-center rounded-lg p-1.5 text-xs font-medium bg-red-600 text-white hover:bg-red-500 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}