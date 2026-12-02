import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const sampleData = [
  { month: "Jan", revenue: 18000 },
  { month: "Feb", revenue: 22000 },
  { month: "Mar", revenue: 19500 },
  { month: "Apr", revenue: 26000 },
  { month: "May", revenue: 31000 },
  { month: "Jun", revenue: 35000 },
];

export default function RevenueChart() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">

      <div className="mb-6">
        <h2 className="text-lg font-semibold">
          Revenue Trend
        </h2>

        <p className="text-sm text-slate-400">
          Monthly revenue overview
        </p>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={sampleData}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={false}
            />

          </LineChart>

        </ResponsiveContainer>
      </div>

      <p className="mt-3 text-xs text-amber-600">
        Sample visualization — replace with dataset-derived revenue.
      </p>

    </div>
  );
}