import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  CheckCircle,
  XCircle,
} from "lucide-react";

import { uploadCSV } from "../api/uploadApi";

function Upload() {
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

  const selectFile = (selectedFile) => {
    setError("");
    setResult(null);
    setProgress(0);

    if (!selectedFile) return;

    // Validate file type
    if (
      !selectedFile.name.toLowerCase().endsWith(".csv") &&
      selectedFile.type !== "text/csv"
    ) {
      setFile(null);
      setError("Please select a valid CSV file.");
      return;
    }

    // Validate empty file
    if (selectedFile.size === 0) {
      setFile(null);
      setError("The selected CSV file is empty.");
      return;
    }

    // Validate file size
    if (selectedFile.size > MAX_FILE_SIZE) {
      setFile(null);
      setError("File size must be less than 10 MB.");
      return;
    }

    setFile(selectedFile);
  };

  const handleFileChange = (event) => {
    selectFile(event.target.files?.[0]);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    const droppedFile = event.dataTransfer.files?.[0];

    selectFile(droppedFile);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    setDragging(true);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV file first.");
      return;
    }

    try {
      setUploading(true);
      setProgress(0);
      setError("");
      setResult(null);

      const data = await uploadCSV(file, (event) => {
        if (event.total) {
          const percent = Math.round(
            (event.loaded * 100) / event.total
          );

          setProgress(percent);
        }
      });

      setProgress(100);
      setResult(data);
    } catch (err) {
      console.error("Upload Error:", err);

      setError(
        err.response?.data?.detail ||
          "CSV upload failed. Please check the file and try again."
      );
    } finally {
      setUploading(false);
    }
  };

  const removeFile = () => {
    if (uploading) return;

    setFile(null);
    setProgress(0);
    setResult(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Upload Sales Data
        </h1>

        <p className="text-gray-500 mt-1">
          Upload a CSV file to add sales data to your business dashboard.
        </p>
      </div>

      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragEnter={handleDragOver}
        onDragLeave={(event) => {
          if (event.currentTarget === event.target) {
            setDragging(false);
          }
        }}
        onDrop={handleDrop}
        className={`bg-white rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-200 ${
          dragging
            ? "border-blue-500 bg-blue-50 scale-[1.01]"
            : "border-gray-300 hover:border-blue-400"
        }`}
      >
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
            <UploadCloud
              className="text-blue-600"
              size={30}
            />
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-800">
          {dragging
            ? "Drop your CSV file here"
            : "Drag & drop your CSV file here"}
        </h2>

        <p className="text-gray-500 mt-2">
          or choose a file from your computer
        </p>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="mt-5 px-6 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Choose CSV File
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,text/csv"
          onChange={handleFileChange}
          className="hidden"
        />

        <p className="text-xs text-gray-400 mt-4">
          CSV only • Maximum 10 MB
        </p>

        <p className="text-xs text-gray-400 mt-1">
          Required columns: product, region, sales_quantity, revenue,
          sales_date
        </p>
      </div>

      {/* Selected File */}
      {file && (
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                <FileText
                  className="text-blue-600"
                  size={22}
                />
              </div>

              <div className="min-w-0">
                <p className="font-medium text-gray-800 truncate">
                  {file.name}
                </p>

                <p className="text-sm text-gray-500">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={removeFile}
              disabled={uploading}
              className="text-sm text-red-500 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            >
              Remove
            </button>
          </div>

          {/* Progress */}
          {uploading && (
            <div className="mt-5">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">
                  Uploading CSV...
                </span>

                <span className="font-medium text-blue-600">
                  {progress}%
                </span>
              </div>

              <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Upload Button */}
          {!uploading && !result && (
            <button
              type="button"
              onClick={handleUpload}
              className="mt-5 w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              Upload CSV
            </button>
          )}
        </div>
      )}

      {/* Success */}
      {result && (
        <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-5 flex items-start gap-3">
          <CheckCircle
            className="text-green-600 shrink-0"
            size={24}
          />

          <div>
            <p className="font-semibold text-green-800">
              Upload successful
            </p>

            <p className="text-sm text-green-700 mt-1">
              {result.records_inserted ?? 0} records inserted successfully.
            </p>

            <button
              type="button"
              onClick={removeFile}
              className="mt-3 text-sm font-medium text-green-700 hover:text-green-900"
            >
              Upload another CSV
            </button>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-5 flex items-start gap-3">
          <XCircle
            className="text-red-600 shrink-0"
            size={24}
          />

          <div>
            <p className="font-semibold text-red-800">
              Upload failed
            </p>

            <p className="text-sm text-red-700 mt-1">
              {error}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Upload;