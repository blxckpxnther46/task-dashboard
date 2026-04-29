import { useState } from "react";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import { useTheme, useTaskContext } from "../App";

const FILTERS = ["All", "Pending", "Done"];

function Tasks() {
  const { dark } = useTheme();
  const { tasks, addTask, updateTask } = useTaskContext();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState({ open: false, task: null });

  const filtered = tasks.filter(t => {
    const matchFilter = filter === "All" || (filter === "Done" ? t.completed : !t.completed);
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.filter(t => !t.completed).length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const openAdd = () => setModal({ open: true, task: null });
  const openEdit = (task) => setModal({ open: true, task });
  const closeModal = () => setModal({ open: false, task: null });

  const handleSave = (data) => {
    if (modal.task) {
      updateTask(modal.task.id, data);
    } else {
      addTask(data);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className={`text-3xl md:text-4xl font-bold tracking-tight mb-1 ${dark ? "text-white" : "text-slate-900"}`}>
            Your Tasks
          </h1>
          <p className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>
            {completedCount} of {tasks.length} completed
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 text-slate-900 font-semibold text-sm hover:bg-amber-300 transition-colors shadow-lg shadow-amber-400/20 flex-shrink-0"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M7 2v10M2 7h10"/>
          </svg>
          Add Task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total", value: tasks.length, color: dark ? "text-slate-100" : "text-slate-900", bg: dark ? "bg-slate-800/60 border-slate-700/50" : "bg-white border-slate-200" },
          { label: "Done", value: completedCount, color: "text-emerald-500", bg: dark ? "bg-slate-800/60 border-emerald-800/40" : "bg-white border-emerald-200" },
          { label: "Pending", value: pendingCount, color: "text-amber-400", bg: dark ? "bg-slate-800/60 border-amber-800/40" : "bg-white border-amber-200" },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`rounded-xl p-5 border ${bg}`}>
            <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${dark ? "text-slate-500" : "text-slate-400"}`}>{label}</p>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      {tasks.length > 0 && (
        <div className={`rounded-xl p-5 border mb-8 ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
          <div className="flex items-center justify-between mb-3">
            <span className={`text-sm font-medium ${dark ? "text-slate-300" : "text-slate-600"}`}>Overall Progress</span>
            <span className="text-sm font-bold text-amber-400">{progress}%</span>
          </div>
          <div className={`h-2 rounded-full overflow-hidden ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className={`flex-1 relative`}>
          <svg className={`absolute left-3 top-1/2 -translate-y-1/2 ${dark ? "text-slate-500" : "text-slate-400"}`} width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="6.5" cy="6.5" r="5"/>
            <path d="M11 11l2.5 2.5"/>
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors ${
              dark
                ? "bg-slate-900 border-slate-700 text-white placeholder-slate-500"
                : "bg-white border-slate-200 text-slate-900 placeholder-slate-400"
            }`}
          />
        </div>
        <div className={`flex rounded-xl border overflow-hidden ${dark ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"}`}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-amber-400 text-slate-900"
                  : dark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Task Grid */}
      {filtered.length === 0 ? (
        <div className={`text-center py-20 rounded-2xl border-2 border-dashed ${dark ? "border-slate-800" : "border-slate-200"}`}>
          <div className="text-4xl mb-3">{search ? "🔍" : "📋"}</div>
          <p className={`font-semibold mb-1 ${dark ? "text-slate-300" : "text-slate-700"}`}>
            {search ? "No tasks found" : "No tasks yet"}
          </p>
          <p className={`text-sm ${dark ? "text-slate-500" : "text-slate-400"}`}>
            {search ? "Try a different search" : "Add your first task to get started"}
          </p>
          {!search && (
            <button onClick={openAdd} className="mt-4 px-4 py-2 rounded-lg bg-amber-400 text-slate-900 text-sm font-semibold hover:bg-amber-300 transition-colors">
              + Add Task
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(task => (
            <TaskCard key={task.id} task={task} onEdit={openEdit} />
          ))}
        </div>
      )}

      <TaskModal
        isOpen={modal.open}
        task={modal.task}
        onClose={closeModal}
        onSave={handleSave}
      />
    </div>
  );
}

export default Tasks;
