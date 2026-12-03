import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import {
  getDatasetChart,
} from "../../services/api";

import type {
  DatasetChart as DatasetChartData,
} from "../../types/dataset";

interface Props {
  datasetId: string;
  columns: string[];
}

export default function DatasetChart({
  datasetId,
  columns,
}: Props) {
  const [xColumn, setXColumn] = useState(
    columns[0] ?? ""
  );

  const [yColumn, setYColumn] = useState(
    columns[1] ?? columns[0] ?? ""
  );

  const [chartType, setChartType] =
    useState<"line" | "bar">("line");

  const [chartData, setChartData] =
    useState<DatasetChartData | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (columns.length > 0) {
      setXColumn(columns[0]);
      setYColumn(columns[1] ?? columns[0]);
    }
  }, [columns]);

  useEffect(() => {
    if (!xColumn || !yColumn) return;

    async function loadChart() {
      try {
        setLoading(true);
        setError("");

        const result = await getDatasetChart(
          datasetId,
          xColumn,
          yColumn
        );

        setChartData(result);
      } catch {
        setError(
          "Unable to generate chart for these columns."
        );
      } finally {
        setLoading(false);
      }
    }

    loadChart();
  }, [datasetId, xColumn, yColumn]);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Dataset Analytics
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Explore relationships between columns
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div>
            <label className="mb-1 block text-xs text-slate-500">
              X-axis
            </label>

            <select
              value={xColumn}
              onChange={(event) =>
                setXColumn(event.target.value)
              }
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              {columns.map((column) => (
                <option key={column} value={column}>
                  {column}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-500">
              Y-axis
            </label>

            <select
              value={yColumn}
              onChange={(event) =>
                setYColumn(event.target.value)
              }
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              {columns.map((column) => (
                <option key={column} value={column}>
                  {column}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-500">
              Chart type
            </label>

            <select
              value={chartType}
              onChange={(event) =>
                setChartType(
                  event.target.value as "line" | "bar"
                )
              }
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="line">Line</option>
              <option value="bar">Bar</option>
            </select>
          </div>
        </div>
      </div>

      {loading && (
        <p className="py-10 text-center text-sm text-slate-500">
          Generating chart...
        </p>
      )}

      {error && (
        <p className="py-10 text-center text-sm text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && chartData && (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "line" ? (
              <LineChart data={chartData.data}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                  dataKey={xColumn}
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  tick={{ fontSize: 12 }}
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey={yColumn}
                  stroke="#6366f1"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            ) : (
              <BarChart data={chartData.data}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                  dataKey={xColumn}
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  tick={{ fontSize: 12 }}
                />

                <Tooltip />

                <Bar
                  dataKey={yColumn}
                  fill="#6366f1"
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}