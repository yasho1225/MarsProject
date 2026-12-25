// Facts come from the official Project MARS site and its application forms, read in December 2026.
const form = (id: string) => `https://docs.google.com/forms/d/e/${id}/viewform`;

export const links = {
  student: form('1FAIpQLScg_24mhhUQUErXQmWX2_bS4yf56eLhugYZ_lTrLzNLHwO4vg'),
  mentor: form('1FAIpQLSfD_J9ztaExkVHoC-wOjoe6PBdG1pZkQZ8cDFxmQWGeTwS9iw'),
  chapter: form('1FAIpQLScXwOl2Kcri_By_tqvePYkEMwpG2jvj3US2NzTKxDUQNVLDGw'),
  ambassador: 'https://docs.google.com/forms/d/1qy2s4TU5cjGS1uD12VRSmYfDVK3UsDu68ttJ9KdrTmw/viewform',
  blog: 'https://144234.github.io/Project-Mars-Blog/',
  instagram: 'https://www.instagram.com/project_mars09/',
  rules: 'https://www.societyforscience.org/isef/international-rules/rules-for-all-projects/',
  email: 'mailto:med.assoc.research.science@gmail.com'
};
export const email = 'med.assoc.research.science@gmail.com';

export type PageId = 'home' | 'programs' | 'mentors' | 'involved' | 'questions' | 'privacy';
export const files: Record<PageId, string> = {
  home: 'index.html', programs: 'programs.html', mentors: 'mentors.html',
  involved: 'get-involved.html', questions: 'questions.html', privacy: 'privacy.html'
};
export const nav: [PageId, string][] = [
  ['programs', 'Programs'], ['mentors', 'Mentors'], ['involved', 'Get involved'], ['questions', 'Questions']
];

export interface Program { id: string; name: string; when: string; what: string; finish: string; length: string; topics: string }
export const programs: Program[] = [
  {
    id: 'intro', name: 'Introduction to Research', when: 'You’ve never done research before.',
    what: 'Learn how to turn a question into a project, read scientific papers and choose a method.',
    finish: 'The skills to start research of your own', length: 'Ask when you apply',
    topics: 'Research questions, study design, methods, data analysis, literature reviews and research ethics.'
  },
  {
    id: 'fair', name: 'Science Fair', when: 'You have an idea you want to test.',
    what: 'Plan a lab-based or computational project, run it, and get ready to present it to judges.',
    finish: 'An abstract, a paper and an online symposium talk', length: '6 to 8 weeks, or at your own pace',
    topics: 'Project design, experiments, showing data, scientific writing and presenting. There’s extra feedback if you advance to a state or international fair.'
  },
  {
    id: 'journal', name: 'High School Journals', when: 'You want to write up research and submit it.',
    what: 'Develop a question, write the manuscript and learn how peer review works.',
    finish: 'A manuscript ready to submit', length: '6 to 8 weeks, adjustable',
    topics: 'Manuscript writing, peer review, replying to reviewers, data integrity and avoiding plagiarism. The journal decides what it publishes, so publication isn’t guaranteed.'
  }
];

export const weeks: Record<'fair' | 'journal', { n: string; title: string; body: string }[]> = {
  fair: [
    { n: '1', title: 'Choose a project', body: 'Brainstorm with your mentor and settle on one idea.' },
    { n: '2', title: 'Read and plan', body: 'Draft the background and introduction, and fill out the fair’s forms.' },
    { n: '3', title: 'Design the experiment', body: 'Work out the method and start collecting data.' },
    { n: '4', title: 'Collect data', body: 'Fix what isn’t working and decide which graphs show it best.' },
    { n: '5', title: 'Write it up', body: 'Write the results and discussion.' },
    { n: '6', title: 'Edit', body: 'Get feedback, then finish the abstract and paper.' },
    { n: '7', title: 'Practice, if you’re presenting', body: 'Optional, and it can run into week 8. Get help with your display, do practice runs and prepare for judging.' }
  ],
  journal: [
    { n: '1', title: 'See how papers work', body: 'Take apart published papers and learn how they’re structured.' },
    { n: '2', title: 'Write a proposal', body: 'Set your question, variables and controls, then draft an outline.' },
    { n: '3', title: 'Gather data', body: 'Collect and manage data, run basic statistics and make figures.' },
    { n: '4', title: 'Write the manuscript', body: 'Turn the outline into a full draft.' },
    { n: '5', title: 'Revise', body: 'Edit, and take part in a peer review workshop.' },
    { n: '6', title: 'Submit', body: 'Send it to a journal and learn what reviewers do with it.' },
    { n: '7', title: 'Present', body: 'Optional. Practice presenting your work and meeting other researchers.' }
  ]
};

