/** Example questions, written for this site. They are not student projects. Text in braces is what the mentor crosses out. */
export interface Topic { id: string; name: string; drafts: { text: string; note: string }[] }
export const topics: Topic[] = [
  { id: 'sleep', name: 'Sleep', drafts: [
    { text: 'Does sleep affect {memory}?', note: 'Whose memory? What kind?' },
    { text: 'Do {tired} teenagers remember fewer words?', note: 'How tired? Give me a number.' },
    { text: 'Do teenagers who sleep under seven hours remember fewer words the next day?', note: 'Good. Now search for studies.' } ] },
  { id: 'water', name: 'Tap water', drafts: [
    { text: 'Is our water {clean}?', note: 'Clean of what?' },
    { text: 'Is there {a lot of} lead in our tap water?', note: 'A lot, compared with when?' },
    { text: 'Did the lead in our town’s water reports fall after the old pipes were replaced?', note: 'Good. Find the reports.' } ] },
  { id: 'care', name: 'Health care', drafts: [
    { text: 'Why is maternity care {unfair}?', note: 'Unfair for whom, and where?' },
    { text: 'Do rural mothers get {worse} care?', note: 'What could you count?' },
    { text: 'Do mothers who live far from a hospital have fewer checkups before birth?', note: 'Good. Who collects that data?' } ] },
  { id: 'germs', name: 'Bacteria', drafts: [
    { text: 'How do you {kill} bacteria?', note: 'Which bacteria? Living where?' },
    { text: 'What {works} against biofilms?', note: 'Works how? Name a method.' },
    { text: 'Which enzymes have broken down biofilms in published lab studies?', note: 'Good. That is a review paper.' } ] },
];
