// Every fact here comes from the official Project MARS site and its application forms (read 23 to 25 December 2026).
const form = (id: string) => `https://docs.google.com/forms/d/e/${id}/viewform`;
export const email = 'med.assoc.research.science@gmail.com';
export const links = {
  student: form('1FAIpQLScg_24mhhUQUErXQmWX2_bS4yf56eLhugYZ_lTrLzNLHwO4vg'),
  mentor: form('1FAIpQLSfD_J9ztaExkVHoC-wOjoe6PBdG1pZkQZ8cDFxmQWGeTwS9iw'),
  chapter: form('1FAIpQLScXwOl2Kcri_By_tqvePYkEMwpG2jvj3US2NzTKxDUQNVLDGw'),
  ambassador: 'https://docs.google.com/forms/d/1qy2s4TU5cjGS1uD12VRSmYfDVK3UsDu68ttJ9KdrTmw/viewform',
  blog: 'https://144234.github.io/Project-Mars-Blog/',
  instagram: 'https://www.instagram.com/project_mars09/',
  email: `mailto:${email}`
};

export const steps = [
  ['Fill in the student form', 'Your grade, what interests you and when you’re free. You can name the mentor you’d like.'],
  ['Watch your email', 'We write to connect you with a mentor.'],
  ['Reply within 48 hours', 'After that, your place goes to someone else.'],
  ['Set a time and start', 'You and your mentor plan your sessions and begin.']
];

export const mentors = [
  { name: 'Sarah', field: 'Regenerative medicine, computational biology, neuroscience', body: 'Reviewed organoid research on Alzheimer’s, diabetes and cancer with a PhD student, then studied mitochondrial genetics in worms at UC Santa Barbara.' },
  { name: 'Fiza', field: 'Psychology, cognitive neuroscience, comparative neurobiology', body: 'Ran a lab study of Lactobacillus as a treatment for lupus. Now compares primate and human brains using neural networks.' },
  { name: 'Razan', field: 'Quantum physics, public policy, history', body: 'Studied trapped-ion quantum computing at Washington University in St. Louis and interned with the US Commission on Civil Rights.' },
  { name: 'Kateryna', field: 'Oncology, radiation oncology', body: 'Completed a clinical internship in radiation oncology, including treatment planning. Has one published oncology paper.' },
  { name: 'Meron', field: 'Neuroscience, public health', body: 'A junior at Tulane University. Shadowed PhD students researching Alzheimer’s and learned PCR, Western blots and RNA sequencing.' },
  { name: 'Ariana', field: 'Clinical, cognitive and developmental neuroscience', body: 'Studies medical neuroscience and psychology independently, and took part in UCLA’s high school Neuroscience Grand Rounds.' },
  { name: 'Aneesa', field: 'Health disparities, maternal health, biomedical engineering', body: 'Works on the disparities pregnant Black women face in the US, and on access to care and medical devices in rural areas.' },
  { name: 'Iccha', field: 'Molecular biology, microbiology, genetics', body: 'Won a regional science fair with a project on breaking up bacterial biofilms. Now engineers proteins aimed at pulmonary fibrosis.' },
  { name: 'Zarreen', field: 'Environmental chemistry, immunology', body: 'Tested a low-cost composite for pulling lead and chromium out of polluted water, and compared it with ordinary biochar.' }
];

export const programs = [
  { id: 'intro', layer: 'The peel', name: 'Introduction to Research', short: 'Introduction', cue: 'You’ve never done research.', body: 'Learn how research works by building a first project of your own in science, public health or medicine.', time: 'Ask when you apply', end: 'A first research project' },
  { id: 'fair', layer: 'The fruit', name: 'Science Fair', short: 'Science Fair', cue: 'You have an idea to test.', body: 'Take it to a local or state science fair, in a lab or on a computer. Your mentor works with you from the plan to the display board.', time: '6 to 8 weeks, or your own pace', end: 'A paper, an abstract and an online talk' },
  { id: 'journal', layer: 'The core', name: 'High School Journals', short: 'Journals', cue: 'You have findings to write up.', body: 'Turn research into a paper and get it ready for a high school science journal. The journal decides what it publishes, so a place isn’t guaranteed.', time: '6 to 8 weeks, adjustable', end: 'A manuscript ready to submit' }
];

export const roles = [
  { say: 'You’ve done research.', name: 'Mentor a student', body: 'High schoolers, undergraduates, graduate students and professors can all apply. Each student or small group takes about two hours a month.', href: links.mentor },
  { say: 'Your school needs this.', name: 'Start a chapter', body: 'Recruit students and mentors, form research groups and run local events. After you apply, you get a guide by email.', href: links.chapter },
  { say: 'You know lots of people.', name: 'Become an ambassador', body: 'For high schoolers who want to spread the word, host events and help other students get started.', href: links.ambassador }
];

export const team = [
  ['Sarah V.', 'Founder and CEO'], ['Henry N.', 'Academics'], ['MarcAnthony A.', 'Ambassadors'], ['Anushka P.', 'Blog and content'],
  ['Manha S.', 'Operations'], ['Anay S.', 'Growth and outreach'], ['Sehar S.', 'Social media'], ['Alejandra M.', 'Title 1 schools']
];

export const faqs = [
  ['Is it really free?', 'Yes, one-on-one mentoring is free. If you’d rather join a small research group, ask how it works when you apply.'],
  ['What can I research?', 'Current focus areas are health equity, biotechnology and health sciences. Other scientific interests are welcome too.'],
  ['Can I choose my mentor?', 'You can name one on the form. If that mentor is full, you may be offered someone else, or you can choose to wait.'],
  ['What is a research pod?', 'A small group of students with similar interests who work on one project together, usually a literature review or an analysis of existing data.'],
  ['Will my work be published?', 'It can be. Strong work may appear in the Project MARS online journal, or you can submit to an outside high school journal, which makes its own decision.'],
  ['Does it count as volunteering?', 'Yes. Project MARS documents volunteer hours for participants.'],
  ['Is Project MARS part of a school?', 'No. It’s an independent 501(c)(3) nonprofit.'],
  ['What about safety and approval?', 'Mentoring is educational. It isn’t medical advice or permission to run a study. Work with people, animals, private data or hazardous materials needs the right approvals and supervision first.']
];
