"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Subject = { id: string; name: string; description: string; topics: string[]; color: string };
type Question = { id: number; subject: string; topic: string; prompt: string; options: string[]; answer: number; explanation: string };

const subjects: Subject[] = [
  { id: "mathematics", name: "Mathematics", description: "Build confidence in number, algebra and geometry.", topics: ["Algebra and equations", "Geometry and angles", "Statistics and probability"], color: "blue" },
  { id: "english", name: "English", description: "Practise comprehension, grammar and writing.", topics: ["Reading comprehension", "Grammar and vocabulary", "Writing skills"], color: "emerald" },
  { id: "physics", name: "Physics", description: "Understand forces, energy and electricity.", topics: ["Laws of motion", "Work, energy and power", "Electric circuits"], color: "violet" },
  { id: "computer-science", name: "Computer Science", description: "Revise programming and computer systems.", topics: ["Programming fundamentals", "Data and algorithms", "Computer networks"], color: "amber" }
];

const questions: Question[] = [
  { id: 1, subject: "Mathematics", topic: "Algebra", prompt: "Solve: 3x + 5 = 20. What is x?", options: ["3", "5", "7", "15"], answer: 1, explanation: "Subtract 5 to get 3x = 15, then divide by 3." },
  { id: 2, subject: "Mathematics", topic: "Geometry", prompt: "What is the sum of angles on a straight line?", options: ["90°", "180°", "270°", "360°"], answer: 1, explanation: "Angles on a straight line add up to 180°." },
  { id: 3, subject: "Mathematics", topic: "Numbers", prompt: "Which number is prime?", options: ["9", "15", "17", "21"], answer: 2, explanation: "17 has exactly two positive factors: 1 and 17." },
  { id: 4, subject: "Mathematics", topic: "Measurement", prompt: "Find the area of a rectangle 8 cm long and 3 cm wide.", options: ["11 cm²", "22 cm²", "24 cm²", "48 cm²"], answer: 2, explanation: "Area = length × width = 8 × 3 = 24 cm²." },
  { id: 5, subject: "Mathematics", topic: "Percentages", prompt: "What is 25% of 80?", options: ["10", "15", "20", "25"], answer: 2, explanation: "25% is one quarter; 80 ÷ 4 = 20." },
  { id: 6, subject: "Mathematics", topic: "Algebra", prompt: "Simplify 4a + 3a.", options: ["7", "7a", "12a", "a"], answer: 1, explanation: "Like terms add: 4a + 3a = 7a." },
  { id: 7, subject: "Mathematics", topic: "Statistics", prompt: "Find the mean of 2, 4 and 6.", options: ["3", "4", "5", "6"], answer: 1, explanation: "(2 + 4 + 6) ÷ 3 = 4." },
  { id: 8, subject: "Mathematics", topic: "Fractions", prompt: "What is 1/2 + 1/4?", options: ["1/6", "2/6", "3/4", "1"], answer: 2, explanation: "Convert 1/2 to 2/4, then add to get 3/4." },
  { id: 9, subject: "Mathematics", topic: "Geometry", prompt: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1, explanation: "A hexagon is a six-sided polygon." },
  { id: 10, subject: "Mathematics", topic: "Equations", prompt: "If y = 3, what is 2y²?", options: ["12", "18", "24", "36"], answer: 2, explanation: "2 × 3² = 2 × 9 = 18. Correct option is 18.", },
  { id: 11, subject: "English", topic: "Grammar", prompt: "Choose the correct sentence.", options: ["She go to school.", "She goes to school.", "She going school.", "She gone school."], answer: 1, explanation: "With the third-person singular subject 'she', use 'goes'." },
  { id: 12, subject: "English", topic: "Vocabulary", prompt: "Which word is closest in meaning to 'rapid'?", options: ["Slow", "Quick", "Quiet", "Weak"], answer: 1, explanation: "'Rapid' means fast or quick." },
  { id: 13, subject: "English", topic: "Grammar", prompt: "What is the past tense of 'write'?", options: ["Writed", "Written", "Wrote", "Writing"], answer: 2, explanation: "The simple past tense of write is wrote." },
  { id: 14, subject: "English", topic: "Punctuation", prompt: "Which mark ends a direct question?", options: ["Full stop", "Comma", "Question mark", "Colon"], answer: 2, explanation: "A direct question ends with a question mark." },
  { id: 15, subject: "English", topic: "Parts of speech", prompt: "Which word is an adjective in 'a bright light'?", options: ["A", "Bright", "Light", "The"], answer: 1, explanation: "'Bright' describes the noun 'light'." },
  { id: 16, subject: "English", topic: "Grammar", prompt: "Choose the correct plural of 'child'.", options: ["Childs", "Childes", "Children", "Childrens"], answer: 2, explanation: "The plural form of child is children." },
  { id: 17, subject: "English", topic: "Comprehension", prompt: "A text's main idea is its…", options: ["Central message", "Longest sentence", "Title only", "Last word"], answer: 0, explanation: "The main idea is the central point the text communicates." },
  { id: 18, subject: "English", topic: "Grammar", prompt: "Which is a conjunction?", options: ["Beautiful", "And", "Quickly", "Table"], answer: 1, explanation: "'And' joins words, phrases or clauses." },
  { id: 19, subject: "English", topic: "Vocabulary", prompt: "What is the opposite of 'ancient'?", options: ["Old", "Historic", "Modern", "Past"], answer: 2, explanation: "Modern is the opposite of ancient." },
  { id: 20, subject: "English", topic: "Writing", prompt: "Which is the best formal greeting for a letter?", options: ["Hey!", "Dear Sir or Madam,", "What's up,", "Yo,"], answer: 1, explanation: "'Dear Sir or Madam,' is a conventional formal greeting." }
];