export type Field = 'brain' | 'medicine' | 'health' | 'physical';
export const fields: [Field, string][] = [
  ['brain', 'Brain and mind'], ['medicine', 'Medicine'], ['health', 'Public health'], ['physical', 'Physics and chemistry']
];
export interface Mentor { name: string; field: string; tags: Field[]; line?: string; body: string }
export const mentors: Mentor[] = [
  { name: 'Sarah', tags: ['medicine', 'brain'], field: 'Regenerative medicine, computational biology, neuroscience', line: 'studied mitochondrial genetics in worms', body: 'Wrote a review of organoids in Alzheimer’s disease, diabetes and cancer with a PhD student, then studied mitochondrial genetics in C. elegans worms at UC Santa Barbara.' },
  { name: 'Fiza', tags: ['brain'], field: 'Psychology, cognitive neuroscience, comparative neurobiology', line: 'compares primate brains with human ones', body: 'Ran a wet-lab study of Lactobacillus as a treatment for lupus. Now compares primate and human brains using computational neural networks.' },
  { name: 'Razan', tags: ['physical', 'health'], field: 'Quantum physics, public policy, history', line: 'studied trapped-ion quantum computing', body: 'Studied trapped-ion quantum computing at Washington University in St. Louis, and interned with the US Commission on Civil Rights.' },
  { name: 'Kateryna', tags: ['medicine'], field: 'Oncology, radiation oncology', body: 'Completed a clinical internship in radiation oncology, including treatment planning. Has one published oncology paper and a review in preparation.' },
  { name: 'Meron', tags: ['brain', 'health'], field: 'Neuroscience, public health', body: 'A junior at Tulane University. Shadowed PhD students researching ataxia telangiectasia and Alzheimer’s, and learned PCR, Western blots and RNA sequencing.' },
  { name: 'Ariana', tags: ['brain'], field: 'Clinical, cognitive and developmental neuroscience', body: 'Studies medical neuroscience and psychology independently, and took part in UCLA’s high school Neuroscience Grand Rounds.' },
  { name: 'Aneesa', tags: ['health', 'medicine'], field: 'Health disparities, maternal health, biomedical engineering', line: 'works on disparities in maternal health', body: 'Works on the disparities pregnant Black women face in the US, and on access to care and medical devices in rural areas.' },
  { name: 'Iccha', tags: ['medicine'], field: 'Molecular biology, microbiology, genetics', line: 'broke up bacterial biofilms', body: 'Won a regional science fair with a project on breaking up bacterial biofilms. Now engineers proteins aimed at pulmonary fibrosis.' },
  { name: 'Zarreen', tags: ['physical', 'medicine'], field: 'Environmental chemistry, immunology', line: 'pulled lead and chromium out of polluted water', body: 'Tested a low-cost composite for pulling lead and chromium out of polluted water, and compared it with ordinary biochar.' }
];

export const team: [string, string][] = [
  ['Sarah V.', 'Founder and CEO'], ['Henry N.', 'Director of Academics'], ['MarcAnthony A.', 'Director of Ambassadors'], ['Anushka P.', 'Director of Blog and Content'],
  ['Manha S.', 'Director of Operations'], ['Anay S.', 'Director of Growth and Outreach'], ['Sehar S.', 'Director of Social Media'], ['Alejandra M.', 'Director of Title 1 Schools']
];

export const steps: [string, string][] = [
  ['Apply', 'Fill in the student form. It asks for your grade, your interests and when you’re free. You can name the mentor you’d like.'],
  ['reply', 'Project MARS emails you to connect you with a mentor. Answer within 48 hours, or the place goes to someone else.'],
  ['meet', 'You and your mentor choose a time and talk online. One-on-one sessions are free.'],
  ['begin', 'Start the research together. Science fair and journal projects usually take six to eight weeks.']
];

