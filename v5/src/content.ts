/** Every fact comes from Project MARS's own published pages. */
export const links = {
  official: 'https://projectmars.squarespace.com/',
  apply: 'https://projectmars.squarespace.com/services',
  mentor: 'https://projectmars.squarespace.com/services',
  chapter: 'https://projectmars.squarespace.com/start-a-chapter',
  rules: 'https://www.societyforscience.org/isef/international-rules/rules-for-all-projects/',
  email: 'mailto:med.assoc.research.science@gmail.com',
} as const;
export const programs = [
  ['Introduction to Research', 'New to this? Learn to read papers, look at data and ask a question you can study.'],
  ['Science Fair', 'Build an experiment or a computer project and practice presenting it to judges.'],
  ['High School Journal Research', 'Write a paper and get it ready to submit. Journals decide what they publish.'],
] as const;
export const steps = [
  ['Apply', 'Say what you’re curious about.'],
  ['Get matched', 'If you’re accepted, you’re paired with a mentor.'],
  ['Meet online', 'One-on-one, or in a small group.'],
  ['Finish', 'Fair and journal projects take about 6 to 8 weeks, at your own pace.'],
] as const;
