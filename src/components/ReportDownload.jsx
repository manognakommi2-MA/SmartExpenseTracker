import { useState } from "react";
import { exportReport } from "../utils/export.js";

export default function ReportDownload({ transactions }) {
const [format, setFormat] = useState("pdf");
const [message, setMessage] = useState("");
const [isExporting, setIsExporting] = useState(false);

async function handleDownload() {
if (!Array.isArray(transactions) || transactions.length === 0) {
setMessage("No transactions available. Add transactions before downloading a report.");
return;
}


setIsExporting(true);
setMessage("");

try {
  const result = await exportReport(transactions, format);

  setMessage(result.message);
} catch (error) {
  console.error("Download failed:", error);

  setMessage("Something went wrong while creating your report.");
} finally {
  setIsExporting(false);
}


}

return ( <section className="card custom-card report-download-card mb-4"> <div className="card-body p-4"> <div className="report-heading"> <div> <span className="report-eyebrow">YOUR FINANCIAL DATA</span>


        <h2 className="section-title mt-2">
          Download Your Report
        </h2>

        <p className="text-muted mb-0">
          Choose a format and download your transaction report.
        </p>
      </div>

      <div className="report-icon" aria-hidden="true">
        
      </div>
    </div>

    <div className="row g-3 align-items-end mt-2">
      <div className="col-12 col-md-7">
        <label htmlFor="reportFormat" className="form-label fw-semibold">
          Select Report Format
        </label>

        <select
          id="reportFormat"
          className="form-select report-format-select"
          value={format}
          onChange={(event) => {
            setFormat(event.target.value);
            setMessage("");
          }}
        >
          <option value="pdf">PDF Document (.pdf)</option>
          <option value="docx">Microsoft Word (.docx)</option>
          <option value="xlsx">Excel Spreadsheet (.xlsx)</option>
          <option value="csv">CSV File (.csv)</option>
          <option value="json">JSON Data (.json)</option>
          <option value="txt">Text Document (.txt)</option>
        </select>
      </div>

      <div className="col-12 col-md-5">
        <button
          type="button"
          className="btn btn-primary report-download-button w-100"
          onClick={handleDownload}
          disabled={isExporting}
        >
          {isExporting ? "Preparing Report..." : "↓ Download Report"}
        </button>
      </div>
    </div>

    <p
      className="report-message mt-3 mb-0"
      role="status"
      aria-live="polite"
    >
      {message}
    </p>
  </div>
</section>


);
}
