import { Link } from "react-router-dom";
import { useTheme, useTaskContext } from "../App";

function Home() {
  const { dark } = useTheme();
  const { tasks } = useTaskContext();
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.filter(t => !t.completed).length;
  const progress = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl">

        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 bg-amber-400/10 text-amber-400 border border-amber-400/20">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Dashboard Active
          </div>
          <h1 className={`text-5xl md:text-6xl font-bold tracking-tight mb-4 ${dark ? "text-white" : "text-slate-900"}`}>
            Welcome back
          </h1>
          <p className={`text-lg ${dark ? "text-slate-400" : "text-slate-500"}`}>
            Stay organized, ship things done.
          </p>
        </div>

        {/* Progress Card */}
        <div className={`rounded-2xl border p-8 mb-6 ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className={`font-semibold ${dark ? "text-white" : "text-slate-900"}`}>Task Progress</h2>
            <span className="text-2xl font-bold text-amber-400">{progress}%</span>
          </div>

          <div className={`h-3 rounded-full overflow-hidden mb-6 ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Total", value: tasks.length, color: dark ? "text-slate-100" : "text-slate-800" },
              { label: "Done", value: completed, color: "text-emerald-500" },
              { label: "Pending", value: pending, color: "text-amber-400" },
            ].map(({ label, value, color }) => (
              <div key={label} className="text-center">
                <p className={`text-2xl font-bold ${color}`}>{value}</p>
                <p className={`text-xs font-medium mt-0.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Link
          to="/tasks"
          className="flex items-center justify-between w-full px-6 py-4 rounded-2xl bg-amber-400 text-slate-900 font-semibold hover:bg-amber-300 transition-colors shadow-xl shadow-amber-400/20 group"
        >
          <span>Go to Tasks</span>
          <svg className="group-hover:translate-x-1 transition-transform" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9h12M10 4l5 5-5 5"/>
          </svg>
        </Link>
      </div>
    </div>
  );
}

export default Home;