type Result = { subject: string; score: number; total: number; date: string };
const button = "rounded-xl px-4 py-2.5 text-sm font-semibold transition";
const primary = button + " bg-blue-700 text-white hover:bg-blue-800";
const secondary = button + " border border-slate-200 bg-white text-slate-700 hover:bg-slate-50";

export default function Home() {
  const [view, setView] = useState<"home" | "subjects" | "practice" | "quiz" | "dashboard" | "login">("home");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [quizSubject, setQuizSubject] = useState("Mathematics");
  const [quizItems, setQuizItems] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [complete, setComplete] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("smartschool-user");
      const savedResults = localStorage.getItem("smartschool-results");
      if (savedUser) setUser(savedUser);
      if (savedResults) setResults(JSON.parse(savedResults) as Result[]);
    } catch { setAuthMessage("Saved browser data could not be read."); }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("smartschool-results", JSON.stringify(results));
  }, [results, ready]);

  const filteredSubjects = useMemo(() => subjects.filter(s => (s.name + " " + s.description + " " + s.topics.join(" ")).toLowerCase().includes(query.toLowerCase())), [query]);
  const practiceQuestions = useMemo(() => questions.filter(q => (filter === "All" || q.subject === filter) && (q.prompt + " " + q.topic + " " + q.subject).toLowerCase().includes(query.toLowerCase())), [filter, query]);
  const average = results.length ? Math.round(results.reduce((n, r) => n + r.score / r.total * 100, 0) / results.length) : 0;

  function startQuiz(subject: string) {
    const selectedQuestions = questions.filter(q => q.subject === subject);
    setQuizSubject(subject); setQuizItems(selectedQuestions); setCurrent(0); setSelected(null); setAnswers([]); setComplete(false); setView("quiz");
  }
  function submitAnswer() {
    if (selected === null) return;
    const next = [...answers, selected];
    setAnswers(next);
    if (current === quizItems.length - 1) {
      const score = next.reduce((sum, answer, index) => sum + (answer === quizItems[index].answer ? 1 : 0), 0);
      setResults(old => [{ subject: quizSubject, score, total: quizItems.length, date: new Date().toLocaleDateString() }, ...old].slice(0, 30));
      setComplete(true);
    } else { setCurrent(current + 1); setSelected(null); }
  }
  function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.includes("@") || password.length < 6) { setAuthMessage("Enter a valid email and a password with at least 6 characters."); return; }
    const displayName = email.split("@")[0];
    localStorage.setItem("smartschool-user", displayName);
    setUser(displayName); setAuthMessage("You are signed in on this browser."); setPassword("");
  }
  function signOut() { localStorage.removeItem("smartschool-user"); setUser(""); setAuthMessage("You have signed out."); }

  const nav = [{ id: "home", label: "Home" }, { id: "subjects", label: "Subjects" }, { id: "practice", label: "Practice" }, { id: "quiz", label: "Quiz" }, { id: "dashboard", label: "Dashboard" }, { id: "login", label: user ? "Account" : "Login" }] as const;

  return <main className="min-h-screen">
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <button onClick={() => setView("home")} className="text-xl font-black tracking-tight text-blue-700">Smart<span className="text-slate-900">School</span></button>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-1">{nav.map(item => <button key={item.id} onClick={() => setView(item.id)} className={view === item.id ? "rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-800" : "rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"}>{item.label}</button>)}</nav>
        <span className="hidden text-xs text-slate-500 sm:inline">{user ? "Signed in as " + user : "Student workspace"}</span>
      </div>
    </header>

    <div className="mx-auto max-w-6xl px-5 py-9">
      {view === "home" && <>
        <section className="rounded-3xl bg-gradient-to-r from-blue-900 to-blue-600 px-7 py-12 text-white md:px-10">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-blue-200">Learn • Practise • Improve</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black leading-tight md:text-5xl">Prepare with purpose. <span className="text-blue-200">Make progress every day.</span></h1>
          <p className="mt-4 max-w-xl text-blue-100">A simple learning space for subject materials, exam-style practice, interactive quizzes and revision progress.</p>
          <div className="mt-7 flex flex-wrap gap-3"><button onClick={() => setView("subjects")} className={button + " bg-white text-blue-800"}>Explore subjects</button><button onClick={() => setView("practice")} className={button + " border border-blue-300 text-white"}>Practise questions</button></div>
        </section>
        <section className="mt-7 grid gap-4 sm:grid-cols-3">
          <Stat label="Subjects" value="4" detail="Learning areas" /><Stat label="Practice bank" value="20" detail="Sample questions" /><Stat label="Quiz attempts" value={String(results.length)} detail="Saved on this browser" />
        </section>
        <section className="mt-10"><SectionTitle eyebrow="START REVISING" title="Choose a subject" /><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{subjects.map(s => <SubjectCard key={s.id} subject={s} onOpen={() => setView("subjects")} />)}</div></section>
      </>}

      {view === "subjects" && <>
        <SectionTitle eyebrow="LEARNING LIBRARY" title="Subjects and learning materials" />
        <p className="mt-2 text-slate-600">Choose a subject to explore its topics and short study notes.</p>
        <input aria-label="Search subjects" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search subjects or topics..." className="mt-5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 sm:max-w-md" />
        <div className="mt-5 grid gap-4 sm:grid-cols-2">{filteredSubjects.map(s => <SubjectCard key={s.id} subject={s} onOpen={() => setView("practice")} />)}</div>
        {filteredSubjects.length === 0 && <p className="mt-6 text-slate-500">No subjects match that search.</p>}
        <p className="mt-6 text-xs text-slate-500">Each subject contains three topics. Open the subject route from its card for learning notes.</p>
      </>}

      {view === "practice" && <>
        <SectionTitle eyebrow="QUESTION BANK" title="National examination practice" />
        <p className="mt-2 text-slate-600">Browse the sample questions, filter by subject and search by topic.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row"><input aria-label="Search questions" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search questions or topics..." className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3" /><select aria-label="Filter by subject" value={filter} onChange={e => setFilter(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-4 py-3"><option>All</option><option>Mathematics</option><option>English</option></select></div>
        <div className="mt-5 grid gap-3">{practiceQuestions.map(q => <article key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex flex-wrap justify-between gap-2"><span className="text-xs font-bold uppercase tracking-wide text-blue-700">{q.subject} · {q.topic}</span><span className="text-xs text-slate-400">Practice question {q.id}</span></div><h3 className="mt-2 font-semibold">{q.prompt}</h3><ul className="mt-3 grid gap-1 text-sm text-slate-600 sm:grid-cols-2">{q.options.map((o,i)=><li key={o}>{String.fromCharCode(65+i)}. {o}</li>)}</ul></article>)}</div>
        <p className="mt-4 text-sm text-slate-500">Showing {practiceQuestions.length} questions. Start a quiz to receive automatic marking and feedback.</p>
      </>}

      {view === "quiz" && <>
        <SectionTitle eyebrow="INTERACTIVE ASSESSMENT" title="Quiz and automatic marking" />
        {!quizItems.length && <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6"><p className="text-slate-600">Choose a subject to start a quiz. Each quiz has ten questions.</p><div className="mt-4 flex flex-wrap gap-3">{["Mathematics","English"].map(s=><button key={s} onClick={()=>startQuiz(s)} className={primary}>Start {s}</button>)}</div></div>}
        {quizItems.length > 0 && !complete && <div className="mt-5 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6"><div className="flex justify-between text-sm text-slate-500"><span>{quizSubject}</span><span>Question {current+1} of {quizItems.length}</span></div><div className="mt-3 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-blue-600" style={{width:((current+1)/quizItems.length*100)+"%"}} /></div><h3 className="mt-6 text-xl font-bold">{quizItems[current].prompt}</h3><div className="mt-4 grid gap-2">{quizItems[current].options.map((o,i)=><button key={o} onClick={()=>setSelected(i)} className={selected===i ? "rounded-xl border-2 border-blue-600 bg-blue-50 p-3 text-left font-semibold text-blue-900" : "rounded-xl border border-slate-200 p-3 text-left hover:border-blue-300"}>{String.fromCharCode(65+i)}. {o}</button>)}</div><button disabled={selected===null} onClick={submitAnswer} className={primary+" mt-6 w-full disabled:cursor-not-allowed disabled:opacity-40"}>{current===quizItems.length-1?"Submit quiz":"Next question"}</button></div>}
        {complete && <div className="mt-5 max-w-xl rounded-2xl border border-emerald-200 bg-white p-7"><p className="text-sm font-bold text-emerald-700">QUIZ COMPLETED</p><h3 className="mt-2 text-3xl font-black">{answers.reduce((n,a,i)=>n+(a===quizItems[i].answer?1:0),0)} / {quizItems.length}</h3><p className="mt-2 text-slate-600">Your result has been saved to your dashboard on this browser.</p><div className="mt-5 flex flex-wrap gap-3"><button onClick={()=>startQuiz(quizSubject)} className={primary}>Try again</button><button onClick={()=>setView("dashboard")} className={secondary}>View dashboard</button></div></div>}
      </>}

      {view === "dashboard" && <>
        <SectionTitle eyebrow="YOUR LEARNING" title="Progress dashboard" />
        <p className="mt-2 text-slate-600">Your quiz attempts are stored in this browser using localStorage.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3"><Stat label="Quiz attempts" value={String(results.length)} detail="Completed quizzes" /><Stat label="Average score" value={results.length?average+"%":"—"} detail="Across saved attempts" /><Stat label="Subjects available" value="4" detail="Learning areas" /></div>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold">Recent quiz results</h3>{results.length===0?<p className="mt-3 text-sm text-slate-500">No quiz results yet. Complete a quiz to see your progress here.</p>:<div className="mt-3 divide-y divide-slate-100">{results.map((r,i)=><div key={r.date+"-"+i} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><p className="font-semibold">{r.subject}</p><p className="text-xs text-slate-500">{r.date}</p></div><span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-bold text-blue-800">{r.score}/{r.total} · {Math.round(r.score/r.total*100)}%</span></div>)}</div>}</div>
      </>}

      {view === "login" && <div className="mx-auto max-w-lg"><SectionTitle eyebrow="STUDENT ACCOUNT" title={user?"Your account":"Login or register"} /><div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6">{user?<><p className="text-slate-700">Signed in locally as <strong>{user}</strong>.</p><p className="mt-2 text-sm text-slate-500">This demonstration account is saved only in this browser. It is not connected to a secure server.</p><button onClick={signOut} className={secondary+" mt-5"}>Sign out</button></>:<form onSubmit={authenticate} className="space-y-4"><p className="text-sm text-slate-600">Enter an email and a password of at least six characters to create a local demo session.</p><label className="block text-sm font-semibold">Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal" placeholder="student@example.com" /></label><label className="block text-sm font-semibold">Password<input required minLength={6} type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-3 font-normal" placeholder="At least 6 characters" /></label><button className={primary+" w-full"} type="submit">Login / Register</button></form>}{authMessage&&<p role="status" className="mt-4 text-sm text-blue-700">{authMessage}</p>}</div></div>}
      <footer className="mt-14 border-t border-slate-200 py-6 text-center text-xs text-slate-400">Smart School Learning & National Examination Revision Platform · Educational prototype</footer>
    </div>
  </main>;
}

function SectionTitle({eyebrow,title}:{eyebrow:string;title:string}) { return <div><p className="text-xs font-bold tracking-[.18em] text-blue-700">{eyebrow}</p><h2 className="mt-2 text-3xl font-black text-slate-900">{title}</h2></div>; }
function Stat({label,value,detail}:{label:string;value:string;detail:string}) { return <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-3xl font-black">{value}</p><p className="mt-1 text-xs text-slate-400">{detail}</p></div>; }
function SubjectCard({subject,onOpen}:{subject:Subject;onOpen:()=>void}) { return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start justify-between gap-2"><h3 className="text-lg font-bold">{subject.name}</h3><span className="rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-600">{subject.topics.length} topics</span></div><p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{subject.description}</p><ul className="mt-3 space-y-1 text-xs text-slate-500">{subject.topics.map(t=><li key={t}>• {t}</li>)}</ul><Link href={"/subjects/"+subject.id} className="mt-4 inline-block text-sm font-bold text-blue-700 hover:underline">Open learning materials →</Link><button onClick={onOpen} className="ml-4 mt-4 text-sm font-semibold text-slate-500 hover:text-blue-700">Practice</button></article>; }
