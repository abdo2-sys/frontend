import { useState } from "react";
import { updateFileName, updateStatus } from "../server/importApi";

const STATUS_OPTIONS = ["PENDING", "RUNNING", "COMPLETED", "FAILED", "PARTIAL"];

const STATUS_COLORS = {
  COMPLETED: { bg: "#dcfce7", text: "#166534" },
  FAILED:    { bg: "#fee2e2", text: "#991b1b" },
  RUNNING:   { bg: "#fef9c3", text: "#854d0e" },
  PENDING:   { bg: "#e0f2fe", text: "#075985" },
  PARTIAL:   { bg: "#fde8d8", text: "#9a3412" },
};

export default function EditCatalogPage({ catalog, onBack, onSaved }) {
  const [fileName,     setFileName]     = useState(catalog.fileName || "");
  const [status,       setStatus]       = useState(catalog.status   || "PENDING");
  const [savingName,   setSavingName]   = useState(false);
  const [savingStatus, setSavingStatus] = useState(false);
  const [msgName,      setMsgName]      = useState(null);
  const [msgStatus,    setMsgStatus]    = useState(null);

  const handleSaveName = async () => {
    if (!fileName.trim()) return;
    setSavingName(true);
    setMsgName(null);
    try {
      await updateFileName(catalog.jobId, fileName.trim());
      setMsgName({ ok: true, text: "✅ Nom mis à jour." });
      onSaved();
    } catch {
      setMsgName({ ok: false, text: "❌ Erreur lors de la mise à jour du nom." });
    } finally {
      setSavingName(false);
    }
  };

  const handleSaveStatus = async () => {
    setSavingStatus(true);
    setMsgStatus(null);
    try {
      await updateStatus(catalog.jobId, status);
      setMsgStatus({ ok: true, text: "✅ Statut mis à jour." });
      onSaved();
    } catch {
      setMsgStatus({ ok: false, text: "❌ Erreur lors de la mise à jour du statut." });
    } finally {
      setSavingStatus(false);
    }
  };

  const s = STATUS_COLORS[status] ?? { bg: "#f3f4f6", text: "#374151" };

  return (
    <div style={{ padding: 24, maxWidth: 560, margin: "0 auto" }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <button onClick={onBack} style={backBtn}>← Retour</button>
        <h1 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>Modifier le catalogue</h1>
      </div>

      {/* Identity card */}
      <div style={cardInfo}>
        <code style={{ fontSize: 12, fontFamily: "monospace", color: "#374151" }}>
          {catalog.jobId}
        </code>
        <span style={{
          marginLeft: 12, fontSize: 11, fontWeight: 600,
          padding: "2px 10px", borderRadius: 9999,
          background: STATUS_COLORS[catalog.status]?.bg ?? "#f3f4f6",
          color:      STATUS_COLORS[catalog.status]?.text ?? "#374151",
        }}>
          {catalog.status}
        </span>
      </div>

      {/* Section nom */}
      <div style={sectionCard}>
        <p style={{ fontWeight: 600, marginBottom: 16, fontSize: 15 }}>📝 Nom du fichier</p>
        <label style={labelStyle}>Nouveau nom</label>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="ex: catalogue_mai_2025.xlsx"
          style={inputStyle}
        />
        {msgName && (
          <p style={{ fontSize: 13, marginTop: 8, color: msgName.ok ? "green" : "red" }}>
            {msgName.text}
          </p>
        )}
        <button
          onClick={handleSaveName}
          disabled={savingName || !fileName.trim()}
          style={{ ...primaryBtn, marginTop: 14,
            background: fileName.trim() && !savingName ? "#3b82f6" : "#d1d5db",
            cursor: fileName.trim() && !savingName ? "pointer" : "not-allowed",
          }}
        >
          {savingName ? "Enregistrement…" : "Enregistrer le nom"}
        </button>
      </div>

      {/* Section statut */}
      <div style={sectionCard}>
        <p style={{ fontWeight: 600, marginBottom: 16, fontSize: 15 }}>🔄 Statut</p>
        <label style={labelStyle}>Sélectionner un statut</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={selectStyle}>
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>

        <div style={{ marginTop: 12, marginBottom: 4 }}>
          <span style={{ fontSize: 12, color: "#6b7280" }}>Aperçu : </span>
          <span style={{
            fontSize: 12, fontWeight: 600, padding: "2px 10px",
            borderRadius: 9999, background: s.bg, color: s.text,
          }}>
            {status}
          </span>
        </div>

        {msgStatus && (
          <p style={{ fontSize: 13, marginTop: 8, color: msgStatus.ok ? "green" : "red" }}>
            {msgStatus.text}
          </p>
        )}
        <button
          onClick={handleSaveStatus}
          disabled={savingStatus}
          style={{ ...primaryBtn, marginTop: 14,
            background: savingStatus ? "#d1d5db" : "#3b82f6",
            cursor: savingStatus ? "not-allowed" : "pointer",
          }}
        >
          {savingStatus ? "Enregistrement…" : "Enregistrer le statut"}
        </button>
      </div>
    </div>
  );
}

const backBtn    = {
  border: "1px solid #e5e7eb", borderRadius: 8, background: "none",
  cursor: "pointer", padding: "6px 14px", fontSize: 14, color: "#374151",
};
const cardInfo   = {
  background: "#f9fafb", borderRadius: 10, padding: "12px 16px",
  marginBottom: 20, fontSize: 13, color: "#6b7280",
};
const sectionCard = {
  background: "#fff", border: "1px solid #e5e7eb",
  borderRadius: 12, padding: 20, marginBottom: 16,
};
const labelStyle  = { fontSize: 13, color: "#374151", marginBottom: 6, display: "block" };
const inputStyle  = {
  width: "100%", padding: "9px 12px", borderRadius: 8,
  border: "1px solid #d1d5db", fontSize: 14, boxSizing: "border-box",
};
const selectStyle = {
  width: "100%", padding: "9px 12px", borderRadius: 8,
  border: "1px solid #d1d5db", fontSize: 14, cursor: "pointer",
};
const primaryBtn  = {
  padding: "9px 20px", borderRadius: 8, border: "none",
  color: "#fff", fontSize: 14, fontWeight: 500,
};
