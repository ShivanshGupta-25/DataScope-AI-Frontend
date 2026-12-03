import axios from "axios";
import type {
  DatasetPreview,
  DatasetChart,
} from "../types/dataset";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  "http://localhost:8000/api/v1";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

import type {
  Dataset,
  DatasetDetails,
} from "../types/dataset";

export async function fetchDatasets(): Promise<Dataset[]> {
  const response = await api.get("/datasets");

  return response.data;
}

export async function fetchDatasetById(
  id: string
): Promise<DatasetDetails> {
  const response = await api.get(`/datasets/${id}`);

  return response.data;
}

export async function uploadDataset(
  file: File
): Promise<DatasetDetails> {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post(
    "/datasets",
    formData
  );

  return response.data;
}

export async function getDatasetPreview(
  datasetId: string,
  page: number = 1,
  pageSize: number = 10
): Promise<DatasetPreview> {
  const response = await api.get(
    `/datasets/${datasetId}/preview`,
    {
      params: {
        page,
        page_size: pageSize,
      },
    }
  );

  return response.data;
}

export async function getDatasetChart(
  datasetId: string,
  xColumn: string,
  yColumn: string
): Promise<DatasetChart> {
  const response = await api.get(
    `/datasets/${datasetId}/chart`,
    {
      params: {
        x_column: xColumn,
        y_column: yColumn,
      },
    }
  );

  return response.data;
}