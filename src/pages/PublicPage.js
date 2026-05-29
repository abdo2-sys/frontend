import { useEffect, useState } from "react";
import { getCatalogs, downloadCatalog } from "../server/importApi";

const STATUS_COLORS = {
  COMPLETED: { bg: "#dcfce7", text: "#166534" },
  FAILED:    { bg: "#fee2e2", text: "#991b1b" },
  RUNNING:   { bg: "#fef9c3", text: "#854d0e" },
  PENDING:   { bg: "#e0f2fe", text: "#075985" },
  PARTIAL:   { bg: "#fde8d8", text: "#9a3412" },
};

export default function PublicPage() {
  const [catalogs, setCatalogs] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    getCatalogs().then(setCatalogs).finally(() => setLoading(false));
  }, []);

  const handleDownload = async (jobId, fileName) => {
    try { await downloadCatalog(jobId, fileName); }
    catch { alert("Fichier indisponible."); }
  };

  return (
    <div style={{ padding: 32, maxWidth: 860, margin: "0 auto" }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6, color: "#111827" }}>
          Catalogues disponibles
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14 }}>
          Consultez et téléchargez les catalogues publiés.
        </p>
      </div>

      {loading ? (
        <p style={{ color: "#9ca3af" }}>Chargement…</p>
      ) : catalogs.length === 0 ? (
        <p style={{ color: "#9ca3af" }}>Aucun catalogue disponible.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {catalogs.map((c) => {
            const s = STATUS_COLORS[c.status] ?? { bg: "#f3f4f6", text: "#374151" };
            return (
              <div key={c.jobId} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                background: "#fff", border: "1px solid #e5e7eb",
                borderRadius: 10, padding: "14px 20px",
              }}>
                <div>
                  <p style={{ fontWeight: 500, marginBottom: 4, fontSize: 15 }}>
                    {c.fileName || "Sans nom"}
                  </p>
                  <p style={{ fontSize: 12, color: "#9ca3af", margin: 0 }}>
                    {new Date(c.createdAt).toLocaleDateString("fr-FR", {
                      day: "2-digit", month: "long", year: "numeric"
                    })}
                    {c.submittedBy && ` · par ${c.submittedBy}`}
                    {c.totalRows && ` · ${c.totalRows} lignes`}
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{
                    fontSize: 12, fontWeight: 600, padding: "3px 12px",
                    borderRadius: 9999, background: s.bg, color: s.text,
                  }}>
                    {c.status}
                  </span>
                  {c.status === "COMPLETED" && (
                    <button
                      onClick={() => handleDownload(c.jobId, c.fileName)}
                      style={{
                        display: "flex", alignItems: "center", gap: 6,
                        padding: "7px 16px", borderRadius: 8,
                        border: "1px solid #d1d5db", background: "#fff",
                        cursor: "pointer", fontSize: 13, color: "#374151",
                      }}
                    >
                      ⬇️ Télécharger
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
