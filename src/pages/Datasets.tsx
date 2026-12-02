import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Database, Search } from "lucide-react";

import { fetchDatasets } from "../services/api";
import type { Dataset } from "../types/dataset";

export default function Datasets() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDatasets()
      .then(setDatasets)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredDatasets = datasets.filter((dataset) =>
    dataset.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Datasets
        </h1>

        <p className="mt-2 text-slate-500">
          Manage and explore your uploaded data.
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">

        <Search size={18} className="text-slate-400" />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search datasets..."
          className="w-full outline-none text-sm"
        />

      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <table className="w-full text-left">

          <thead className="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="p-4">Dataset</th>
              <th className="p-4">Rows</th>
              <th className="p-4">Columns</th>
              <th className="p-4">Health</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredDatasets.map((dataset) => (
              <tr
                key={dataset.id}
                className="border-t border-slate-100"
              >

                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <Database
                      size={18}
                      className="text-primary-600"
                    />

                    <div>
                      <p className="font-medium text-sm">
                        {dataset.name}
                      </p>

                      <p className="text-xs text-slate-400">
                        {dataset.original_filename}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="p-4 text-sm">
                  {dataset.row_count.toLocaleString()}
                </td>

                <td className="p-4 text-sm">
                  {dataset.column_count}
                </td>

                <td className="p-4">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
                    {dataset.health_score}/100
                  </span>
                </td>

                <td className="p-4">
                  <Link
                    to={`/datasets/${dataset.id}`}
                    className="text-sm font-medium text-primary-600 hover:underline"
                  >
                    Analyze
                  </Link>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

        {loading && (
          <p className="p-6 text-sm text-slate-400">
            Loading datasets...
          </p>
        )}

        {!loading && filteredDatasets.length === 0 && (
          <p className="p-6 text-sm text-slate-400">
            No datasets found.
          </p>
        )}

      </div>

    </div>
  );
}