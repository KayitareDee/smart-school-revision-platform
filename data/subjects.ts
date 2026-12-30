export type Subject = { id: string; name: string; description: string; topics: string[]; color: string };

export const subjects: Subject[] = [
  { id: "mathematics", name: "Mathematics", description: "Build confidence in number, algebra and geometry.", topics: ["Algebra and equations", "Geometry and angles", "Statistics and probability"], color: "blue" },
  { id: "english", name: "English", description: "Practise comprehension, grammar and writing.", topics: ["Reading comprehension", "Grammar and vocabulary", "Writing skills"], color: "emerald" },
  { id: "physics", name: "Physics", description: "Understand forces, energy and electricity.", topics: ["Laws of motion", "Work, energy and power", "Electric circuits"], color: "violet" },
  { id: "computer-science", name: "Computer Science", description: "Revise programming and computer systems.", topics: ["Programming fundamentals", "Data and algorithms", "Computer networks"], color: "amber" }
];
