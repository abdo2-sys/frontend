import { useState } from "react";
import CatalogList     from "../components/CatalogList";
import EditCatalogPage from "./EditCatalogPage";

export default function CatalogPage() {
  const [editing, setEditing] = useState(null);

  if (editing) {
    return (
      <EditCatalogPage
        catalog={editing}
        onBack={() => setEditing(null)}
        onSaved={() => setEditing(null)}
      />
    );
  }

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <CatalogList onEdit={(catalog) => setEditing(catalog)} showAdminActions />
    </div>
  );
}
