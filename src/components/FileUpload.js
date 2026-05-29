import { useState } from "react";
import { uploadFile } from "../server/importApi";

export default function FileUpload({ onJobCreated }) {
  const [file,    setFile]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const data = await uploadFile(file);
      onJobCreated(data);
      setFile(null);
    } catch {
      setError("Erreur lors de l'upload. Vérifiez que le fichier est un .xlsx valide.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, border: "1px solid #e5e7eb", borderRadius: 12, background: "#fff" }}>
      <h2 style={{ marginBottom: 16, fontSize: 16, fontWeight: 600 }}>📤 Importer un fichier Excel</h2>

      <div style={{
        border: "2px dashed #d1d5db", borderRadius: 8,
        padding: 24, textAlign: "center", marginBottom: 16, background: "#f9fafb",
      }}>
        <input type="file" accept=".xlsx" onChange={(e) => setFile(e.target.files[0])} />
        {file && (
          <p style={{ marginTop: 8, fontSize: 13, color: "#6b7280" }}>
            Fichier sélectionné : <strong>{file.name}</strong>
          </p>
        )}
      </div>

      {error && <p style={{ color: "red", marginBottom: 8, fontSize: 13 }}>{error}</p>}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        style={{
          padding: "9px 20px", borderRadius: 8, border: "none",
          background: file && !loading ? "#3b82f6" : "#d1d5db",
          color: "#fff", cursor: file && !loading ? "pointer" : "not-allowed",
          fontSize: 14, fontWeight: 500,
        }}
      >
        {loading ? "Upload en cours…" : "Lancer l'import"}
      </button>
    </div>
  );
}
