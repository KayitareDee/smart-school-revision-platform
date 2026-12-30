# Smart School Learning and National Examination Revision Platform

A responsive student revision prototype built with React, Next.js App Router, TypeScript and Tailwind CSS.

## Features
- Responsive homepage and persistent navigation between Home, Subjects, Practice, Quiz, Dashboard and Login.
- Four subjects, each with a dynamic subject route and three learning topics.
- Searchable subject library and searchable/filterable examination-style practice bank.
- Twenty sample practice questions across Mathematics and English (ten per subject).
- Interactive multiple-choice quizzes with automatic marking and feedback.
- Dashboard with quiz history and average score.
- Browser localStorage for demo account identity and quiz results.
- Controlled login/registration form with basic validation.

## Run locally
\`\`\`bash
npm install
npm run dev
\`\`\`
Open http://localhost:3000.

## Project structure
- \`app/page.tsx\`: main interface, navigation, search, quiz logic, authentication demo and dashboard.
- \`app/subjects/[id]/page.tsx\`: dynamic subject learning-material route.
- \`app/layout.tsx\`: root layout and metadata.
- \`app/globals.css\`: global styles and Tailwind directives.

## Data and security limitations
This is an educational prototype. The questions and learning notes are sample content, not an official national examination question bank. The login form creates a local browser demonstration session only; it does not authenticate against a server and must not be used for real accounts or sensitive information. Quiz history and demo identity are stored in localStorage and can be cleared by the browser user. A production deployment would require a secure backend, password hashing, access controls, privacy protections and a reviewed curriculum-aligned question bank.

## Manual test checklist
1. Open the homepage and use each navigation item.
2. Search for a subject and verify that matching cards appear.
3. Open each subject card and confirm three topics are displayed.
4. Filter practice questions by Mathematics and English and search by topic.
5. Complete a quiz and check that the score is calculated.
6. Open Dashboard and confirm the quiz result is listed.
7. Refresh the browser and confirm the result remains.
8. Submit invalid login details and confirm validation feedback; submit valid demo details and confirm the local session.
9. Check the layout at desktop and narrow/mobile widths.

## Author
KayitareDee
