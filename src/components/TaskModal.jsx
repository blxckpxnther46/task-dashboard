import { useState, useEffect } from "react";
import { useTheme } from "../App";

export default function TaskModal({ isOpen, onClose, onSave, task }) {
  const { dark } = useTheme();
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);
  const isEdit = !!task;

  useEffect(() => {
    if (isOpen) {
      setTitle(task?.title || "");
      setCompleted(task?.completed || false);
    }
  }, [isOpen, task]);

  if (!isOpen) return null;

  const handleSave = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onSave({ title: trimmed, completed });
    onClose();
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) handleSave();
    if (e.key === "Escape") onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal */}
      <div className={`relative w-full max-w-md rounded-2xl shadow-2xl border transition-colors ${
        dark ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"
      }`}>
        {/* Header */}
        <div className={`flex items-center justify-between px-6 py-5 border-b ${dark ? "border-slate-800" : "border-slate-100"}`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center">
              {isEdit ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 2l2 2-7 7H3v-2l7-7z"/>
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 2v10M2 7h10"/>
                </svg>
              )}
            </div>
            <h2 className={`text-base font-semibold ${dark ? "text-white" : "text-slate-900"}`}>
              {isEdit ? "Edit Task" : "New Task"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors ${dark ? "text-slate-400 hover:text-white hover:bg-slate-800" : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"}`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 3l10 10M13 3L3 13"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-5">
          <div>
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${dark ? "text-slate-400" : "text-slate-500"}`}>
              Task Title
            </label>
            <textarea
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleKey}
              placeholder="What needs to be done?"
              rows={3}
              autoFocus
              className={`w-full px-4 py-3 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors ${
                dark
                  ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500"
                  : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
              }`}
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCompleted(c => !c)}
              className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                completed
                  ? "bg-emerald-500 border-emerald-500"
                  : dark ? "border-slate-600 hover:border-amber-400" : "border-slate-300 hover:border-amber-400"
              }`}
            >
              {completed && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
            <span className={`text-sm ${dark ? "text-slate-300" : "text-slate-600"}`}>
              Mark as completed
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className={`flex items-center justify-end gap-3 px-6 py-4 border-t ${dark ? "border-slate-800" : "border-slate-100"}`}>
          <button
            onClick={onClose}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              dark ? "text-slate-400 hover:text-white hover:bg-slate-800" : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="px-5 py-2 rounded-lg text-sm font-semibold bg-amber-400 text-slate-900 hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-lg shadow-amber-400/20"
          >
            {isEdit ? "Save Changes" : "Add Task"}
          </button>
        </div>
      </div>
    </div>
  );
}
