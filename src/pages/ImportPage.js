import { useState } from "react";
import FileUpload from "../components/FileUpload";
import JobStatus  from "../components/JobStatus";

export default function ImportPage() {
  const [jobId, setJobId] = useState(null);

  return (
    <div style={{ padding: 24, maxWidth: 720, margin: "0 auto" }}>
      <FileUpload onJobCreated={(data) => setJobId(data.jobId)} />
      <JobStatus jobId={jobId} />
    </div>
  );
}
