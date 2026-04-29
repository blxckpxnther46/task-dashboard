import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../App";

export default function Navbar() {
  const location = useLocation();
  const { dark, setDark } = useTheme();

  const isActive = (path) => location.pathname === path ||
    (path === "/tasks" && location.pathname.startsWith("/tasks"));

  return (
    <nav className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
      dark
        ? "bg-slate-950/90 border-slate-800"
        : "bg-white/90 border-slate-200"
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center shadow-lg shadow-amber-400/30">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8.5L6 12.5L14 4" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className={`text-lg font-bold tracking-tight transition-colors ${dark ? "text-white" : "text-slate-900"}`}>
              Task<span className="text-amber-400">Dash</span>
            </span>
          </Link>

          {/* Nav + Toggle */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              {[{ to: "/", label: "Home" }, { to: "/tasks", label: "Tasks" }].map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(to)
                      ? "bg-amber-400 text-slate-900"
                      : dark
                        ? "text-slate-400 hover:text-white hover:bg-slate-800"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={() => setDark(d => !d)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                dark ? "bg-amber-400" : "bg-slate-300"
              }`}
              aria-label="Toggle dark mode"
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full shadow-md transition-transform duration-300 flex items-center justify-center text-xs ${
                dark ? "translate-x-6 bg-slate-900" : "translate-x-0 bg-white"
              }`}>
                {dark ? "🌙" : "☀️"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
