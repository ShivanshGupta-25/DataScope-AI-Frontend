import { useEffect, useState } from "react";

import {
  getDatasetPreview,
} from "../../services/api";

import type {
  DatasetPreview,
} from "../../types/dataset";

import DatasetChart from "./DatasetChart";
import DatasetPreviewTable from "./DatasetPreviewTable";

interface Props {
  datasetId: string;
}

export default function DatasetExplorer({
  datasetId,
}: Props) {
  const [preview, setPreview] =
    useState<DatasetPreview | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadColumns() {
      try {
        const result = await getDatasetPreview(
          datasetId,
          1,
          10
        );

        setPreview(result);
      } catch {
        setPreview(null);
      } finally {
        setLoading(false);
      }
    }

    loadColumns();
  }, [datasetId]);

  const columns =
    preview?.columns.map((column) => column.name) ?? [];

  return (
    <div className="space-y-6">
      {!loading && columns.length > 0 && (
        <DatasetChart
          datasetId={datasetId}
          columns={columns}
        />
      )}

      <DatasetPreviewTable
        datasetId={datasetId}
      />
    </div>
  );
}