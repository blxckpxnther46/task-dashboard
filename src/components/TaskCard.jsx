import { Link } from "react-router-dom";
import { useTheme, useTaskContext } from "../App";

export default function TaskCard({ task, onEdit }) {
  const { dark } = useTheme();
  const { toggleTask, deleteTask } = useTaskContext();

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleTask(task.id);
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm("Delete this task?")) deleteTask(task.id);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onEdit(task);
  };

  return (
    <div className={`group relative rounded-xl border transition-all duration-200 overflow-hidden ${
      dark
        ? task.completed
          ? "bg-slate-900 border-slate-700/50 hover:border-emerald-700/60"
          : "bg-slate-900 border-slate-700/50 hover:border-amber-500/60"
        : task.completed
          ? "bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md"
          : "bg-white border-slate-200 hover:border-amber-300 hover:shadow-md"
    }`}>
      {/* Status stripe */}
      <div className={`absolute left-0 top-0 bottom-0 w-0.5 transition-colors duration-200 ${
        task.completed ? "bg-emerald-500" : "bg-amber-400"
      }`} />

      <div className="p-5 pl-6">
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={handleToggle}
            className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
              task.completed
                ? "bg-emerald-500 border-emerald-500"
                : dark
                  ? "border-slate-600 hover:border-amber-400 bg-transparent"
                  : "border-slate-300 hover:border-amber-400 bg-transparent"
            }`}
            aria-label="Toggle task"
          >
            {task.completed && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>

          {/* Title + badge */}
          <div className="flex-1 min-w-0">
            <Link to={`/tasks/${task.id}`} className="block">
              <h3 className={`text-sm font-medium leading-snug transition-colors ${
                task.completed
                  ? dark ? "text-slate-500 line-through" : "text-slate-400 line-through"
                  : dark ? "text-slate-100 group-hover:text-amber-300" : "text-slate-800 group-hover:text-amber-600"
              }`}>
                {task.title}
              </h3>
            </Link>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                task.completed
                  ? dark ? "bg-emerald-900/40 text-emerald-400" : "bg-emerald-50 text-emerald-700"
                  : dark ? "bg-amber-900/30 text-amber-400" : "bg-amber-50 text-amber-700"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${task.completed ? "bg-emerald-400" : "bg-amber-400"}`} />
                {task.completed ? "Done" : "Pending"}
              </span>

              {/* Actions - show on hover */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                <button
                  onClick={handleEdit}
                  className={`p-1.5 rounded-lg text-xs transition-colors ${
                    dark ? "text-slate-400 hover:text-white hover:bg-slate-700" : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                  }`}
                  title="Edit task"
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 2l2 2-7 7H3v-2l7-7z"/>
                  </svg>
                </button>
                <button
                  onClick={handleDelete}
                  className={`p-1.5 rounded-lg text-xs transition-colors ${
                    dark ? "text-slate-400 hover:text-red-400 hover:bg-red-900/20" : "text-slate-400 hover:text-red-500 hover:bg-red-50"
                  }`}
                  title="Delete task"
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 4h10M5 4V2h4v2M6 7v4M8 7v4M3 4l1 8h6l1-8"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
