import type { ReactNode } from "react";

interface MetricCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: ReactNode;
}

export default function MetricCard({
  title,
  value,
  description,
  icon,
}: MetricCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {title}
        </p>

        <div className="rounded-lg bg-primary-50 p-2 text-primary-600">
          {icon}
        </div>
      </div>

      <h2 className="mt-4 text-3xl font-bold text-slate-800">
        {value}
      </h2>

      <p className="mt-2 text-xs text-slate-400">
        {description}
      </p>

    </div>
  );
}