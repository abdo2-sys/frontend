import { useEffect, useState } from "react";
import { getCatalogs, downloadCatalog, deleteJob } from "../server/importApi";

const STATUS_COLORS = {
  COMPLETED: { bg: "#dcfce7", text: "#166534" },
  FAILED:    { bg: "#fee2e2", text: "#991b1b" },
  RUNNING:   { bg: "#fef9c3", text: "#854d0e" },
  PENDING:   { bg: "#e0f2fe", text: "#075985" },
  PARTIAL:   { bg: "#fde8d8", text: "#9a3412" },
};

export default function CatalogList({ onEdit, showAdminActions = false }) {
  const [catalogs, setCatalogs] = useState([]);
  const [loading,  setLoading]  = useState(true);

  const load = async () => {
    setLoading(true);
    try { setCatalogs(await getCatalogs()); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (jobId) => {
    if (!window.confirm("Supprimer ce catalogue ?")) return;
    await deleteJob(jobId);
    setCatalogs((prev) => prev.filter((c) => c.jobId !== jobId));
  };

  const handleDownload = async (jobId, fileName) => {
    try { await downloadCatalog(jobId, fileName); }
    catch { alert("Fichier indisponible."); }
  };

  if (loading) return <p style={{ color: "#9ca3af", padding: 20 }}>Chargement…</p>;

  return (
    <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, alignItems: "center" }}>
        <h2 style={{ fontSize: 17, fontWeight: 600, margin: 0 }}>📦 Catalogues</h2>
        <button onClick={load} style={refreshBtn}>🔄 Actualiser</button>
      </div>

      {catalogs.length === 0 ? (
        <p style={{ color: "#9ca3af" }}>Aucun catalogue.</p>
      ) : (
        catalogs.map((c) => {
          const s = STATUS_COLORS[c.status] ?? { bg: "#f3f4f6", text: "#374151" };
          return (
            <div key={c.jobId} style={rowStyle}>
              <div>
                <p style={{ fontWeight: 500, marginBottom: 2, fontSize: 14 }}>
                  {c.fileName || "Sans nom"}
                </p>
                <code style={{ fontSize: 11, color: "#9ca3af" }}>{c.jobId}</code>
                {c.progress && (
                  <span style={{ marginLeft: 8, fontSize: 12, color: "#6b7280" }}>
                    {c.progress}
                  </span>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 12, fontWeight: 600, padding: "2px 10px",
                  borderRadius: 9999, background: s.bg, color: s.text }}>
                  {c.status}
                </span>

                <button onClick={() => handleDownload(c.jobId, c.fileName)}
                  title="Télécharger" style={iconBtn("#e5e7eb")}>⬇️</button>

                {showAdminActions && (
                  <>
                    <button onClick={() => onEdit(c)} title="Modifier" style={iconBtn("#e5e7eb")}>✏️</button>
                    <button onClick={() => handleDelete(c.jobId)} title="Supprimer" style={iconBtn("#fecaca")}>🗑️</button>
                  </>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

const rowStyle = {
  display: "flex", alignItems: "center", justifyContent: "space-between",
  padding: "12px 0", borderBottom: "1px solid #f3f4f6",
};
const iconBtn = (border) => ({
  border: `1px solid ${border}`, borderRadius: 8,
  width: 32, height: 32, cursor: "pointer", background: "none", fontSize: 16,
});
const refreshBtn = {
  fontSize: 13, cursor: "pointer", border: "1px solid #e5e7eb",
  borderRadius: 7, padding: "5px 12px", background: "none",
};
