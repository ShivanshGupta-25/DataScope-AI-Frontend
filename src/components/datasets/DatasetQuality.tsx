
import { useCallback, useEffect, useState } from "react";

import {
  getDatasetProfile,
  runDatasetProfile,
} from "../../services/api";

import type {
  ProfileResponse,
} from "../../services/api";

interface Props {
  datasetId: string;
}

export default function DatasetQuality({
  datasetId,
}: Props) {
  const [result, setResult] =
    useState<ProfileResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");

  // Load previously saved profile
  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDatasetProfile(datasetId);

      setResult(data);
    } catch {
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, [datasetId]);

  // Run or refresh profiling
  const runProfile = async () => {
    try {
      setRunning(true);
      setError("");

      const data = await runDatasetProfile(datasetId);

      setResult(data);
    } catch (err: any) {
      setError(
        err?.response?.data?.detail ??
          "Profiling failed. Check the backend."
      );
    } finally {
      setRunning(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  // Loading state
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-sm text-slate-500">
          Loading data quality...
        </p>
      </div>
    );
  }

  // No profile available yet
  if (!result || !result.profile) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-slate-900">
          Data Quality
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          This dataset has not been profiled yet.
        </p>

        {error && (
          <p className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          onClick={runProfile}
          disabled={running}
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {running ? "Profiling..." : "Run Profiling"}
        </button>
      </div>
    );
  }

  const profile = result.profile;

  // Safe numeric formatting
  const formatNumber = (
    value: number | undefined | null
  ): string => {
    return Number(value ?? 0).toLocaleString();
  };

  const healthScore = Math.min(
    100,
    Math.max(0, Number(profile.health_score ?? 0))
  );

  const columns = Array.isArray(profile.columns)
    ? profile.columns
    : [];

  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Data Quality
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Dataset profiling results
          </p>
        </div>

        <button
          onClick={runProfile}
          disabled={running}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
        >
          {running ? "Recalculating..." : "Refresh Profile"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg bg-red-50 p-3">
          <p className="text-sm text-red-600">
            {error}
          </p>
        </div>
      )}

      {/* Summary metrics */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Metric
          label="Rows"
          value={formatNumber(profile.row_count)}
        />

        <Metric
          label="Columns"
          value={formatNumber(profile.column_count)}
        />

        <Metric
          label="Missing Cells"
          value={formatNumber(profile.missing_cells)}
        />

        <Metric
          label="Duplicate Rows"
          value={formatNumber(profile.duplicate_rows)}
        />
      </div>

      {/* Health score */}
      <div>
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-slate-600">
            Data Health Score
          </span>

          <span className="font-semibold text-slate-900">
            {healthScore}/100
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500"
            style={{
              width: `${healthScore}%`,
            }}
          />
        </div>

        <p className="mt-2 text-xs text-slate-500">
          Missing data:{" "}
          {Number(
            profile.missing_percentage ?? 0
          ).toFixed(2)}
          %
        </p>
      </div>

      {/* Column profile table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3">Column</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Missing</th>
              <th className="px-4 py-3">Unique</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {columns.map((column) => (
              <tr key={column.name}>
                <td className="px-4 py-3 font-medium text-slate-900">
                  {column.name}
                </td>

                <td className="px-4 py-3 text-slate-500">
                  {column.dtype}
                </td>

                <td className="px-4 py-3 text-slate-700">
                  {formatNumber(column.missing_count)}
                </td>

                <td className="px-4 py-3 text-slate-700">
                  {formatNumber(column.unique_count)}
                </td>
              </tr>
            ))}

            {columns.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  No column profile information available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-xl font-semibold text-slate-900">
        {value}
      </p>
    </div>
  );
}
