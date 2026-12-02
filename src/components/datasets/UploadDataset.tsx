import { useRef, useState } from "react";
import { FileUp } from "lucide-react";

import { uploadDataset } from "../../services/api";

interface UploadDatasetProps {
  onUploaded: () => void;
}

export default function UploadDataset({
  onUploaded,
}: UploadDatasetProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(file?: File) {
    if (!file) return;

    const extension = file.name
      .split(".")
      .pop()
      ?.toLowerCase();

    if (!["csv", "xlsx", "xls"].includes(extension ?? "")) {
      setError("Please upload a CSV or Excel file.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await uploadDataset(file);

      onUploaded();

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    } catch (err: any) {
      setError(
        err.response?.data?.detail ??
          "Upload failed. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border-2 border-dashed border-primary-200 bg-primary-50 p-8 text-center">

      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white text-primary-600">
        <FileUp size={26} />
      </div>

      <h3 className="text-lg font-semibold">
        Upload your dataset
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        CSV, XLSX or XLS files
      </p>

      <input
        ref={inputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        className="hidden"
        onChange={(event) =>
          handleFile(event.target.files?.[0])
        }
      />

      <button
        disabled={loading}
        onClick={() => inputRef.current?.click()}
        className="mt-5 rounded-lg bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
      >
        {loading ? "Uploading..." : "Choose file"}
      </button>

      {error && (
        <p className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}

    </div>
  );
}