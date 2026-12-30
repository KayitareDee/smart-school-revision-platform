import Link from "next/link";

export type SubjectCardData = { id: string; name: string; description: string; topics: string[]; color: string };

export default function SubjectCard({subject,onOpen}:{subject:SubjectCardData;onOpen:()=>void}) {
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between gap-2"><h3 className="text-lg font-bold">{subject.name}</h3><span className="rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-600">{subject.topics.length} topics</span></div>
    <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{subject.description}</p>
    <ul className="mt-3 space-y-1 text-xs text-slate-500">{subject.topics.map(t=><li key={t}>• {t}</li>)}</ul>
    <Link href={"/subjects/"+subject.id} className="mt-4 inline-block text-sm font-bold text-blue-700 hover:underline">Open learning materials →</Link>
    <button onClick={onOpen} className="ml-4 mt-4 text-sm font-semibold text-slate-500 hover:text-blue-700">Practice</button>
  </article>;
}
