# Smart School Revision Platform — Technical Notes

## 1. Project purpose
The platform gives learners a single place to browse learning materials, practise exam-style questions, complete automatically marked quizzes and review their progress.

## 2. Technology
React components provide the user interface. Next.js App Router provides the homepage and dynamic subject routes. TypeScript describes the data structures and helps detect type errors. Tailwind CSS supplies responsive styling. Browser localStorage stores demo user identity and quiz results between page refreshes.

## 3. Main implementation
The homepage contains reusable title, statistic and subject-card components. State hooks manage the current view, search terms, filters, quiz selection and results. Effects load saved results on the client and persist new results. The dynamic route \`/subjects/[id]\` selects the relevant subject material from a local data object. Lists use stable keys.

## 4. Features
The app includes navigation, subject browsing, three topics per subject, a question bank with ten Mathematics and ten English questions, subject filtering, text search, interactive quizzes, automatic score calculation, a progress dashboard and a validated local demo login form.

## 5. Testing
The developer should execute the manual test checklist in the README and capture genuine screenshots of the running application. Record actual outcomes and any defects here; do not mark a test as passed until it has been performed. Test at desktop and mobile widths.

## 6. Limitations and future work
The content is sample learning material and is not an official national examination bank. Demo login is not secure authentication. localStorage is limited to one browser and one device. Future improvements include a secure database and authentication service, teacher-managed content, a larger curriculum-reviewed question bank, accessibility testing and automated tests.

## 7. Conclusion
The prototype demonstrates core React state, props, event handling, conditional rendering, list rendering, browser persistence and Next.js dynamic routing. Its behaviour and limitations should be demonstrated honestly during assessment.
