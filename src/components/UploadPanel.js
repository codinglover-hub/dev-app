import React, { useState } from "react";
import axios from "axios";

export default function UploadPanel() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("repo_zip", file);
    setStatus("Uploading...");

    try {
      const res = await axios.post("http://localhost:8000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatus(res.data.message || "Upload successful!");
    } catch (error) {
      setStatus("❌ Upload failed.");
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-md shadow-xl p-6 rounded-2xl border border-gray-300 flex flex-col h-[600px]">
      <h2 className="text-2xl font-bold mb-4 text-purple-700">📁 Upload Your Code</h2>

      <div className="flex-1 flex flex-col justify-center items-center text-center text-gray-600">
        <p className="mb-4">
          Upload your zipped GitHub repo or exported project folder.  
          Supported: `.zip`, `.tar.gz`
        </p>

        <input
          type="file"
          accept=".zip,.tar.gz"
          onChange={(e) => setFile(e.target.files[0])}
          className="text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200"
        />

        <button
          onClick={handleUpload}
          disabled={!file}
          className={`mt-6 px-6 py-2 text-white rounded-xl font-medium ${
            file
              ? "bg-purple-600 hover:bg-purple-700"
              : "bg-gray-400 cursor-not-allowed"
          } transition-all`}
        >
          {file ? "Upload & Parse" : "Select a File First"}
        </button>

        {status && (
          <p className="mt-4 text-sm text-gray-800 font-medium">{status}</p>
        )}
      </div>
    </div>
  );
}
