import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ShieldCheck,
  LayoutDashboard,
  UploadCloud,
  FileSearch,
  BrainCircuit,
  ClipboardCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  ChevronRight,
  Download,
  FileText,
  Building2,
  Landmark,
  Search,
  ArrowUpRight,
  Activity,
  Database,
  LockKeyhole,
} from "lucide-react";
import "./index.css";

const checks = [
  [
    "GST Registration",
    "VERIFIED",
    "GSTIN extracted and matched with bidder record",
    CheckCircle2,
  ],
  ["Udyam / MSME", "VERIFIED", "Valid Udyam evidence detected", CheckCircle2],
  [
    "BIS / IS 2925",
    "VERIFIED",
    "Licence evidence found; standard matches",
    CheckCircle2,
  ],
  ["OEM Authorization", "MISSING", "Mandatory document not present", XCircle],
  [
    "Make in India",
    "VERIFIED",
    "Local content declaration extracted",
    CheckCircle2,
  ],
  ["Turnover", "REVIEW", "Financial evidence requires officer review", Clock],
  ["EPFO / ESIC", "REVIEW", "External verification pending", Clock],
  ["Startup India / NSIC", "REVIEW", "Applicability requires review", Clock],
];
const nav = [
  ["Overview", LayoutDashboard],
  ["Bid Intake", UploadCloud],
  ["Evidence", FileSearch],
  ["AI Review", BrainCircuit],
  ["Audit Trail", ClipboardCheck],
];

