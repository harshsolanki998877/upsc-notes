import { useEffect, useMemo, useState } from "react";
import "./App.css";

type Subject = "polity" | "economy";
type Note = { id: string; text: string; hidden: boolean; createdAt: string };
type SubjectState = {
  chapterRevisions: Record<number, boolean[]>;
  target: number;
  revisionNotes: Note[];
  quickNotesHidden: boolean;
  revisions: number[];
  checklist: boolean[];
};
type Database = Record<Subject, SubjectState>;
type Group = { name: string; start: number; end: number };
type EconomyChapter = { name: string; topics: string[] };

export const polityChapters = [
"Historical Background",
"Making of the Constitution",
"Concept of Constitution",
"Salient Features of the Constitution",
"Preamble of the Constitution",
"Union and its Territory",
"Citizenship",
"Fundamental Rights",
"Directive Principles of State Policy",
"Fundamental Duties",
"Amendment of the Constitution",
"Basic Structure of the Constitution",
"Parliamentary System",
"Federal System",
"Centre–State Relations",
"Inter-State Relations",
"Emergency Provisions",
"President",
"Vice-President",
"Prime Minister",
"Central Council of Ministers",
"Cabinet Committees",
"Parliament",
"Parliamentary Committees",
"Parliamentary Group",
"Supreme Court",
"Judicial Review",
"Judicial Activism",
"Public Interest Litigation",
"Governor",
"Chief Minister",
"State Council of Ministers",
"State Legislature",
"High Court",
"Subordinate Courts",
"Tribunals",
"National Consumer Disputes Redressal Commission",
"Lok Adalat and Other Courts",
"Panchayati Raj",
"Municipalities",
"Union Territories",
"Scheduled and Tribal Areas",
"Election Commission",
"Union Public Service Commission",
"State Public Service Commission",
"Finance Commission",
"Goods and Services Tax Council",
"National Commission for SCs",
"National Commission for STs",
"National Commission for BCs",
"Special Officer for Linguistic Minorities",
"Comptroller and Auditor General of India",
"Attorney General of India",
"Advocate General of the State",
"Constitutional Prescriptions",
"NITI Aayog",
"National Human Rights Commission",
"State Human Rights Commission",
"National Commission for Women",
"National Commission for Protection of Child Rights",
"National Commission for Minorities",
"Central Information Commission",
"State Information Commission",
"Central Vigilance Commission",
"Central Bureau of Investigation",
"Lokpal and Lokayuktas",
"National Investigation Agency",
"National Disaster Management Authority",
"Bar Council of India",
"Law Commission of India",
"Delimitation Commission of India",
"Co-operative Societies",
"Official Language",
"Public Services",
"Rights and Liabilities of the Government",
"Special Provisions Relating to Certain Classes",
"Special Provisions for Some States",
"Political Parties",
"Role of Regional Parties",
"Elections",
"Election Laws",
"Electoral Reforms",
"Voting Behaviour",
"Coalition Government",
"Anti-Defection Law",
"Pressure Groups",
"National Integration",
"Foreign Policy",
"National Commission to Review the Working of the Constitution",
"Landmark Judgements and their Impact",
"Important Doctrines of Constitutional Interpretation",
"World Constitutions"
];

export const polityGroups = [
 {name:"PART 1 – CONSTITUTIONAL FOUNDATIONS",start:1,end:12},
 {name:"PART 2 – SYSTEM OF GOVERNMENT & FEDERALISM",start:13,end:17},
 {name:"PART 3 – UNION EXECUTIVE & PARLIAMENT",start:18,end:25},
 {name:"PART 4 – JUDICIARY",start:26,end:29},
 {name:"PART 5 – STATE & LOCAL GOVERNMENT",start:30,end:42},
 {name:"PART 6 – CONSTITUTIONAL BODIES",start:43,end:55},
 {name:"PART 7 – NON-CONSTITUTIONAL BODIES",start:56,end:71},
 {name:"PART 8 – OTHER CONSTITUTIONAL TOPICS",start:72,end:77},
 {name:"PART 9 – POLITICAL PROCESSES & ELECTIONS",start:78,end:86},
 {name:"PART 10 – MISCELLANEOUS & ADVANCED TOPICS",start:87,end:92}
];

