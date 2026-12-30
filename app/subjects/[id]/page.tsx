import Link from "next/link";
import { notFound } from "next/navigation";

const content: Record<string, {name:string;description:string;topics:{title:string;notes:string[]}[]}> = {
  mathematics: {name:"Mathematics",description:"Review core mathematical ideas and practise applying them.",topics:[
    {title:"Algebra and equations",notes:["An algebraic expression combines numbers, variables and operations.","Collect like terms before simplifying an expression.","To solve an equation, perform the same operation on both sides to keep it balanced."]},
    {title:"Geometry and angles",notes:["Angles on a straight line add up to 180 degrees.","Angles around a point add up to 360 degrees.","The area of a rectangle is length multiplied by width."]},
    {title:"Statistics and probability",notes:["The mean is the sum of values divided by the number of values.","The median is the middle value after sorting the data.","Probability ranges from 0 (impossible) to 1 (certain)."]}
  ]},
  english: {name:"English",description:"Develop clear reading, writing and language skills.",topics:[
    {title:"Reading comprehension",notes:["Read the passage carefully before answering questions.","Identify the main idea and supporting details.","Use evidence from the passage to support an answer."]},
    {title:"Grammar and vocabulary",notes:["A noun names a person, place, thing or idea.","A verb expresses an action or state.","Choose vocabulary that makes the intended meaning clear and precise."]},
    {title:"Writing skills",notes:["Plan the purpose and audience before writing.","Organise ideas into paragraphs with clear topic sentences.","Proofread for grammar, spelling and punctuation."]}
  ]},
  physics: {name:"Physics",description:"Connect scientific principles to everyday systems.",topics:[
    {title:"Laws of motion",notes:["Newton's first law describes inertia.","The resultant force equals mass multiplied by acceleration: F = ma.","For every action there is an equal and opposite reaction."]},
    {title:"Work, energy and power",notes:["Work is done when a force causes displacement in its direction.","Kinetic energy depends on mass and speed.","Power is the rate of doing work or transferring energy."]},
    {title:"Electric circuits",notes:["Current is the rate of flow of electric charge.","In a series circuit, the current is the same through each component.","Use appropriate safety precautions when working with electrical systems."]}
  ]},
  "computer-science": {name:"Computer Science",description:"Explore programming, data and connected computer systems.",topics:[
    {title:"Programming fundamentals",notes:["A variable stores a value that a program can use.","A conditional statement selects actions based on a condition.","A loop repeats a block of instructions."]},
    {title:"Data and algorithms",notes:["An algorithm is a finite sequence of steps for solving a problem.","A data structure organises information for efficient use.","Testing helps identify errors and confirm expected behaviour."]},
    {title:"Computer networks",notes:["A network connects devices so they can communicate.","An IP address identifies a device interface on a network.","Use strong authentication and safe practices to protect data."]}
  ]}
};

export default function SubjectPage({params}:{params:{id:string}}) {
 const subject=content[params.id]; if(!subject) notFound();
 return <main className="min-h-screen bg-slate-50"><header className="border-b bg-white"><div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4"><Link href="/" className="font-black text-blue-700">SmartSchool</Link><Link href="/#subjects" className="text-sm font-semibold text-slate-600 hover:text-blue-700">Back to subjects</Link></div></header><div className="mx-auto max-w-4xl px-5 py-10"><p className="text-xs font-bold tracking-widest text-blue-700">SUBJECT LEARNING MATERIAL</p><h1 className="mt-2 text-4xl font-black">{subject.name}</h1><p className="mt-3 text-slate-600">{subject.description}</p><div className="mt-8 space-y-4">{subject.topics.map((topic,i)=><section key={topic.title} className="rounded-2xl border border-slate-200 bg-white p-6"><p className="text-xs font-bold text-blue-700">TOPIC {i+1}</p><h2 className="mt-1 text-xl font-bold">{topic.title}</h2><ul className="mt-4 space-y-3">{topic.notes.map(note=><li key={note} className="flex gap-3 text-sm leading-6 text-slate-600"><span className="font-bold text-blue-600">•</span>{note}</li>)}</ul></section>)}</div><Link href="/#practice" className="mt-7 inline-block rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white">Go to practice</Link></div></main>;
}
