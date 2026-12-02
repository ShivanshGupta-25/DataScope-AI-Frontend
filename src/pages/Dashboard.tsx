import { useEffect, useState } from "react";

import {
  Database,
  Layers,
  Activity,
  CheckCircle,
} from "lucide-react";

import MetricCard from "../components/dashboard/MetricCard";
import RevenueChart from "../components/dashboard/RevenueChart";
import UploadDataset from "../components/datasets/UploadDataset";

import { fetchDatasets } from "../services/api";

import type { Dataset } from "../types/dataset";

export default function Dashboard() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadDatasets() {
    try {
      const data = await fetchDatasets();

      setDatasets(data);
    } catch (error) {
      console.error("Failed to load datasets", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDatasets();
  }, []);

  const totalRows = datasets.reduce(
    (total, dataset) => total + dataset.row_count,
    0
  );

  const averageHealth = datasets.length
    ? Math.round(
        datasets.reduce(
          (total, dataset) => total + dataset.health_score,
          0
        ) / datasets.length
      )
    : 0;

  return (
    <div className="space-y-8">

      {/* Page heading */}

      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Your data intelligence workspace
        </p>
      </div>

      {/* Upload section */}

      <UploadDataset onUploaded={loadDatasets} />

      {/* Metrics */}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

        <MetricCard
          title="Datasets"
          value={loading ? "..." : datasets.length}
          description="Saved datasets"
          icon={<Database size={20} />}
        />

        <MetricCard
          title="Total Rows"
          value={loading ? "..." : totalRows.toLocaleString()}
          description="Across your datasets"
          icon={<Layers size={20} />}
        />

        <MetricCard
          title="Average Health"
          value={loading ? "..." : `${averageHealth}%`}
          description="Dataset quality score"
          icon={<CheckCircle size={20} />}
        />

        <MetricCard
          title="Analysis Runs"
          value={loading ? "..." : datasets.length}
          description="Completed uploads"
          icon={<Activity size={20} />}
        />

      </div>

      {/* Charts */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        <RevenueChart />

        <div className="rounded-xl border border-slate-200 bg-white p-6">

          <h2 className="text-lg font-semibold">
            Recent datasets
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Your latest uploaded files
          </p>

          <div className="mt-6 space-y-4">

            {datasets.slice(0, 5).map((dataset) => (
              <div
                key={dataset.id}
                className="flex items-center justify-between border-b border-slate-100 pb-3"
              >
                <div>
                  <p className="text-sm font-medium">
                    {dataset.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {dataset.row_count.toLocaleString()} rows
                  </p>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
                  {dataset.health_score}/100
                </span>
              </div>
            ))}

            {!loading && datasets.length === 0 && (
              <p className="text-sm text-slate-400">
                Upload your first dataset to get started.
              </p>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}