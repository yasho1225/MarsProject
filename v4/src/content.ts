/** Every fact here comes from Project MARS's own published pages. Wording marked "reported" is theirs, not verified. */
export const links = {
  official: 'https://projectmars.squarespace.com/',
  apply: 'https://projectmars.squarespace.com/services',
  mentor: 'https://projectmars.squarespace.com/services',
  chapter: 'https://projectmars.squarespace.com/start-a-chapter',
  rules: 'https://www.societyforscience.org/isef/international-rules/rules-for-all-projects/',
  email: 'med.assoc.research.science@gmail.com',
} as const;

export const programs = [
  { name: 'Introduction to Research', text: 'Turn something you’re curious about into a question you can study. You’ll read papers, look at data and learn to do research ethically, then leave with a plan.' },
  { name: 'Science Fair', text: 'Build an experiment or a computer-based project, chart your results and practice presenting to judges. Takes about 6 to 8 weeks, at your own pace.' },
  { name: 'High School Journal Research', text: 'Write up your work the way scientists do and get a paper ready to submit, in about 6 to 8 weeks. The journal decides whether to publish it, so that part isn’t guaranteed.' },
];

export const questions: [string, string][] = [
  ['Do I need research experience?', 'No. You can apply without any.'],
  ['Does it cost anything?', 'That covers your one-on-one sessions. Fairs and journals may charge their own fees, so ask first.'],
  ['Is it really all online?', 'Yes. You and your mentor meet virtually.'],
  ['Who are the mentors?', 'Students who have done research themselves. You can name a mentor you’d like, and Project MARS makes the match based on who is available.'],
  ['What is a research pod?', 'A small group with similar interests working on one project together, often by reviewing published studies or existing data.'],
  ['What if my project involves people, animals or hazardous materials?', 'Get the required approvals and adult supervision before you begin. Mentorship is educational. It isn’t medical advice or permission to run a study.'],
];