export const economyData = [
{
 name:"Introduction to Economics",
 topics:[
 "Meaning and scope of Economics",
 "Microeconomics and Macroeconomics",
 "Types of economy: Capitalist, Socialist and Mixed",
 "Economic activities and economic agents",
 "Factors of production",
 "Demand, Supply and Market",
 "Opportunity cost and trade-offs"
 ]
},
{
 name:"Evolution of the Indian Economy",
 topics:[
 "Indian economy before British rule",
 "Indian economy under British rule",
 "Indian economy at Independence",
 "Economic development from 1947 to 1991",
 "Planning Commission and Five-Year Plans",
 "Economic reforms of 1991",
 "LPG: Liberalisation, Privatisation and Globalisation"
 ]
},
{
 name:"National Income Accounting",
 topics:[
 "GDP, GNP, NDP and NNP",
 "Nominal GDP and Real GDP",
 "GDP deflator",
 "Gross Value Added (GVA)",
 "Per capita income",
 "Methods of calculating national income",
 "Base year and national income estimation",
 "Green GDP"
 ]
},
{
 name:"Economic Growth and Development",
 topics:[
 "Economic growth vs economic development",
 "Indicators of development",
 "Human Development Index (HDI)",
 "Multidimensional Poverty Index (MPI)",
 "Inclusive and sustainable development",
 "Structural transformation of the economy",
 "Demographic dividend",
 "Regional inequalities"
 ]
},
{
 name:"Money and Money Supply",
 topics:[
 "Evolution and functions of money",
 "Types of money",
 "Fiat money and legal tender",
 "Money supply and monetary aggregates",
 "Money multiplier",
 "Liquidity and velocity of money",
 "Digital currency and CBDC",
 "Cryptocurrency"
 ]
},
{
 name:"Banking System in India",
 topics:[
 "Evolution of banking in India",
 "RBI and its functions",
 "Commercial banks",
 "Public and private sector banks",
 "Regional Rural Banks (RRBs)",
 "Cooperative banks",
 "Small Finance Banks",
 "Payments Banks",
 "Non-Banking Financial Companies (NBFCs)",
 "Priority Sector Lending",
 "Non-Performing Assets (NPAs)",
 "Basel norms and bank regulation",
 "Financial inclusion"
 ]
},
{
 name:"Monetary Policy",
 topics:[
 "Meaning and objectives",
 "Monetary Policy Committee (MPC)",
 "Repo Rate and Standing Deposit Facility",
 "Marginal Standing Facility",
 "Cash Reserve Ratio (CRR)",
 "Statutory Liquidity Ratio (SLR)",
 "Open Market Operations (OMO)",
 "Bank Rate",
 "Quantitative and qualitative tools",
 "Inflation targeting",
 "Monetary policy transmission"
 ]
},
{
 name:"Inflation and Business Cycles",
 topics:[
 "Meaning and types of inflation",
 "Demand-pull and cost-push inflation",
 "CPI and WPI",
 "Core inflation",
 "Stagflation and deflation",
 "Disinflation and reflation",
 "Effects of inflation",
 "Inflation control measures",
 "Business cycles: Boom, Recession, Depression and Recovery"
 ]
},
{
 name:"Financial Markets",
 topics:[
 "Money Market",
 "Capital Market",
 "Primary and Secondary Markets",
 "Stock exchanges",
 "Bonds and debentures",
 "Treasury Bills and Commercial Papers",
 "Mutual Funds",
 "SEBI and its functions",
 "Insurance and IRDAI",
 "Pension sector and PFRDA",
 "Financial technology (FinTech)",
 "Digital payments and UPI"
 ]
},
{
 name:"Government Budgeting",
 topics:[
 "Meaning and objectives of the Budget",
 "Constitutional provisions related to the Budget",
 "Budget-making process",
 "Revenue and Capital Budget",
 "Revenue Receipts and Capital Receipts",
 "Revenue Expenditure and Capital Expenditure",
 "Outcome Budgeting",
 "Gender Budgeting",
 "Zero-Based Budgeting"
 ]
},
{
 name:"Fiscal Policy and Public Finance",
 topics:[
 "Meaning and objectives of fiscal policy",
 "Fiscal deficit",
 "Revenue deficit",
 "Primary deficit",
 "Effective revenue deficit",
 "Public debt",
 "Deficit financing",
 "FRBM Act, 2003",
 "Fiscal consolidation",
 "Crowding-in and Crowding-out",
 "Fiscal federalism"
 ]
},
{
 name:"Taxation in India",
 topics:[
 "Direct and Indirect Taxes",
 "Income Tax and Corporate Tax",
 "Goods and Services Tax (GST)",
 "GST Council",
 "CGST, SGST, IGST and UTGST",
 "Input Tax Credit",
 "Customs Duty",
 "Tax buoyancy and tax elasticity",
 "Progressive and regressive taxation",
 "Tax reforms and tax evasion"
 ]
},
{
 name:"External Sector and International Trade",
 topics:[
 "Balance of Payments (BoP)",
 "Current Account and Capital Account",
 "Balance of Trade",
 "Current Account Deficit (CAD)",
 "Foreign Exchange Reserves",
 "Exchange Rate: Fixed and Flexible",
 "Appreciation and Depreciation",
 "Devaluation and Revaluation",
 "Convertibility of Rupee",
 "Foreign Direct Investment (FDI)",
 "Foreign Portfolio Investment (FPI)",
 "External Commercial Borrowings",
 "Foreign Trade Policy",
 "Tariffs and Non-Tariff Barriers"
 ]
},
{
 name:"International Financial Institutions",
 topics:[
 "International Monetary Fund (IMF)",
 "World Bank Group",
 "World Trade Organization (WTO)",
 "Asian Development Bank (ADB)",
 "Asian Infrastructure Investment Bank (AIIB)",
 "New Development Bank (NDB)",
 "G20 and BRICS",
 "Special Drawing Rights (SDRs)"
 ]
},
{
 name:"Agriculture and Rural Economy",
 topics:[
 "Role of agriculture in the Indian economy",
 "Cropping patterns",
 "Types of farming",
 "Irrigation systems",
 "Minimum Support Price (MSP)",
 "Commission for Agricultural Costs and Prices (CACP)",
 "Agricultural subsidies",
 "Fertiliser and food subsidies",
 "Public Distribution System (PDS)",
 "National Food Security Act",
 "Buffer stocks and food security",
 "Agricultural marketing and APMC",
 "e-NAM",
 "Agricultural credit and crop insurance",
 "Farmer Producer Organisations (FPOs)",
 "Agricultural technology and e-technology",
 "Animal husbandry, dairy and fisheries",
 "Food processing industries",
 "Land reforms in India"
 ]
},
{
 name:"Industrial Development",
 topics:[
 "Industrial development after Independence",
 "Industrial Policy Resolution, 1956",
 "New Industrial Policy, 1991",
 "Manufacturing sector",
 "Micro, Small and Medium Enterprises (MSMEs)",
 "Make in India",
 "Production Linked Incentive (PLI)",
 "Startup India",
 "Ease of Doing Business",
 "Industrial corridors",
 "Special Economic Zones (SEZs)",
 "Public Sector Enterprises (PSEs)",
 "Disinvestment and Privatisation",
 "Labour reforms",
 "Industrial growth and challenges"
 ]
},
{
 name:"Infrastructure and Investment Models",
 topics:[
 "Meaning and importance of infrastructure",
 "Energy infrastructure",
 "Roads and highways",
 "Railways",
 "Ports and shipping",
 "Airports",
 "Inland waterways",
 "Digital infrastructure",
 "Urban infrastructure",
 "Public-Private Partnership (PPP)",
 "BOT, BOOT, BOO and HAM models",
 "National Infrastructure Pipeline",
 "National Monetisation Pipeline",
 "Logistics and supply-chain management"
 ]
},
{
 name:"Poverty, Unemployment and Inclusive Growth",
 topics:[
 "Meaning and measurement of poverty",
 "Poverty estimation in India",
 "Absolute and relative poverty",
 "Multidimensional poverty",
 "Unemployment and its types",
 "Disguised and seasonal unemployment",
 "Structural and cyclical unemployment",
 "Labour Force Participation Rate (LFPR)",
 "Worker Population Ratio (WPR)",
 "Periodic Labour Force Survey (PLFS)",
 "Gig economy and platform workers",
 "Skill development",
 "Inclusive growth",
 "Financial inclusion",
 "Regional and social inequalities",
 "Social security and welfare programmes"
 ]
},
{
 name:"Human Development and Sustainable Economy",
 topics:[
 "Demographic dividend",
 "Population and economic development",
 "Health and education",
 "Human capital formation",
 "Gender inequality",
 "Sustainable development",
 "Sustainable Development Goals (SDGs)",
 "Green economy",
 "Circular economy",
 "Carbon markets and green finance",
 "Renewable energy and energy security",
 "Climate finance"
 ]
},
{
 name:"Economic Survey and Union Budget",
 topics:[
 "Important Economic Survey findings",
 "Union Budget highlights",
 "GDP growth estimates",
 "Inflation trends",
 "Fiscal deficit and public debt",
 "Employment and unemployment data",
 "Agriculture and manufacturing trends",
 "External sector developments",
 "Government expenditure and schemes",
 "Important committees and reports",
 "Important economic indices"
 ]
},
{
 name:"Government Schemes and Economic Initiatives",
 topics:[
 "PM-KISAN",
 "PM Fasal Bima Yojana",
 "PM Jan Dhan Yojana",
 "MUDRA Yojana",
 "Stand-Up India",
 "PM SVANidhi",
 "Atmanirbhar Bharat",
 "PM Gati Shakti",
 "National Logistics Policy",
 "Skill India",
 "Employment-linked schemes",
 "Digital India",
 "Important new economic schemes"
 ]
},
{
 name:"Important Economic Concepts, Reports and Data",
 topics:[
 "NITI Aayog reports",
 "RBI reports",
 "IMF and World Bank reports",
 "Periodic Labour Force Survey",
 "National Statistical Office data",
 "Important economic indices",
 "Rankings and international comparisons",
 "Important economic committees",
 "Latest economic terminology"
 ]
}
];

