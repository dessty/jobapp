"use client";
import { useState } from "react";
import { LIB, buildResumeText, buildCoverLetterText, buildQAText, buildPrompt } from "../lib/resumeLibrary";
import { useApplications } from "../lib/useApplications";
import styles from "./page.module.css";

const STATUSES = ["Applied", "Phone Screen", "Tech Screen", "Interviewing", "Offer", "Rejected", "Withdrawn"];
const STATUS_COLORS = {
  Applied: "#4F46E5", "Phone Screen": "#7C3AED", "Tech Screen": "#0891B2",
  Interviewing: "#D97706", Offer: "#10B981", Rejected: "#DC2626", Withdrawn: "#6B7280",
};

function scoreColor(s) { return s >= 85 ? "#10B981" : s >= 70 ? "#F59E0B" : "#EF4444"; }
function scoreLabel(s) { return s >= 85 ? "Strong Match" : s >= 70 ? "Good Match" : "Partial Match"; }

function downloadText(text, filename) {
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [nav, setNav] = useState("new");
  const [step, setStep] = useState("input");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jd, setJd] = useState("");
  const [needsCoverLetter, setNeedsCoverLetter] = useState(false);
  const [needsQuestions, setNeedsQuestions] = useState(false);
  const [questions, setQuestions] = useState([""]);
  const [result, setResult] = useState(null);
  const [matchScore, setMatchScore] = useState(null);
  const [activeTab, setActiveTab] = useState("resume");
  const [error, setError] = useState(null);
  const [dashFilter, setDashFilter] = useState("All");

  const { applications, loaded, addApplication, updateApplication, deleteApplication } = useApplications();

  // ── Analyze ──────────────────────────────────────────────────────────────
  const analyze = async () => {
    if (!jd.trim() || !company.trim() || !role.trim()) return;
    setStep("analyzing"); setError(null);

    try {
      const prompt = buildPrompt({ company, role, jd, needsCoverLetter, needsQuestions, questions, lib: LIB });

      const res = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: prompt }] }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "API error");

      const text = data.content?.find((b) => b.type === "text")?.text || "";
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());

      setResult(parsed);
      setMatchScore(parsed.matchScore);
      setActiveTab("resume");
      setStep("review");
    } catch (e) {
      setError(e.message);
      setStep("input");
    }
  };

  // ── Save to dashboard ────────────────────────────────────────────────────
  const saveApplication = () => {
    const date = new Date().toISOString().slice(0, 10);
    addApplication({
      id: Date.now(),
      company, role,
      jobType: result?.jobType || "",
      matchScore: matchScore || 0,
      status: "Applied",
      date,
      hasCoverLetter: needsCoverLetter && !!result?.coverLetter,
      hasQuestions: needsQuestions && !!result?.qaAnswers?.length,
      questionCount: result?.qaAnswers?.length || 0,
      notes: "",
      resumeText: buildResumeText(result, company, role),
      coverLetterText: needsCoverLetter ? buildCoverLetterText(result?.coverLetter, company, role) : "",
      qaText: needsQuestions ? buildQAText(result?.qaAnswers, company, role) : "",
    });
    setStep("done");
  };

  const resetNew = () => {
    setStep("input"); setCompany(""); setRole(""); setJd("");
    setNeedsCoverLetter(false); setNeedsQuestions(false); setQuestions([""]);
    setResult(null); setMatchScore(null); setError(null);
  };

  const reviewTabs = [
    { id: "resume", label: "📄 Resume" },
    ...(needsCoverLetter && result?.coverLetter ? [{ id: "cover", label: "✉️ Cover Letter" }] : []),
    ...(needsQuestions && result?.qaAnswers?.length ? [{ id: "qa", label: `💬 Questions (${result.qaAnswers.length})` }] : []),
    { id: "preview", label: "👁 Preview" },
  ];

  const filteredApps = dashFilter === "All" ? applications : applications.filter((a) => a.status === dashFilter);

  return (
    <div className={styles.app}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>🎯</div>
        <div className={styles.headerText}>
          <h1>Resume Automation</h1>
          <p>Steve Delor · Application Engine</p>
        </div>
        <nav className={styles.nav}>
          {[["new", "✨ New Application"], ["dashboard", `📊 Dashboard${applications.length ? ` (${applications.length})` : ""}`]].map(([id, label]) => (
            <button key={id} className={`${styles.navBtn} ${nav === id ? styles.navBtnActive : ""}`}
              onClick={() => { setNav(id); if (id === "new" && step === "done") resetNew(); }}>
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className={styles.main}>

        {/* ══════════════════ DASHBOARD ══════════════════ */}
        {nav === "dashboard" && (
          <div className="fade-in">
            <div className={styles.pageHeader}>
              <div>
                <h2>Application Tracker</h2>
                <p>{applications.length} application{applications.length !== 1 ? "s" : ""} tracked</p>
              </div>
              <div className={styles.row}>
                <select value={dashFilter} onChange={(e) => setDashFilter(e.target.value)} className={styles.select}>
                  <option>All</option>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button className={styles.btn} onClick={() => setNav("new")}>+ New</button>
              </div>
            </div>

            {applications.length > 0 && (
              <div className={styles.statsGrid}>
                {[
                  ["Total", applications.length, "#7C3AED"],
                  ["Active", applications.filter((a) => ["Phone Screen", "Tech Screen", "Interviewing"].includes(a.status)).length, "#0891B2"],
                  ["Offers", applications.filter((a) => a.status === "Offer").length, "#10B981"],
                  ["Avg Score", applications.length ? Math.round(applications.reduce((s, a) => s + a.matchScore, 0) / applications.length) + "%" : "—", "#F59E0B"],
                ].map(([label, val, color]) => (
                  <div key={label} className={styles.statCard}>
                    <div className={styles.statValue} style={{ color }}>{val}</div>
                    <div className={styles.statLabel}>{label}</div>
                  </div>
                ))}
              </div>
            )}

            {filteredApps.length === 0 ? (
              <div className={`${styles.card} ${styles.emptyState}`}>
                <div style={{ fontSize: "40px", marginBottom: "12px" }}>📋</div>
                <p>{applications.length === 0 ? "No applications yet. Start by creating a new one." : "No applications match this filter."}</p>
              </div>
            ) : (
              filteredApps.map((app) => (
                <AppCard key={app.id} app={app}
                  onStatusChange={(id, status) => updateApplication(id, { status })}
                  onNotesChange={(id, notes) => updateApplication(id, { notes })}
                  onDelete={deleteApplication} />
              ))
            )}
          </div>
        )}

        {/* ══════════════════ NEW APPLICATION ══════════════════ */}
        {nav === "new" && (
          <>
            {/* INPUT */}
            {step === "input" && (
              <div className="fade-in">
                <div className={styles.pageHeader}>
                  <div>
                    <h2>New Application</h2>
                    <p>Paste the JD and tell us what this application needs.</p>
                  </div>
                </div>

                <div className={styles.card}>
                  <div className={styles.grid2}>
                    <div>
                      <label className={styles.label}>Company</label>
                      <input className={styles.input} value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Anthropic" />
                    </div>
                    <div>
                      <label className={styles.label}>Job Title</label>
                      <input className={styles.input} value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Senior Software Engineer" />
                    </div>
                  </div>
                </div>

                <div className={styles.card}>
                  <label className={styles.label}>Job Description</label>
                  <textarea className={styles.textarea} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the full job description here..." rows={7} />
                </div>

                <div className={styles.card}>
                  <p className={styles.sectionTitle}>This Application Requires</p>

                  <label className={`${styles.checkbox} ${needsCoverLetter ? styles.checkboxActive : ""}`}>
                    <input type="checkbox" checked={needsCoverLetter} onChange={(e) => setNeedsCoverLetter(e.target.checked)} />
                    <div>
                      <div className={styles.checkboxTitle}>✉️ Cover Letter</div>
                      <div className={styles.checkboxSub}>AI drafts a tailored cover letter for this company and role</div>
                    </div>
                  </label>

                  <label className={`${styles.checkbox} ${needsQuestions ? styles.checkboxActive : ""}`}>
                    <input type="checkbox" checked={needsQuestions} onChange={(e) => setNeedsQuestions(e.target.checked)} />
                    <div>
                      <div className={styles.checkboxTitle}>💬 Custom Application Questions</div>
                      <div className={styles.checkboxSub}>e.g. "Why do you want to work here?" or "Describe a project you led"</div>
                    </div>
                  </label>

                  {needsQuestions && (
                    <div className={styles.questionsSection}>
                      <p className={styles.label} style={{ marginBottom: "10px" }}>Enter the Application Questions</p>
                      {questions.map((q, i) => (
                        <div key={i} className={styles.questionRow}>
                          <div className={styles.qNumber}>{i + 1}</div>
                          <textarea className={styles.textarea} value={q} onChange={(e) => { const qs = [...questions]; qs[i] = e.target.value; setQuestions(qs); }}
                            placeholder={`Question ${i + 1}: e.g. Why do you want to work at ${company || "this company"}?`} rows={2} />
                          {questions.length > 1 && (
                            <button className={styles.btnIcon} onClick={() => setQuestions(questions.filter((_, idx) => idx !== i))}>✕</button>
                          )}
                        </div>
                      ))}
                      <button className={styles.addBtn} onClick={() => setQuestions([...questions, ""])}>+ Add another question</button>
                    </div>
                  )}
                </div>

                {error && <div className={styles.errorBox}>⚠️ {error}</div>}

                <button className={`${styles.btn} ${styles.btnFull}`} onClick={analyze}
                  disabled={!jd.trim() || !company.trim() || !role.trim()}>
                  ✨ Analyze & Generate Application Package
                </button>
              </div>
            )}

            {/* ANALYZING */}
            {step === "analyzing" && (
              <div className={styles.centered}>
                <div className="spinner" />
                <h3>Building Your Application Package</h3>
                <p>Analyzing JD · Selecting best bullets{needsCoverLetter ? " · Writing cover letter" : ""}{needsQuestions ? " · Answering custom questions" : ""} · Scoring match...</p>
              </div>
            )}

            {/* REVIEW */}
            {step === "review" && result && (
              <div className="fade-in">
                <div className={styles.reviewHeader}>
                  <div>
                    <h2>Review Your Package</h2>
                    <div className={styles.row} style={{ marginTop: "6px" }}>
                      <span className={styles.muted}>{role} · {company}</span>
                      <span className={styles.badge}>{result.jobType}</span>
                      {needsCoverLetter && result.coverLetter && <span className={styles.badgeGreen}>✉️ Cover Letter</span>}
                      {needsQuestions && result.qaAnswers?.length && <span className={styles.badgeBlue}>💬 {result.qaAnswers.length} Q{result.qaAnswers.length !== 1 ? "s" : ""}</span>}
                    </div>
                  </div>
                  <div className={styles.row}>
                    <div className={styles.scoreBox}>
                      <div style={{ color: scoreColor(matchScore) }}>{matchScore}%</div>
                      <small>{scoreLabel(matchScore)}</small>
                    </div>
                    <button className={styles.btnSmall} onClick={() => setStep("input")}>← Edit</button>
                    <button className={styles.btnGreen} onClick={saveApplication}>💾 Save</button>
                  </div>
                </div>

                {/* Keywords */}
                <div className={styles.keywordsCard}>
                  <p className={styles.keywordsLabel}>Top keywords to emphasize</p>
                  <div className={styles.row}>
                    {result.topKeywords?.map((kw) => <span key={kw} className={styles.keyword}>#{kw}</span>)}
                  </div>
                  <p className={styles.rationale}>{result.matchRationale}</p>
                </div>

                {/* Tabs */}
                <div className={styles.tabs}>
                  {reviewTabs.map((t) => (
                    <button key={t.id} className={`${styles.tab} ${activeTab === t.id ? styles.tabActive : ""}`} onClick={() => setActiveTab(t.id)}>{t.label}</button>
                  ))}
                </div>

                {activeTab === "resume" && (
                  <>
                    <div className={styles.card}><p className={styles.sectionTitle}>Headline</p><p className={styles.bigText}>{result.headline}</p></div>
                    <div className={styles.card}><p className={styles.sectionTitle}>Summary</p><p className={styles.bodyText}>{result.summary}</p></div>
                    <div className={styles.card}>
                      <p className={styles.sectionTitle}>Key Skills</p>
                      <div className={styles.skillGrid}>{result.skills?.map((s) => <span key={s} className={styles.badge}>{s}</span>)}</div>
                    </div>
                    <div className={styles.card}>
                      <p className={styles.sectionTitle}>Intuit Mailchimp</p>
                      {result.mailchimpBullets?.map((b, i) => <BulletItem key={i} text={b} />)}
                    </div>
                    <div className={styles.card}>
                      <p className={styles.sectionTitle}>IBM</p>
                      {result.ibmBullets?.map((b, i) => <BulletItem key={i} text={b} />)}
                    </div>
                  </>
                )}

                {activeTab === "cover" && result.coverLetter && (
                  <div className={styles.card}>
                    <p className={styles.sectionTitle}>Cover Letter · {company}</p>
                    {["hook", "body", "fit", "close"].map((section) => (
                      <div key={section} className={styles.clSection}>
                        <p className={styles.clLabel}>{section}</p>
                        <p className={styles.bodyText} style={{ whiteSpace: "pre-line" }}>{result.coverLetter[section]}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "qa" && result.qaAnswers && (
                  <div>
                    {result.qaAnswers.map((item, i) => (
                      <div key={i} className={styles.card}>
                        <div className={styles.qaQuestion}>
                          <div className={styles.qaNum}>{i + 1}</div>
                          <p>{item.question}</p>
                        </div>
                        <div className={styles.qaAnswer}><p className={styles.bodyText}>{item.answer}</p></div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "preview" && (
                  <div className={styles.card}>
                    <PreviewSection title="Resume" text={buildResumeText(result, company, role)} filename={`Delor_${company}_Resume.txt`} />
                    {needsCoverLetter && result.coverLetter && (
                      <PreviewSection title="Cover Letter" text={buildCoverLetterText(result.coverLetter, company, role)} filename={`Delor_${company}_CoverLetter.txt`} />
                    )}
                    {needsQuestions && result.qaAnswers?.length && (
                      <PreviewSection title="Custom Q&A" text={buildQAText(result.qaAnswers, company, role)} filename={`Delor_${company}_Questions.txt`} />
                    )}
                  </div>
                )}
              </div>
            )}

            {/* DONE */}
            {step === "done" && (
              <div className="fade-in">
                <div className={`${styles.card} ${styles.doneCard}`}>
                  <div style={{ fontSize: "44px", marginBottom: "12px" }}>🎉</div>
                  <h2>Application Package Saved</h2>
                  <p className={styles.muted} style={{ marginTop: "6px", marginBottom: "20px" }}>
                    {role} at {company} · <span style={{ color: scoreColor(matchScore), fontWeight: "700" }}>{matchScore}% match</span>
                    {needsCoverLetter && " · ✉️ Cover letter"}
                    {needsQuestions && ` · 💬 ${result?.qaAnswers?.length || 0} Q&As`}
                  </p>
                  <div className={styles.doneButtons}>
                    <button className={styles.btn} onClick={() => downloadText(buildResumeText(result, company, role), `Delor_${company}_Resume.txt`)}>⬇ Resume</button>
                    {needsCoverLetter && result?.coverLetter && (
                      <button className={styles.btnGreen} onClick={() => downloadText(buildCoverLetterText(result.coverLetter, company, role), `Delor_${company}_CoverLetter.txt`)}>⬇ Cover Letter</button>
                    )}
                    {needsQuestions && result?.qaAnswers?.length && (
                      <button className={styles.btnSmall} onClick={() => downloadText(buildQAText(result.qaAnswers, company, role), `Delor_${company}_Questions.txt`)}>⬇ Q&As</button>
                    )}
                    <button className={styles.btnOutline} onClick={() => setNav("dashboard")}>📊 Dashboard</button>
                  </div>
                </div>
                <div style={{ textAlign: "center", marginTop: "16px" }}>
                  <button className={styles.btn} onClick={resetNew}>+ New Application</button>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function BulletItem({ text }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "9px", alignItems: "flex-start" }}>
      <span style={{ color: "#7C3AED", fontWeight: "700", flexShrink: 0, marginTop: "1px" }}>●</span>
      <span style={{ fontSize: "13px", lineHeight: "1.7", color: "#C8C5D8" }}>{text}</span>
    </div>
  );
}

function PreviewSection({ title, text, filename }) {
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "0 0 10px" }}>
        <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: "#7C3AED" }}>{title}</span>
        <button onClick={() => downloadText(text, filename)}
          style={{ background: "#2D2D50", color: "#C8C5D8", border: "none", borderRadius: "7px", padding: "6px 12px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>
          ⬇ Download
        </button>
      </div>
      <pre style={{ fontSize: "11px", lineHeight: "1.8", color: "#C8C5D8", whiteSpace: "pre-wrap", background: "#0F0F17", padding: "14px", borderRadius: "9px", border: "1px solid #2D2D50", fontFamily: "monospace", marginBottom: "20px" }}>{text}</pre>
    </>
  );
}

function AppCard({ app, onStatusChange, onNotesChange, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [notes, setNotes] = useState(app.notes || "");

  return (
    <div style={{ background: "#1A1A2E", border: "1px solid #2D2D50", borderRadius: "12px", marginBottom: "10px", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 20px", cursor: "pointer" }} onClick={() => setExpanded(!expanded)}>
        <div style={{ textAlign: "center", minWidth: "48px" }}>
          <div style={{ fontSize: "20px", fontWeight: "800", color: scoreColor(app.matchScore), lineHeight: 1 }}>{app.matchScore}</div>
          <div style={{ fontSize: "9px", color: "#8B8BA7", fontWeight: "600" }}>%</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: "14px", fontWeight: "700", color: "#fff" }}>{app.company}</span>
            <span style={{ fontSize: "13px", color: "#8B8BA7" }}>·</span>
            <span style={{ fontSize: "13px", color: "#C8C5D8" }}>{app.role}</span>
            {app.hasCoverLetter && <span style={{ fontSize: "11px" }}>✉️</span>}
            {app.hasQuestions && <span style={{ fontSize: "11px", color: "#93C5FD" }}>💬{app.questionCount}</span>}
          </div>
          <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
            <span style={{ fontSize: "11px", color: "#8B8BA7" }}>{app.date}</span>
            <span style={{ fontSize: "11px", background: "#2D2D50", color: "#A5B4FC", padding: "1px 7px", borderRadius: "4px" }}>{app.jobType}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <select value={app.status} onChange={(e) => { e.stopPropagation(); onStatusChange(app.id, e.target.value); }} onClick={(e) => e.stopPropagation()}
            style={{ background: "#2D2D50", border: "none", color: "#fff", borderRadius: "7px", padding: "6px 10px", fontSize: "12px", fontWeight: "600", cursor: "pointer", outline: "none" }}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <span style={{ color: expanded ? "#7C3AED" : "#4B4B6E" }}>{expanded ? "▲" : "▼"}</span>
        </div>
      </div>

      {expanded && (
        <div style={{ borderTop: "1px solid #2D2D50", padding: "16px 20px" }}>
          <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap" }}>
            {app.resumeText && <button style={{ background: "#2D2D50", color: "#C8C5D8", border: "none", borderRadius: "7px", padding: "7px 13px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }} onClick={() => downloadText(app.resumeText, `Delor_${app.company}_Resume.txt`)}>⬇ Resume</button>}
            {app.coverLetterText && <button style={{ background: "#2D2D50", color: "#C8C5D8", border: "none", borderRadius: "7px", padding: "7px 13px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }} onClick={() => downloadText(app.coverLetterText, `Delor_${app.company}_CoverLetter.txt`)}>⬇ Cover Letter</button>}
            {app.qaText && <button style={{ background: "#2D2D50", color: "#C8C5D8", border: "none", borderRadius: "7px", padding: "7px 13px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }} onClick={() => downloadText(app.qaText, `Delor_${app.company}_Questions.txt`)}>⬇ Q&As</button>}
            <button style={{ background: "transparent", color: "#EF4444", border: "1px solid #7F1D1D", borderRadius: "7px", padding: "7px 13px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}
              onClick={() => { if (confirm(`Delete ${app.company} application?`)) onDelete(app.id); }}>🗑 Delete</button>
          </div>
          <label style={{ fontSize: "11px", color: "#7C3AED", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>Notes</label>
          <textarea rows={2} style={{ width: "100%", background: "#0F0F17", border: "1px solid #2D2D50", borderRadius: "9px", padding: "10px 14px", color: "#E8E6F0", fontSize: "13px", outline: "none", resize: "vertical", fontFamily: "inherit", lineHeight: "1.6" }}
            value={notes} onChange={(e) => setNotes(e.target.value)} onBlur={() => onNotesChange(app.id, notes)}
            placeholder="Add notes, follow-up dates, interview feedback..." />
        </div>
      )}
    </div>
  );
}