function Badge({ s }) {
  return (
    <span
      className={
        "badge " + (s === "VERIFIED" ? "bg" : s === "MISSING" ? "br" : "ba")
      }
    >
      {s}
    </span>
  );
}
function Shell({ page, setPage, children }) {
  return (
    <div className="app">
      <aside className="side">
        <div className="brand">
          <div className="brandmark">
            <ShieldCheck size={21} />
          </div>
          <div>
            <b>PRAMAAN AI</b>
            <small>Procurement Intelligence</small>
          </div>
        </div>
        <div className="section">Workspace</div>
        {nav.map(([n, I]) => (
          <button
            className={"nav " + (page === n ? "active" : "")}
            onClick={() => setPage(n)}
          >
            <I size={17} />
            {n}
          </button>
        ))}
        <div className="section">System</div>
        <button className="nav">
          <Database size={17} />
          Verification Sources
        </button>
        <button className="nav">
          <LockKeyhole size={17} />
          Audit Controls
        </button>
        <div className="sidefoot">
          <span className="dot" />
          Verification engine online
          <br />
          <span style={{ paddingLeft: 13 }}>Offline demo environment</span>
        </div>
      </aside>
      <main className="main">
        <header className="top">
          <div className="crumb">
            PRAMAAN / <b>{page}</b>
          </div>
          <div className="topright">
            <div className="tenderpill">GEM/2026/B/7510507</div>
            <div className="avatar">PO</div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

function Dashboard({ setPage }) {
  return (
    <div className="page">
      <div className="headline">
        <div>
          <div className="eyebrow">Bid evaluation workspace</div>
          <h1>Compliance Overview</h1>
          <div className="sub">
            Industrial Safety Helmet • ABC Safety Pvt. Ltd. • Evaluation ID{" "}
            <span style={{ fontFamily: "monospace" }}>#PRM-7510507</span>
          </div>
        </div>
        <button className="btn primary" onClick={() => setPage("Bid Intake")}>
          <UploadCloud size={15} /> Start verification
        </button>
      </div>
      <div className="grid4">
        {[
          ["Compliance Score", "86 / 100", "blue", "↑ 12% vs previous review"],
          ["Risk Level", "MEDIUM", "amber", "1 critical gap detected"],
          ["Evidence Verified", "5 / 7", "green", "2 items require attention"],
          ["Officer Actions", "2", "red", "OEM + turnover review"],
        ].map((x) => (
          <div className="card metric">
            <div className="metriclabel">{x[0]}</div>
            <div className={"metricvalue " + x[2]}>{x[1]}</div>
            <div className="trend">{x[3]}</div>
          </div>
        ))}
      </div>
      <div className="grid3">
        <div className="card">
          <div className="cardhead">
            <h3>Bidder compliance matrix</h3>
            <span className="muted">8 checks • live result</span>
          </div>
          <div className="checks">
            {checks.map(([n, s, d, I]) => (
              <div className="check">
                <div
                  className={
                    "iconbox " +
                    (s === "VERIFIED" ? "icg" : s === "MISSING" ? "icr" : "ica")
                  }
                >
                  <I size={15} />
                </div>
                <div className="checktext">
                  <b>{n}</b>
                  <p>{d}</p>
                </div>
                <Badge s={s} />
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="cardhead">
            <h3>Assessment</h3>
            <span className="muted">AI decision support</span>
          </div>
          <div className="scorewrap">
            <div className="ring">
              <span>86</span>
            </div>
            <div className="scorecopy">
              <b>Medium risk</b>
              <p>Strong evidence coverage with one mandatory document gap.</p>
              <button className="btn" onClick={() => setPage("AI Review")}>
                View reasoning <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
          <div className="notice" style={{ marginTop: 18, marginBottom: 0 }}>
            <AlertTriangle size={15} /> OEM Authorization is mandatory and
            missing.
          </div>
        </div>
      </div>
      <div className="grid3">
        <div className="card">
          <div className="cardhead">
            <h3>Recent verification activity</h3>
            <span className="muted">Today</span>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Check</th>
                <th>Result</th>
                <th>Evidence</th>
              </tr>
            </thead>
            <tbody>
              {checks.slice(0, 5).map((c) => (
                <tr>
                  <td>{c[0]}</td>
                  <td>
                    <Badge s={c[1]} />
                  </td>
                  <td>{c[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <div className="cardhead">
            <h3>Audit timeline</h3>
          </div>
          <div className="timeline">
            {[
              "Tender parsed",
              "7 bidder files indexed",
              "GST + Udyam verified",
              "BIS evidence matched",
              "OEM gap detected",
            ].map((x, i) => (
              <div className="tl">
                <span className={"tlmark " + (i === 4 ? "warn" : "")} />
                <div>
                  <b>{x}</b>
                  <p>
                    {i === 4
                      ? "Requires officer action"
                      : "Completed automatically"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Intake() {
  return (
    <div className="page">
      <div className="headline">
        <div>
          <div className="eyebrow">Document intake</div>
          <h1>Build a verification case</h1>
          <div className="sub">
            Upload the tender and bidder evidence. PRAMAAN will classify and
            index each document.
          </div>
        </div>
        <button className="btn primary">Run AI verification</button>
      </div>
      <div className="notice">
        <Activity size={15} /> Offline prototype: government portal responses
        are simulated for demonstration. Final decision remains with the
        Procurement Officer.
      </div>
      <div className="card">
        <div className="uploadzone">
          <UploadCloud size={34} color="#4da3ff" style={{ margin: "auto" }} />
          <h3>Drop tender & bidder PDFs here</h3>
          <p>PDF only • Multiple files supported • Max 25 MB each</p>
          <button className="btn" style={{ marginTop: 12 }}>
            Browse files
          </button>
        </div>
        <div className="filegrid">
          {[
            "Tender_Bid_Document.pdf",
            "GST_Certificate.pdf",
            "Udyam_Certificate.pdf",
            "BIS_Licence.pdf",
            "OEM_Authorization.pdf",
            "Balance_Sheet_FY24.pdf",
            "Make_in_India.pdf",
          ].map((f, i) => (
            <div className="filecard">
              <div
                className="iconbox"
                style={{ background: "#132944", color: "#68b7ff" }}
              >
                <FileText size={15} />
              </div>
              <div className="grow">
                <b>{f}</b>
                <p>
                  {i === 4
                    ? "Not uploaded • mandatory"
                    : "Indexed • PDF • 1.2 MB"}
                </p>
              </div>
              {i === 4 ? <Badge s="MISSING" /> : <Badge s="VERIFIED" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Evidence() {
  return (
    <div className="page">
      <div className="headline">
        <div>
          <div className="eyebrow">Explainable verification</div>
          <h1>Evidence Viewer</h1>
          <div className="sub">
            Every AI finding is traceable to a tender clause and source
            document.
          </div>
        </div>
        <button className="btn">
          Export evidence <Download size={14} />
        </button>
      </div>
      <div className="evidence">
        <div className="card">
          <div className="cardhead">
            <h3>Requirement</h3>
            <Badge s="VERIFIED" />
          </div>
          <div className="clause">
            “The bidder shall possess a valid{" "}
            <span className="highlight">BIS licence</span> applicable to the
            offered Industrial Safety Helmet and conforming to{" "}
            <span className="highlight">IS 2925</span>.”
          </div>
          <p className="muted" style={{ marginTop: 12 }}>
            Source: Technical Specification • Clause 4.2 • Page 18
          </p>
          <div
            className="card"
            style={{ marginTop: 14, background: "#0a1625" }}
          >
            <div className="cardhead">
              <h3>AI reasoning</h3>
              <span className="muted">confidence 98%</span>
            </div>
            <p className="sub">
              The uploaded BIS licence contains the required standard reference.
              Licence number and validity evidence were detected on page 2.
            </p>
          </div>
        </div>
        <div className="card">
          <div className="cardhead">
            <h3>BIS_Licence.pdf</h3>
            <span className="muted">Page 2 / 3</span>
          </div>
          <div className="pdfmock">
            <h2>BUREAU OF INDIAN STANDARDS</h2>
            <hr />
            <p>
              <b>LICENCE DOCUMENT</b>
            </p>
            <p>
              Licence No: <span className="pdfhl">CM/L-1234567890</span>
            </p>
            <p>Product: Industrial Safety Helmet</p>
            <p>
              Standard: <span className="pdfhl">IS 2925</span>
            </p>
            <p>Validity: 01/01/2026 — 31/12/2027</p>
            <p style={{ marginTop: 60 }}>
              This evidence is displayed for demonstration and audit
              traceability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AIReview() {
  return (
    <div className="page">
      <div className="headline">
        <div>
          <div className="eyebrow">Decision support</div>
          <h1>AI Review</h1>
          <div className="sub">
            Prioritized findings for the Procurement Officer.
          </div>
        </div>
        <div className="tenderpill">MODEL: PRAMAAN-RULES+AI</div>
      </div>
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="scorewrap">
          <div className="ring">
            <span>86</span>
          </div>
          <div>
            <div className="eyebrow">Overall recommendation</div>
            <h2 style={{ margin: "6px 0" }}>Review before qualification</h2>
            <p className="sub">
              Most requirements are supported. One mandatory document is missing
              and one financial check needs human review.
            </p>
          </div>
        </div>
      </div>
      <div className="recgrid">
        {[
          [
            "HIGH",
            "OEM Authorization",
            "Mandatory evidence was not uploaded. Request a valid OEM authorization before final qualification.",
            "red",
          ],
          [
            "MEDIUM",
            "Turnover",
            "Financial evidence was detected, but the threshold comparison needs officer confirmation.",
            "amber",
          ],
          [
            "LOW",
            "GST Registration",
            "GSTIN was extracted and matched against the submitted bidder identity.",
            "green",
          ],
        ].map(([s, t, d, c]) => (
          <div className="rec">
            <span
              className={
                "badge " + (c === "red" ? "br" : c === "amber" ? "ba" : "bg")
              }
            >
              {s} PRIORITY
            </span>
            <h3>{t}</h3>
            <p>{d}</p>
            <button className="btn">
              View evidence <ChevronRight size={13} />
            </button>
          </div>
        ))}
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <div className="cardhead">
          <h3>Suggested procurement action</h3>
          <span className="muted">AI generated</span>
        </div>
        <div className="notice" style={{ margin: 0 }}>
          <AlertTriangle size={16} /> Seek OEM authorization and complete
          turnover review. Do not auto-qualify or disqualify based solely on the
          AI output.
        </div>
      </div>
    </div>
  );
}

function Audit() {
  return (
    <div className="page">
      <div className="headline">
        <div>
          <div className="eyebrow">Traceability</div>
          <h1>Audit Trail</h1>
          <div className="sub">Case record for GEM/2026/B/7510507.</div>
        </div>
        <button className="btn primary">
          <Download size={14} /> Download audit report
        </button>
      </div>
      <div className="reporthead">
        <div className="card">
          <div className="metriclabel">Bidder</div>
          <div className="metricvalue" style={{ fontSize: 18 }}>
            ABC Safety Pvt. Ltd.
          </div>
          <div className="trend">Industrial Safety Helmet</div>
        </div>
        <div className="card">
          <div className="metriclabel">Score</div>
          <div className="metricvalue blue">86</div>
        </div>
        <div className="card">
          <div className="metriclabel">Risk</div>
          <div className="metricvalue amber">MEDIUM</div>
        </div>
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <div className="cardhead">
          <h3>Clause-by-clause verification record</h3>
          <span className="muted">Generated 30 Aug 2026 • 16:13 IST</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Requirement</th>
              <th>Status</th>
              <th>Evidence source</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {checks.map((c) => (
              <tr>
                <td>{c[0]}</td>
                <td>
                  <Badge s={c[1]} />
                </td>
                <td>{c[2]}</td>
                <td>
                  {c[1] === "MISSING"
                    ? "Officer action required"
                    : c[1] === "REVIEW"
                      ? "Review"
                      : "No action"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("Overview");
  let content =
    page === "Overview" ? (
      <Dashboard setPage={setPage} />
    ) : page === "Bid Intake" ? (
      <Intake />
    ) : page === "Evidence" ? (
      <Evidence />
    ) : page === "AI Review" ? (
      <AIReview />
    ) : (
      <Audit />
    );
  return (
    <Shell page={page} setPage={setPage}>
      {content}
    </Shell>
  );
}
createRoot(document.getElementById("root")).render(<App />);
