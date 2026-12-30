"use client";

export default function Error({reset}:{error:Error & {digest?:string};reset:()=>void}) { return <main className="mx-auto max-w-2xl px-5 py-16"><h2 className="text-2xl font-bold">Something went wrong.</h2><p className="mt-2 text-slate-600">The page could not be displayed. Please try again.</p><button onClick={()=>reset()} className="mt-5 rounded-xl bg-blue-700 px-4 py-2 text-white">Try again</button></main>; }
