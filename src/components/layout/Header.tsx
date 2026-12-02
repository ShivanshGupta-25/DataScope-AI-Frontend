import {
  Bell,
  Search,
} from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">

      <div>
        <p className="text-sm text-slate-400">
          Workspace
        </p>
      </div>

      <div className="flex items-center gap-5">

        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2">
          <Search size={16} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm w-36"
          />
        </div>

        <button
          className="text-slate-500 hover:text-primary-600"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold">
            G
          </div>

          <div>
            <p className="text-sm font-medium">
              Guest
            </p>

            <p className="text-xs text-slate-400">
              Workspace
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}