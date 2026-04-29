import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTheme, useTaskContext } from "../App";
import TaskModal from "../components/TaskModal";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dark } = useTheme();
  const { tasks, updateTask, deleteTask, toggleTask } = useTaskContext();
  const [editOpen, setEditOpen] = useState(false);

  const task = tasks.find(t => String(t.id) === String(id));

  if (!task) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className={`text-2xl font-bold mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Task Not Found</h2>
          <p className={`mb-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>This task doesn't exist or was deleted.</p>
          <Link to="/tasks" className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-400 text-slate-900 font-semibold rounded-xl hover:bg-amber-300 transition-colors">
            ← Back to Tasks
          </Link>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm("Delete this task permanently?")) {
      deleteTask(task.id);
      navigate("/tasks");
    }
  };

  const handleSave = (data) => {
    updateTask(task.id, data);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-6 py-10">
      {/* Back */}
      <Link
        to="/tasks"
        className={`inline-flex items-center gap-1.5 text-sm font-medium mb-8 transition-colors ${
          dark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-800"
        }`}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 2L4 7l5 5"/>
        </svg>
        Back to Tasks
      </Link>

      {/* Main Card */}
      <div className={`rounded-2xl border overflow-hidden ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
        {/* Top band */}
        <div className={`h-1 w-full ${task.completed ? "bg-gradient-to-r from-emerald-400 to-emerald-600" : "bg-gradient-to-r from-amber-400 to-amber-500"}`} />

        <div className="p-8">
          {/* Status badge */}
          <div className="flex items-center justify-between mb-6">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              task.completed
                ? dark ? "bg-emerald-900/40 text-emerald-400" : "bg-emerald-50 text-emerald-700"
                : dark ? "bg-amber-900/30 text-amber-400" : "bg-amber-50 text-amber-700"
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${task.completed ? "bg-emerald-400" : "bg-amber-400"}`} />
              {task.completed ? "Completed" : "Pending"}
            </span>
            <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>ID #{task.id}</span>
          </div>

          {/* Title */}
          <h1 className={`text-2xl font-bold leading-snug mb-8 ${
            task.completed
              ? dark ? "text-slate-400 line-through" : "text-slate-400 line-through"
              : dark ? "text-white" : "text-slate-900"
          }`}>
            {task.title}
          </h1>

          {/* Meta grid */}
          <div className={`grid grid-cols-2 gap-4 mb-8 p-5 rounded-xl ${dark ? "bg-slate-800/60" : "bg-slate-50"}`}>
            <div>
              <p className={`text-xs uppercase tracking-wider font-semibold mb-1.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>User ID</p>
              <p className={`text-lg font-bold ${dark ? "text-slate-200" : "text-slate-700"}`}>{task.userId}</p>
            </div>
            <div>
              <p className={`text-xs uppercase tracking-wider font-semibold mb-1.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>Status</p>
              <p className={`text-lg font-bold ${task.completed ? "text-emerald-500" : "text-amber-400"}`}>
                {task.completed ? "Done ✓" : "Pending"}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => toggleTask(task.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                task.completed
                  ? dark ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  : "bg-emerald-500 text-white hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
              }`}
            >
              {task.completed ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="7" cy="7" r="5"/><path d="M7 5v4M7 10.5v.5"/>
                  </svg>
                  Mark Pending
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 7.5L5 10.5L12 3"/>
                  </svg>
                  Mark Done
                </>
              )}
            </button>

            <button
              onClick={() => setEditOpen(true)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                dark ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 2l2 2-7 7H3v-2l7-7z"/>
              </svg>
              Edit
            </button>

            <button
              onClick={handleDelete}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 4h10M5 4V2h4v2M6 7v4M8 7v4M3 4l1 8h6l1-8"/>
              </svg>
              Delete
            </button>
          </div>
        </div>
      </div>

      <TaskModal
        isOpen={editOpen}
        task={task}
        onClose={() => setEditOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}

export default TaskDetail;
