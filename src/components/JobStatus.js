import { useEffect, useState } from "react";
import { getJobStatus } from "../server/importApi";

export default function JobStatus({ jobId }) {
  const [job, setJob] = useState(null);

  useEffect(() => {
    if (!jobId) return;
    const interval = setInterval(async () => {
      const data = await getJobStatus(jobId);
      setJob(data);
      if (data.status === "COMPLETED" || data.status === "FAILED" || data.status === "PARTIAL") {
        clearInterval(interval);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [jobId]);

  if (!jobId) return null;

  const color = job?.status === "COMPLETED" ? "#166534"
              : job?.status === "FAILED"    ? "#991b1b"
              : job?.status === "PARTIAL"   ? "#9a3412"
              : "#854d0e";

  return (
    <div style={{
      padding: 20, border: "1px solid #e5e7eb", borderRadius: 12,
      marginTop: 16, background: "#fff",
    }}>
      <h2 style={{ marginBottom: 12, fontSize: 16, fontWeight: 600 }}>🔄 Suivi du job</h2>
      <p style={{ fontSize: 13, marginBottom: 6 }}>
        <strong>ID :</strong> <code style={{ fontSize: 12 }}>{jobId}</code>
      </p>
      <p style={{ fontSize: 13, marginBottom: 6 }}>
        <strong>Statut :</strong>{" "}
        <span style={{ color, fontWeight: 600 }}>{job?.status ?? "Chargement…"}</span>
      </p>
      <p style={{ fontSize: 13, marginBottom: 6 }}>
        <strong>Progression :</strong> {job?.progress ?? "—"}
      </p>
      {job?.processedRows != null && (
        <p style={{ fontSize: 13, marginBottom: 6 }}>
          <strong>Lignes OK :</strong> {job.processedRows} &nbsp;|&nbsp;
          <strong>Erreurs :</strong> {job.failedRows}
        </p>
      )}
      {job?.status === "FAILED" && job?.errorMessage && (
        <p style={{ marginTop: 8, color: "red", fontSize: 13 }}>⚠️ {job.errorMessage}</p>
      )}
      {job?.errorDetails?.length > 0 && (
        <details style={{ marginTop: 8 }}>
          <summary style={{ fontSize: 13, cursor: "pointer", color: "#9a3412" }}>
            Détails des erreurs ({job.errorDetails.length})
          </summary>
          <ul style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>
            {job.errorDetails.slice(0, 10).map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </details>
      )}
    </div>
  );
}
