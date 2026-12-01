import { useEffect, useMemo, useState } from "react";
import "./App.css";
import StatCard from "./components/StatCard";
import ChapterNotebook from "./components/ChapterNotebook";
import { getSubjectContent, blankData, loadDatabase, subjectOrder, subjectMeta, checklistLabels, revisionLabels } from "./data";
import type { Subject, SubjectState, Note, Database, ChapterNote } from "./types";

export default function App() {
  const [database, setDatabase] = useState<Database>(loadDatabase);
  const [subject, setSubject] = useState<Subject>("polity");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("all");
  const [noteDraft, setNoteDraft] = useState("");
  const [notesStatus, setNotesStatus] = useState("Automatically saved.");
  const [targetDraft, setTargetDraft] = useState(2);

  const current = database[subject];
  const content = getSubjectContent(subject);
  const chapters = content.chapters;
  const groups = content.groups;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
    } catch (error) {
      console.error("Could not save dashboard data", error);
    }
  }, [database]);

  useEffect(() => {
    setTargetDraft(current.target);
  }, [subject, current.target]);

  const getRounds = (index: number) =>
    current.chapterRevisions[index] || [false, false, false, false, false, false];
  const countRounds = (index: number) => getRounds(index).filter(Boolean).length;
  const status = (index: number) => {
    const count = countRounds(index);
    return count === 6 ? "Completed" : count > 0 ? "Studying" : "Not Started";
  };

  const stats = useMemo(() => {
    const completed = chapters.filter((_, i) => countRounds(i) === 6).length;
    const studying = chapters.filter((_, i) => countRounds(i) > 0 && countRounds(i) < 6).length;
    const remaining = chapters.length - completed - studying;
    return { total: chapters.length, completed, studying, remaining, percent: Math.round((completed / chapters.length) * 100) };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [database, subject]);

  const nextIndex = chapters.findIndex((_, i) => countRounds(i) < 6);
  const nextCount = nextIndex >= 0 ? countRounds(nextIndex) : 6;

  const filteredByGroup = groups.map((group) => {
    const items = chapters.map((name, index) => ({ name, index })).filter(({ name, index }) => {
      const topics = content.topics[index]?.join(" ") || "";
      const matchesSearch = `${name} ${topics}`.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = filter === "all" || status(index) === filter;
      const matchesCategory = category === "all" || category === group.name;
      return matchesSearch && matchesStatus && matchesCategory &&
        index + 1 >= group.start && index + 1 <= group.end;
    });
    return { ...group, items };
  });

  function updateCurrent(updater: (data: SubjectState) => SubjectState) {
    setDatabase((prev) => ({ ...prev, [subject]: updater(prev[subject]) }));
  }

  function updateChapterNote(chapterIndex: number, patch: Partial<ChapterNote>) {
    updateCurrent((data) => {
      const previous = data.chapterNotes[chapterIndex] || {
        text: "",
        drawing: "",
        hidden: false,
        updatedAt: new Date().toISOString(),
      };
      return {
        ...data,
        chapterNotes: {
          ...data.chapterNotes,
          [chapterIndex]: { ...previous, ...patch, updatedAt: new Date().toISOString() },
        },
      };
    });
  }

  function toggleRound(chapterIndex: number, roundIndex: number, checked: boolean) {
    updateCurrent((data) => {
      const rounds = [...(data.chapterRevisions[chapterIndex] || [false, false, false, false, false, false])];
      rounds[roundIndex] = checked;
      return { ...data, chapterRevisions: { ...data.chapterRevisions, [chapterIndex]: rounds } };
    });
  }

  function switchSubject(next: Subject) {
    setSubject(next);
    setSearch("");
    setFilter("all");
    setCategory("all");
    setNotesStatus("Automatically saved.");
  }

  function startNext() {
    if (nextIndex < 0) {
      window.alert("All chapters have completed 6 revision rounds!");
      return;
    }
    setSearch("");
    setFilter("all");
    setCategory("all");
    document.getElementById(`chapter-${nextIndex}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function saveTarget() {
    const value = Number(targetDraft);
    if (!Number.isInteger(value) || value < 1 || value > 30) {
      window.alert("Enter a target between 1 and 30.");
      return;
    }
    updateCurrent((data) => ({ ...data, target: value }));
  }

  function addNote() {
    const value = noteDraft.trim();
    if (!value) {
      window.alert("Please write something before adding a note.");
      return;
    }
    const note: Note = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text: value,
      hidden: false,
      createdAt: new Date().toISOString(),
    };
    updateCurrent((data) => ({ ...data, revisionNotes: [...data.revisionNotes, note] }));
    setNoteDraft("");
    setNotesStatus("Revision note added and saved ✓");
  }

  function toggleNote(noteId: string) {
    updateCurrent((data) => ({
      ...data,
      revisionNotes: data.revisionNotes.map((note) =>
        note.id === noteId ? { ...note, hidden: !note.hidden } : note
      ),
    }));
  }

  function deleteNote(noteId: string) {
    if (!window.confirm("Delete this revision note permanently?")) return;
    updateCurrent((data) => ({ ...data, revisionNotes: data.revisionNotes.filter((n) => n.id !== noteId) }));
    setNotesStatus("Note deleted.");
  }

  function resetCurrent() {
    const name = subjectMeta[subject].shortTitle;
    if (!window.confirm(`Reset all ${name} revision rounds, notes, targets and revision records?`)) return;
    setDatabase((prev) => ({ ...prev, [subject]: blankData() }));
    setNotesStatus("Automatically saved.");
  }

  function toggleChecklist(index: number, checked: boolean) {
    updateCurrent((data) => {
      const checklist = [...data.checklist];
      checklist[index] = checked;
      return { ...data, checklist };
    });
  }

  function toggleGeneralRevision(index: number) {
    updateCurrent((data) => {
      const revisions = [...data.revisions];
      revisions[index] = revisions[index] ? 0 : 1;
      return { ...data, revisions };
    });
  }

  const progressMessage =
    stats.percent === 100 ? "Excellent! All chapters have completed all 6 revisions!" :
    stats.percent >= 75 ? "Excellent progress. Keep revising." :
    stats.percent >= 40 ? "You are building strong preparation." :
    stats.studying > 0 ? "Good progress! Continue completing your revision rounds." :
    "Start your first chapter today!";

  return (
    <>
      <header className="hero">
        <h1>UPSC Ultimate Preparation Dashboard</h1>
        <p>Prelims + Mains | Static + Current Affairs | Study • Revise • Track</p>
      </header>

      <div className="container">
        <div className="topline">
          <div>
            <h2>Your Study Command Centre</h2>
            <p className="muted">Your complete UPSC subject-wise preparation tracker</p>
          </div>
          <button className="secondary" onClick={resetCurrent}>Reset Current Class</button>
        </div>

        <div className="tabs">
          {subjectOrder.map((key, index) => (
            <button key={key} className={`tab ${subject === key ? "active" : ""}`} onClick={() => switchSubject(key)}>
              <strong>{["📘","📊","🗞️","🏛️","🏺","🕌","🌿","🌐"][index]} CLASS {index + 1} – {subjectMeta[key].title}</strong>
              <span>{subjectMeta[key].description}</span>
            </button>
          ))}
        </div>

        <div className="stats">
          <StatCard label="TOTAL CHAPTERS" value={stats.total} detail="In selected class" />
          <StatCard label="COMPLETED (6/6)" value={stats.completed} detail="All revision rounds finished" />
          <StatCard label="IN PROGRESS" value={stats.studying} detail="At least one revision done" />
          <StatCard label="REMAINING" value={stats.remaining} detail="Not yet fully revised" />
        </div>

        <section className="card progress-card">
          <div className="progress-heading">
            <b>{subjectMeta[subject].shortTitle} Revision Completion</b>
            <b className="green">{stats.percent}%</b>
          </div>
          <div className="progress-bg"><div className="progress-fill" style={{ width: `${stats.percent}%` }} /></div>
          <p className="muted progress-message">{progressMessage}</p>
        </section>

        <div className="layout">
          <main className="card">
            <h3 className="section-title">📚 Complete {subjectMeta[subject].shortTitle} Chapter Index</h3>
            <div className="controls">
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search ${subjectMeta[subject].shortTitle} chapter or topic...`} />
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">All Parts</option>
                {groups.map((group) => <option key={group.name} value={group.name}>{group.name}</option>)}
              </select>
            </div>
            <div className="filters">
              {[
                ["all", "All Chapters"],
                ["Not Started", "Not Started"],
                ["Studying", "Studying"],
                ["Completed", "Completed (6/6)"],
              ].map(([value, label]) => (
                <button key={value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>{label}</button>
              ))}
            </div>

            <div>
              {filteredByGroup.map((group) => group.items.length > 0 && (
                <section key={group.name}>
                  <div className="group">{group.name}</div>
                  {group.items.map(({ name, index }) => {
                    const rounds = getRounds(index);
                    const completedCount = rounds.filter(Boolean).length;
                    return (
                      <div className="chapter-wrap" key={name} id={`chapter-${index}`}>
                        <div className={`chapter ${completedCount === 6 ? "done" : ""}`}>
                          <div className="number">{index + 1}</div>
                          <div className="chapter-info">
                            <div className="chapter-name">{name}</div>
                            <div className="chapter-meta">{completedCount === 6 ? "✓ All 6 revisions completed" : `${completedCount}/6 revision rounds completed`}</div>
                          </div>
                          <div className="revision-rounds">
                            {rounds.map((checked, r) => (
                              <label className={`round ${checked ? "completed" : ""}`} key={r}>
                                <input type="checkbox" checked={Boolean(checked)} onChange={(e) => toggleRound(index, r, e.target.checked)} title={`Mark revision round ${r + 1}`} />
                                <span>R{r + 1}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {content.topics[index]?.length > 0 && (
                          <>
                            <details className="subtopics">
                              <summary>▼ View all subtopics ({content.topics[index].length})</summary>
                              <ul>{content.topics[index].map((topic) => <li key={topic}>{topic}</li>)}</ul>
                            </details>
                          </>
                        )}
                        <ChapterNotebook
                          chapterName={name}
                          value={current.chapterNotes[index] || { text: "", drawing: "", hidden: false, updatedAt: "" }}
                          onChange={(patch) => updateChapterNote(index, patch)}
                        />
                      </div>
                    );
                  })}
                </section>
              ))}
              {!filteredByGroup.some((group) => group.items.length > 0) && <div className="empty">No chapters or topics found. Try another search.</div>}
            </div>
            <p className="hint">Tick R1 to R6 after every revision. A chapter is completed only when all six rounds are ticked.</p>
          </main>

          <aside className="side">
            <section className="card">
              <h3>🎯 What Should I Study Next?</h3>
              <div className="next-box">
                <small>YOUR NEXT CHAPTER</small>
                <h4>{nextIndex < 0 ? "All Chapters Completed!" : `Chapter ${nextIndex + 1} – ${chapters[nextIndex]}`}</h4>
                <p>{nextIndex < 0 ? "All six revision rounds are completed. Focus on mock tests and PYQs." : nextCount > 0 ? `${nextCount}/6 revisions completed. Continue revising.` : "Start your first revision."}</p>
                <button className="primary full" onClick={startNext}>Go to Next Chapter →</button>
              </div>
            </section>

            <section className="card">
              <h3>📅 Daily Study Target</h3>
              <p className="muted">Set your target for the selected class.</p>
              <div className="target-row">
                <input type="number" min="1" max="30" value={targetDraft} onChange={(e) => setTargetDraft(Number(e.target.value))} />
                <button className="primary small-btn" onClick={saveTarget}>Save Target</button>
              </div>
              <p className="muted">Today's target: {current.target} chapters</p>
            </section>

            <section className="card">
              <h3>📖 Chapter Study Checklist</h3>
              <p className="muted">Complete these activities for each chapter.</p>
              {checklistLabels.map((label, i) => (
                <label className="check" key={label}>
                  <input type="checkbox" checked={Boolean(current.checklist[i])} onChange={(e) => toggleChecklist(i, e.target.checked)} />
                  {label}
                </label>
              ))}
              <p className="muted check-progress">{current.checklist.filter(Boolean).length}/6 tasks completed</p>
            </section>

            <section className="card">
              <h3>🔄 General Revision Tracker</h3>
              <p className="muted">Additional overall revision tracker for each class.</p>
              {revisionLabels.map((label, i) => (
                <div className="revision-item" key={label}>
                  <span>{label}</span>
                  <button className="secondary small-btn" onClick={() => toggleGeneralRevision(i)}>{current.revisions[i] ? "✓ Completed" : "Mark Done"}</button>
                </div>
              ))}
            </section>

            <section className="card">
              <h3>📝 My Preparation Notes</h3>
              <p className="muted">Your notes are saved separately for {subjectMeta[subject].shortTitle}.</p>
              <div className="note-composer">
                <textarea value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} placeholder="Write a new revision note, important fact, doubt or topic..." />
                <button className="primary" onClick={addNote}>＋ Add Revision Note</button>
              </div>
              <p className="muted notes-status">{notesStatus} Each note can be hidden or shown independently.</p>
              <div>
                {[...current.revisionNotes].reverse().map((note) => (
                  <article className="note-card" key={note.id}>
                    <div className="note-card-top">
                      <span className="note-date">{note.createdAt ? new Date(note.createdAt).toLocaleString() : "Saved revision note"}</span>
                      <div className="note-actions">
                        <button className="secondary" onClick={() => toggleNote(note.id)}>{note.hidden ? "Show Note" : "Hide Note"}</button>
                        <button className="danger" onClick={() => deleteNote(note.id)}>Delete</button>
                      </div>
                    </div>
                    {note.hidden
                      ? <p className="note-hidden">This note is hidden. Click Show Note to view it again.</p>
                      : <p className="note-content">{note.text}</p>}
                  </article>
                ))}
                {current.revisionNotes.length === 0 && <p className="empty notes-empty">No revision notes yet. Add your first note above.</p>}
              </div>
            </section>
          </aside>
        </div>
      </div>
      <footer>UPSC ULTIMATE STUDY DASHBOARD<br /><br />Build knowledge. Revise consistently. Achieve your target.</footer>
    </>
  );
}
