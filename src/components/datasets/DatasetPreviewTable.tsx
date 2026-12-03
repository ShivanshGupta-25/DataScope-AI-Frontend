import { useEffect, useState } from "react";
import {
  getDatasetPreview,
} from "../../services/api";
import type {
  DatasetPreview,
  PreviewRow,
} from "../../types/dataset";

interface Props {
  datasetId: string;
}

export default function DatasetPreviewTable({
  datasetId,
}: Props) {
  const [preview, setPreview] =
    useState<DatasetPreview | null>(null);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const pageSize = 10;

  useEffect(() => {
    async function loadPreview() {
      try {
        setLoading(true);
        setError("");

        const result = await getDatasetPreview(
          datasetId,
          page,
          pageSize
        );

        setPreview(result);
      } catch {
        setError(
          "Unable to load dataset preview. Check the backend API."
        );
      } finally {
        setLoading(false);
      }
    }

    loadPreview();
  }, [datasetId, page]);

  const filteredRows: PreviewRow[] =
    preview?.rows.filter((row) => {
      const searchText = search.toLowerCase();

      return Object.values(row).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(searchText)
      );
    }) ?? [];

  const totalPages = preview
    ? Math.max(
        1,
        Math.ceil(preview.total_rows / pageSize)
      )
    : 1;

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-500">
          Loading dataset preview...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="text-sm text-red-600">{error}</p>
      </div>
    );
  }

  if (!preview || preview.columns.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-500">
          No preview data available.
        </p>
      </div>
    );
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Data Preview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Showing a preview of your uploaded data
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search rows..."
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500 sm:w-64"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              {preview.columns.map((column) => (
                <th
                  key={column.name}
                  className="whitespace-nowrap px-5 py-3 font-medium text-slate-600"
                >
                  <div>{column.name}</div>
                  <div className="mt-1 text-xs font-normal text-slate-400">
                    {column.dtype}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredRows.map((row, index) => (
              <tr
                key={`${page}-${index}`}
                className="hover:bg-slate-50"
              >
                {preview.columns.map((column) => (
                  <td
                    key={column.name}
                    className="whitespace-nowrap px-5 py-3 text-slate-700"
                  >
                    {row[column.name] == null
                      ? "—"
                      : String(row[column.name])}
                  </td>
                ))}
              </tr>
            ))}

            {filteredRows.length === 0 && (
              <tr>
                <td
                  colSpan={preview.columns.length}
                  className="px-5 py-8 text-center text-slate-500"
                >
                  No matching rows found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          Total rows: {preview.total_rows.toLocaleString()}
        </p>

        <div className="flex items-center gap-3">
          <button
            disabled={page <= 1}
            onClick={() =>
              setPage((current) => current - 1)
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm text-slate-600">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page >= totalPages}
            onClick={() =>
              setPage((current) => current + 1)
            }
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}