export const economyGroups =[
 {name:"PART 1 – ECONOMY FUNDAMENTALS",start:1,end:4},
 {name:"PART 2 – MONEY, BANKING AND FINANCIAL SYSTEM",start:5,end:9},
 {name:"PART 3 – PUBLIC FINANCE AND GOVERNMENT BUDGET",start:10,end:12},
 {name:"PART 4 – EXTERNAL SECTOR",start:13,end:14},
 {name:"PART 5 – INDIAN ECONOMY: SECTORS",start:15,end:17},
 {name:"PART 6 – SOCIAL AND DEVELOPMENTAL ECONOMY",start:18,end:19},
 {name:"PART 7 – CURRENT AFFAIRS AND ECONOMIC DOCUMENTS",start:20,end:22}
];

const STORAGE_KEY = "upscUltimateDashboardV3";

function blankData(): SubjectState {
  return {
    chapterRevisions: {},
    target: 2,
    revisionNotes: [],
    quickNotesHidden: false,
    revisions: [0, 0, 0, 0],
    checklist: [false, false, false, false, false, false],
  };
}

function loadDatabase(): Database {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const normalize = (raw: Partial<SubjectState> & { notes?: string }): SubjectState => {
      const revisionNotes = Array.isArray(raw.revisionNotes)
        ? raw.revisionNotes
        : raw.notes?.trim()
          ? [{ id: `legacy-${Date.now()}`, text: raw.notes, hidden: false, createdAt: new Date().toISOString() }]
          : [];
      return {
        ...blankData(),
        ...raw,
        chapterRevisions: raw.chapterRevisions || {},
        revisionNotes,
        checklist: raw.checklist || [false, false, false, false, false, false],
        revisions: raw.revisions || [0, 0, 0, 0],
        quickNotesHidden: Boolean(raw.quickNotesHidden),
      };
    };
    return {
      polity: normalize(saved.polity || {}),
      economy: normalize(saved.economy || {}),
    };
  } catch {
    return { polity: blankData(), economy: blankData() };
  }
}

