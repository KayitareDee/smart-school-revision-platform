"use client";

import { useMemo, useState } from "react";

const subjects = [
  { name: "Mathematics", detail: "Algebra, geometry and past-paper practice", progress: 72, color: "bg-blue-500" },
  { name: "English", detail: "Reading, writing and language skills", progress: 48, color: "bg-emerald-500" },
  { name: "Physics", detail: "Mechanics, electricity and experiments", progress: 35, color: "bg-violet-500" },
  { name: "Computer Science", detail: "Programming and digital systems", progress: 61, color: "bg-amber-500" }
];

const tasks = [
  { time: "08:00", title: "Mathematics — Algebra quiz", type: "Quiz" },
  { time: "10:30", title: "Physics — Laws of motion", type: "Reading" },
  { time: "14:00", title: "English — Comprehension practice", type: "Practice" }
];

const questions = [
  { question: "Solve: 3x + 5 = 20. What is x?", options: ["3", "5", "7", "15"], answer: 1, explanation: "Subtract 5 from both sides to get 3x = 15, then divide by 3." },
  { question: "What is the value of the angle in a straight line?", options: ["90°", "180°", "270°", "360°"], answer: 1, explanation: "Angles on a straight line add up to 180°." },
  { question: "Which of these is a prime number?", options: ["9", "15", "17", "21"], answer: 2, explanation: "17 has exactly two positive factors: 1 and 17." },
  { question: "What is the area of a rectangle with length 8 cm and width 3 cm?", options: ["11 cm²", "22 cm²", "24 cm²", "48 cm²"], answer: 2, explanation: "Area = length × width = 8 × 3 = 24 cm²." },
  { question: "What is 25% of 80?", options: ["10", "15", "20", "25"], answer: 2, explanation: "25% is one quarter, and 80 ÷ 4 = 20." }
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const score = useMemo(
    () => answers.reduce((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0),
    [answers]
  );

  function chooseAnswer(index: number) {
    if (selected !== null) return;
    setSelected(index);
  }

  function nextQuestion() {
    if (selected === null) return;
    const nextAnswers = [...answers, selected];
    setAnswers(nextAnswers);
    if (questionIndex === questions.length - 1) {
      setFinished(true);
    } else {
      setQuestionIndex(questionIndex + 1);
      setSelected(null);
    }
  }

  function restartQuiz() {
    setStarted(false);
    setQuestionIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  }

  const question = questions[questionIndex];

  return (
    <main className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-extrabold tracking-tight text-blue-700">Smart<span className="text-slate-800">School</span></a>
          <nav className="hidden gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#subjects" className="hover:text-blue-700">My subjects</a>
            <a href="#schedule" className="hover:text-blue-700">Study plan</a>
            <a href="#practice" className="hover:text-blue-700">Practice</a>
          </nav>
          <div className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">Student workspace</div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-800 to-blue-600 px-8 py-10 text-white shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Your learning space</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight md:text-4xl">Small steps today. <span className="text-blue-200">Big results tomorrow.</span></h1>
          <p className="mt-3 max-w-xl text-blue-100">Keep your subjects organised, practise exam questions and follow your revision progress in one place.</p>
          <a href="#subjects" className="mt-7 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-800 shadow hover:bg-blue-50">Continue learning</a>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Subjects enrolled</p><p className="mt-2 text-3xl font-bold">04</p><p className="mt-1 text-xs text-slate-400">Your learning areas</p></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Revision sessions</p><p className="mt-2 text-3xl font-bold">12</p><p className="mt-1 text-xs text-slate-400">Sample dashboard data</p></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">Weekly target</p><p className="mt-2 text-3xl font-bold">6 <span className="text-base font-medium text-slate-400">hours</span></p><p className="mt-1 text-xs text-slate-400">Set a consistent routine</p></div>
        </section>

        <section id="subjects" className="mt-10">
          <div className="mb-5 flex items-end justify-between"><div><p className="text-sm font-semibold text-blue-700">YOUR CLASSROOM</p><h2 className="mt-1 text-2xl font-bold">Pick up where you left off</h2></div><span className="text-sm text-slate-500">Demo content</span></div>
          <div className="grid gap-4 md:grid-cols-2">
            {subjects.map((subject) => <article key={subject.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between"><div><h3 className="font-bold">{subject.name}</h3><p className="mt-1 text-sm text-slate-500">{subject.detail}</p></div><span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{subject.progress}%</span></div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${subject.color}`} style={{ width: subject.progress + "%" }} /></div>
              <a href="#practice" className="mt-4 inline-block text-sm font-semibold text-blue-700 hover:underline">Open subject →</a>
            </article>)}
          </div>
        </section>

        <section id="schedule" className="mt-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-blue-700">STUDY PLAN</p><h2 className="mt-1 text-xl font-bold">Today's revision</h2>
            <div className="mt-5 divide-y divide-slate-100">{tasks.map((task) => <div key={task.time} className="flex items-center gap-4 py-4"><span className="w-14 text-sm font-bold text-slate-500">{task.time}</span><div className="h-9 w-1 rounded-full bg-blue-500" /><div className="flex-1"><p className="text-sm font-semibold">{task.title}</p><p className="mt-1 text-xs text-slate-400">{task.type}</p></div><span className="text-xs text-emerald-600">Planned</span></div>)}</div>
          </div>
          <div id="practice" className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
            <p className="text-sm font-semibold text-blue-700">EXAM PREPARATION</p><h2 className="mt-1 text-xl font-bold">Ready to practise?</h2><p className="mt-3 text-sm leading-6 text-slate-600">Build confidence with topic-based quizzes and national examination-style questions.</p>
            <div className="mt-5 rounded-xl bg-white p-4">
              {!started ? <>
                <p className="text-sm font-semibold">Mathematics quick practice</p><p className="mt-1 text-xs text-slate-500">5 questions · Multiple choice · Instant feedback</p>
                <button onClick={() => setStarted(true)} className="mt-4 w-full rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white hover:bg-blue-800">Start sample quiz</button>
              </> : finished ? <>
                <p className="text-sm font-bold text-slate-900">Quiz completed!</p>
                <p className="mt-2 text-3xl font-extrabold text-blue-700">{score} / {questions.length}</p>
                <p className="mt-1 text-sm text-slate-600">You answered {Math.round((score / questions.length) * 100)}% correctly.</p>
                <p className="mt-3 text-xs text-slate-500">Review the explanations by restarting the quiz and selecting each answer.</p>
                <button onClick={restartQuiz} className="mt-4 w-full rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white hover:bg-blue-800">Try again</button>
              </> : <>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500"><span>Question {questionIndex + 1} of {questions.length}</span><span>{Math.round((questionIndex / questions.length) * 100)}% complete</span></div>
                <div className="mt-2 h-1.5 rounded-full bg-slate-100"><div className="h-1.5 rounded-full bg-blue-600" style={{ width: ((questionIndex + 1) / questions.length * 100) + "%" }} /></div>
                <p className="mt-4 text-sm font-bold text-slate-900">{question.question}</p>
                <div className="mt-3 space-y-2">{question.options.map((option, index) => {
                  const isCorrect = selected !== null && index === question.answer;
                  const isWrong = selected === index && index !== question.answer;
                  return <button key={option} onClick={() => chooseAnswer(index)} disabled={selected !== null} className={`w-full rounded-lg border px-3 py-2 text-left text-sm transition ${isCorrect ? "border-emerald-500 bg-emerald-50 text-emerald-800" : isWrong ? "border-red-400 bg-red-50 text-red-700" : "border-slate-200 bg-white text-slate-700 hover:border-blue-400"}`}>{option}</button>;
                })}</div>
                {selected !== null && <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">{selected === question.answer ? "Correct! " : "Not quite. "}{question.explanation}</p>}
                <button onClick={nextQuestion} disabled={selected === null} className="mt-4 w-full rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300">{questionIndex === questions.length - 1 ? "See my result" : "Next question"}</button>
              </>}
            </div>
            <p className="mt-3 text-xs text-slate-500">Sample questions for demonstration; connect a curriculum-aligned question bank for real exam preparation.</p>
          </div>
        </section>
        <footer className="mt-12 border-t border-slate-200 py-6 text-center text-xs text-slate-400">Smart School Learning & National Examination Revision Platform · Student prototype</footer>
      </div>
    </main>
  );
}
