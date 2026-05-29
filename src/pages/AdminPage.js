import { useState } from "react";
import FileUpload      from "../components/FileUpload";
import JobStatus       from "../components/JobStatus";
import CatalogList     from "../components/CatalogList";
import EditCatalogPage from "./EditCatalogPage";

export default function AdminPage() {
  const [tab,     setTab]     = useState("catalogs");
  const [editing, setEditing] = useState(null);
  const [jobId,   setJobId]   = useState(null);
  const [refresh, setRefresh] = useState(0);

  if (editing) {
    return (
      <EditCatalogPage
        catalog={editing}
        onBack={() => setEditing(null)}
        onSaved={() => { setEditing(null); setRefresh((r) => r + 1); }}
      />
    );
  }

  return (
    <div style={{ padding: 32, maxWidth: 900, margin: "0 auto" }}>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {[
          { id: "catalogs", label: "📦 Gérer les catalogues" },
          { id: "import",   label: "⬆️ Importer un fichier" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: "8px 20px", borderRadius: 8, border: "none",
              cursor: "pointer", fontSize: 14,
              background: tab === t.id ? "#3b82f6" : "#f3f4f6",
              color:      tab === t.id ? "#fff"    : "#374151",
              fontWeight: tab === t.id ? 600       : 400,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "import" && (
        <>
          <FileUpload onJobCreated={(data) => {
            setJobId(data.jobId);
            setTab("catalogs");
            setRefresh((r) => r + 1);
          }} />
          <JobStatus jobId={jobId} />
        </>
      )}

      {tab === "catalogs" && (
        <CatalogList
          key={refresh}
          onEdit={(catalog) => setEditing(catalog)}
          showAdminActions
        />
      )}
    </div>
  );
}