const checklistLabels = [
  "Read the complete chapter",
  "Understand important concepts",
  "Prepare short notes",
  "Solve UPSC Prelims PYQs",
  "Connect current affairs",
  "Practise Mains questions",
];
const revisionLabels = ["First Revision", "Second Revision", "Third Revision", "Final Revision"];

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
  const chapters: string[] = subject === "polity" ? polityChapters : economyData.map((c) => c.name);
  const groups: Group[] = subject === "polity" ? polityGroups : economyGroups;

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
      const topics = subject === "economy" ? economyData[index].topics.join(" ") : "";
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
    const name = subject === "polity" ? "Polity" : "Economy";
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
          <button className={`tab ${subject === "polity" ? "active" : ""}`} onClick={() => switchSubject("polity")}>
            <strong>📘 CLASS 1 – INDIAN POLITY</strong>
            <span>M. Laxmikanth | 8th Edition | 92 Chapters</span>
          </button>
          <button className={`tab ${subject === "economy" ? "active" : ""}`} onClick={() => switchSubject("economy")}>
            <strong>📊 CLASS 2 – INDIAN ECONOMY</strong>
            <span>Prelims + Mains | 22 Chapters | Static + Current Affairs</span>
          </button>
        </div>

        <div className="stats">
          <Stat label="TOTAL CHAPTERS" value={stats.total} detail="In selected class" />
          <Stat label="COMPLETED (6/6)" value={stats.completed} detail="All revision rounds finished" />
          <Stat label="IN PROGRESS" value={stats.studying} detail="At least one revision done" />
          <Stat label="REMAINING" value={stats.remaining} detail="Not yet fully revised" />
        </div>

        <section className="card progress-card">
          <div className="progress-heading">
            <b>{subject === "polity" ? "Polity" : "Economy"} Revision Completion</b>
            <b className="green">{stats.percent}%</b>
          </div>
          <div className="progress-bg"><div className="progress-fill" style={{ width: `${stats.percent}%` }} /></div>
          <p className="muted progress-message">{progressMessage}</p>
        </section>

        <div className="layout">
          <main className="card">
            <h3 className="section-title">{subject === "polity" ? "📚 Complete Polity Chapter Index" : "📊 Complete Economy Chapter Index"}</h3>
            <div className="controls">
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={subject === "polity" ? "Search Polity chapter..." : "Search Economy chapter or topic..."} />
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

                        {subject === "economy" && (
                          <>
                            <details className="subtopics">
                              <summary>▼ View all subtopics ({economyData[index].topics.length})</summary>
                              <ul>{economyData[index].topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                            </details>
                            {index === 0 && <ShortNotes hidden={current.quickNotesHidden} onToggle={() => updateCurrent((data) => ({ ...data, quickNotesHidden: !data.quickNotesHidden }))} />}
                          </>
                        )}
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
              <p className="muted">Your notes are saved separately for Polity and Economy.</p>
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

function Stat({ label, value, detail }: { label: string; value: number; detail: string }) {
  return <section className="card stat"><small>{label}</small><h2>{value}</h2><p>{detail}</p></section>;
}

function ShortNotes({ hidden, onToggle }: { hidden: boolean; onToggle: () => void }) {
  return (
    <section className="quick-notes">
      <button className="secondary short-toggle" onClick={onToggle}>{hidden ? "Show Short Notes" : "Hide Short Notes"}</button>
      {!hidden && (
        <div>
          <h4>⭐ Chapter 1 – My Short Notes (Quick Revision)</h4>
          <h5>1. Demand Curve</h5>
          <ul>
            <li>Demand curve slopes <b>downward from left to right</b>.</li>
            <li>Price and quantity demanded generally have an inverse relationship: when price falls, quantity demanded rises, and vice versa, other things remaining constant.</li>
          </ul>
          <h5>2. Supply Curve</h5>
          <ul>
            <li>Supply curve slopes <b>upward from left to right</b>.</li>
            <li>Price and quantity supplied generally have a direct relationship: when price rises, quantity supplied rises, and vice versa, other things remaining constant.</li>
          </ul>
          <h5>3. Production Possibility Curve (PPC)</h5>
          <p><b>Meaning:</b> PPC shows the maximum possible combinations of two goods an economy can produce with given resources and technology, assuming resources are fully and efficiently used.</p>
          <table>
            <thead><tr><th>Concept</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td><b>On the curve</b></td><td>Efficient utilisation of resources</td></tr>
              <tr><td><b>Inside the curve</b></td><td>Underutilisation or unemployment of resources</td></tr>
              <tr><td><b>Outside the curve</b></td><td>Currently unattainable with available resources and technology</td></tr>
              <tr><td><b>Opportunity cost</b></td><td>Next best alternative sacrificed when choosing one option</td></tr>
              <tr><td><b>Concave PPC</b></td><td>Increasing opportunity cost as production shifts towards one good</td></tr>
              <tr><td><b>Outward shift</b></td><td>Growth in productive capacity, e.g. more resources or better technology</td></tr>
              <tr><td><b>Inward shift</b></td><td>Fall in productive capacity, e.g. destruction or loss of resources</td></tr>
            </tbody>
          </table>
          <p className="remember"><b>Remember:</b> On the PPC = efficient; inside = inefficient; outside = not feasible at present.</p>
          <h5>Reference links</h5>
          <div className="note-links">
            <a href="https://chatgpt.com/s/i_6b057dcf972c8191b944352ba382b961" target="_blank" rel="noreferrer">Demand, Supply &amp; Curves ↗</a>
            <a href="https://chatgpt.com/s/i_6b057f74e260819194583e2130b960cd" target="_blank" rel="noreferrer">PPC Explanation ↗</a>
          </div>
        </div>
      )}
    </section>
  );
}