export const roles = [
  { id: 'mentor', name: 'Mentor a student', who: 'High schoolers, undergraduates, graduate students and professors', body: 'Guide one student or a small group through a project. Plan on about two hours a month for each.', cta: 'Apply to mentor', href: links.mentor },
  { id: 'chapter', name: 'Start a chapter', who: 'Anyone who wants Project MARS at their school or in their city', body: 'Recruit students and mentors, form research groups and run local events. You’ll get a guide by email after you apply.', cta: 'Apply to start a chapter', href: links.chapter },
  { id: 'ambassador', name: 'Be an ambassador', who: 'High school students', body: 'Tell people at school about Project MARS, host events and help other students get started with research.', cta: 'Apply as an ambassador', href: links.ambassador }
];

export interface Faq { q: string; a: string; list?: string[]; link?: [string, string] }
export const faqs: { id: string; title: string; items: Faq[] }[] = [
  { id: 'students', title: 'From students', items: [
    { q: 'Do I need experience?', a: 'No. Any high school student can take part, from anywhere. An interest or a rough question is enough.' },
    { q: 'Is it free?', a: 'One-on-one mentoring sessions are free. If you’d like a small group instead, ask about it when you apply.' },
    { q: 'What can I research?', a: 'Current focus areas are health equity, biotechnology and health sciences. Other scientific interests are welcome too.' },
    { q: 'Can I choose my mentor?', a: 'You can name one on the form. Mentors only take as many students as they have time for, so you may be offered someone else.' },
    { q: 'What’s a research pod?', a: 'A small group of students who work on one project together. Pods usually review published papers or analyze data that already exists.' },
    { q: 'Will my work be published?', a: 'It can be. Strong work may appear in the Project MARS online journal. You can also submit to an outside high school journal, which makes its own decision.' },
    { q: 'Does it count as volunteering?', a: 'Project MARS documents volunteer hours for participants. Check with your school about what it accepts.' }
  ] },
  { id: 'parents', title: 'From parents', items: [
    { q: 'Who are the mentors?', a: 'Most are high school, undergraduate or graduate students who have done research. Professors can apply too.' },
    { q: 'How is my child kept safe online?', a: 'You can email Project MARS and get answers before the first session. How mentors are screened and sessions are supervised isn’t published yet, so ask:', list: ['Who checks the mentors?', 'Who can see sessions and messages?', 'Can a parent sit in?', 'Who do we contact with a concern?'] },
    { q: 'Is it run by a school?', a: 'No. Project MARS is an independent 501(c)(3) nonprofit, started by high school students in Cumming, Georgia.' }
  ] },
  { id: 'safety', title: 'About doing research safely', items: [
    { q: 'Does a project need approval?', a: 'Some do. Work with people, animals, private data or hazardous materials needs approval and supervision before it starts. A mentor can’t give that permission.', link: ['Read the ISEF rules for all projects', links.rules] },
    { q: 'Is this medical advice?', a: 'No. Mentoring is educational.' }
  ] }
];

const d = 'Free one-on-one research mentoring for high school students, online.';
export const pages: { id: PageId; file: string; title: string; description: string; search: string }[] = [
  { id: 'home', file: files.home, title: 'Project MARS research mentoring', description: d, search: 'Website for Project MARS, a nonprofit that gives high school students free online research mentoring. Visitors compare three programs, meet the mentors, see how joining works and open the application forms. Editorial, typographic design in butter yellow and dark red, with large commas.' },
  { id: 'programs', file: files.programs, title: 'Programs at Project MARS', description: 'Introduction to Research, Science Fair and High School Journals, week by week.', search: 'The three Project MARS research programs for high school students, with a week-by-week plan for science fair and journal projects.' },
  { id: 'mentors', file: files.mentors, title: 'Mentors at Project MARS', description: 'Nine mentors and what they have researched, plus the team that runs Project MARS.', search: 'Project MARS mentors and their research fields, filterable by subject, and the student team that runs the nonprofit.' },
  { id: 'involved', file: files.involved, title: 'Get involved with Project MARS', description: 'Mentor a student, start a chapter or become an ambassador.', search: 'Ways to volunteer with Project MARS: mentoring, starting a chapter or being an ambassador, with application links.' },
  { id: 'questions', file: files.questions, title: 'Questions about Project MARS', description: 'Answers for students and parents about cost, mentors, publishing and safety.', search: 'Answers to common questions from students and parents about Project MARS research mentoring.' },
  { id: 'privacy', file: files.privacy, title: 'Privacy and credits', description: 'What this site collects, accessibility and credits.', search: 'Privacy, accessibility and credits for the Project MARS website.' }
];
