import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  fetchDatasetById,
} from "../services/api";

import type {
  DatasetDetails,
} from "../types/dataset";

import MetricCard from "../components/dashboard/MetricCard";
import DatasetExplorer from
  "../components/datasets/DatasetExplorer";

import DatasetQuality from "../components/datasets/DatasetQuality"

import {
  Activity,
  AlertTriangle,
  Layers,
} from "lucide-react";

export default function DatasetDetails() {
  const { id } = useParams();

  const [dataset, setDataset] =
    useState<DatasetDetails | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    fetchDatasetById(id)
      .then(setDataset)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="text-slate-500">
        Loading dataset analysis...
      </div>
    );
  }

  if (!dataset) {
    return (
      <div className="rounded-xl bg-white p-8">
        <h2 className="text-xl font-semibold">
          Dataset not found
        </h2>

        <p className="mt-2 text-slate-500">
          Check the dataset ID or return to the dataset list.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold">
          {dataset.name}
        </h1>

        <p className="mt-2 text-slate-500">
          Dataset analytics and quality profile
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        <MetricCard
          title="Missing Cells"
          value={dataset.profile.missing_cells}
          description={`${dataset.profile.missing_percentage}% missing`}
          icon={<AlertTriangle size={20} />}
        />

        <MetricCard
          title="Duplicate Rows"
          value={dataset.profile.duplicate_rows}
          description="Exact duplicate records"
          icon={<Layers size={20} />}
        />

        <MetricCard
          title="Health Score"
          value={`${dataset.profile.health_score}/100`}
          description="Data quality score"
          icon={<Activity size={20} />}
        />

      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">

        <h2 className="text-lg font-semibold">
          Numeric Summary
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Statistics for numeric columns
        </p>

        <div className="mt-6 overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="p-3">Column</th>
                <th className="p-3">Mean</th>
                <th className="p-3">Median</th>
                <th className="p-3">Min</th>
                <th className="p-3">Max</th>
              </tr>
            </thead>

            <tbody>

              {Object.entries(
                dataset.analytics.numeric_summary
              ).map(([column, stats]) => (
                <tr
                  key={column}
                  className="border-t border-slate-100 text-sm"
                >
                  <td className="p-3 font-medium">
                    {column}
                  </td>

                  <td className="p-3">
                    {stats.mean?.toFixed(2) ?? "—"}
                  </td>

                  <td className="p-3">
                    {stats.median?.toFixed(2) ?? "—"}
                  </td>

                  <td className="p-3">
                    {stats.min ?? "—"}
                  </td>

                  <td className="p-3">
                    {stats.max ?? "—"}
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">

        <h2 className="text-lg font-semibold">
          Column Data Types
        </h2>

        <div className="mt-5 space-y-3">

          {Object.entries(
            dataset.profile.data_types
          ).map(([column, type]) => (
            <div
              key={column}
              className="flex items-center justify-between border-b border-slate-100 pb-3"
            >
              <span className="text-sm font-medium">
                {column}
              </span>

              <span className="rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-600">
                {type}
              </span>
            </div>
          ))}

        </div>

      </div>

      {dataset && (
        <DatasetQuality
          datasetId={dataset.id}
        />
      )}
      {dataset && (
         <div className="mt-6">
          <DatasetExplorer
            datasetId={dataset.id}
          />
        </div>
      )}

    </div>
  );
}