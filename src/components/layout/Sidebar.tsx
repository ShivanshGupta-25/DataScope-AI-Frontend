import {
  LayoutDashboard,
  Database,
  ChartColumn,
  Sparkles,
  Workflow,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Datasets",
    path: "/datasets",
    icon: Database,
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: ChartColumn,
  },
  {
    name: "AI Insights",
    path: "/insights",
    icon: Sparkles,
  },
  {
    name: "Automations",
    path: "/automations",
    icon: Workflow,
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 p-5">

      <div className="mb-10">
        <h1 className="text-2xl font-bold text-primary-600">
          DataScope AI
        </h1>

        <p className="text-xs text-slate-400 mt-1">
          Data Intelligence Platform
        </p>
      </div>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition
                ${
                  isActive
                    ? "bg-primary-50 text-primary-700 font-semibold"
                    : "text-slate-500 hover:bg-slate-50"
                }`
              }
            >
              <Icon size={18} />

              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="absolute bottom-5 left-5 right-5">
        <div className="rounded-xl bg-primary-50 p-4">
          <p className="text-sm font-semibold text-primary-700">
            DataScope AI
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Analyze. Predict. Automate.
          </p>
        </div>
      </div>
    </aside>
  );
}