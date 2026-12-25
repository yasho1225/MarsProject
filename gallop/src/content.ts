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
  photos: 'https://www.loc.gov/item/97502309/',
  strips: 'https://www.loc.gov/item/2018694811/'
};
export const email = 'med.assoc.research.science@gmail.com';

export const programs = [
  {
    id: 'intro', gait: 'walk', name: 'Introduction to Research', short: 'Introduction',
    when: 'You’ve never done research before.',
    what: 'Learn how to turn a question into a project, read scientific papers and choose a method.',
    facts: [['You leave with', 'The skills to start research of your own']]
  },
  {
    id: 'fair', gait: 'hound', name: 'Science Fair', short: 'Science Fair',
    when: 'You have an idea you want to test.',
    what: 'Plan a lab or computational project, run it, and get ready to present it to judges.',
    facts: [['You leave with', 'An abstract, a paper and an online symposium talk'], ['Length', '6 to 8 weeks, or at your own pace']]
  },
  {
    id: 'journal', gait: 'leap', name: 'High School Journals', short: 'Journals',
    when: 'You want to write up research and submit it.',
    what: 'Develop a question, write the manuscript and learn how peer review works. The journal decides what it publishes.',
    facts: [['You leave with', 'A manuscript ready to submit'], ['Length', '6 to 8 weeks, adjustable']]
  }
] as const;

export const weeks = {
  fair: [
    ['Choose a project', 'Brainstorm with your mentor and settle on one idea.'],
    ['Read and plan', 'Draft the background and introduction, and fill out the fair’s forms.'],
    ['Design the experiment', 'Work out the method and start collecting data.'],
    ['Collect data', 'Keep collecting, fix what isn’t working and decide which graphs show it best.'],
    ['Write it up', 'Write the results and discussion.'],
    ['Edit', 'Get feedback, then finish the abstract and paper.'],
    ['Practice presenting', 'Optional, and it can run into week 8. Get help with your display, do practice runs and prepare for judging.']
  ],
  journal: [
    ['See how papers work', 'Take apart published papers and learn how they’re structured.'],
    ['Write a proposal', 'Set your question, variables and controls, then draft an outline.'],
    ['Gather data', 'Collect and manage data, run basic statistics and make figures.'],
    ['Write the manuscript', 'Turn the outline into a full draft.'],
    ['Revise', 'Edit, and take part in a peer review workshop.'],
    ['Submit', 'Send it to a journal and learn what reviewers do with it.'],
    ['Present', 'Optional. Practice presenting your work and meeting other researchers.']
  ]
};

export type Field = 'brain' | 'medicine' | 'health' | 'physical';
export const fields: [Field, string][] = [
  ['brain', 'Brain and mind'], ['medicine', 'Medicine'], ['health', 'Public health'], ['physical', 'Physics and chemistry']
];
export interface Mentor { name: string; work: string; field: string; tags: Field[]; body: string }
export const mentors: Mentor[] = [
  { name: 'Sarah', work: 'Studied mitochondrial genetics in worms', tags: ['medicine', 'brain'], field: 'Regenerative medicine, computational biology, neuroscience', body: 'Wrote a review of organoids in Alzheimer’s disease, diabetes and cancer with a PhD student, then studied mitochondrial genetics in C. elegans worms at UC Santa Barbara.' },
  { name: 'Fiza', work: 'Compares primate brains with human ones', tags: ['brain'], field: 'Psychology, cognitive neuroscience, comparative neurobiology', body: 'Ran a wet-lab study of Lactobacillus as a treatment for lupus. Now compares primate and human brains using computational neural networks.' },
  { name: 'Razan', work: 'Studied trapped-ion quantum computing', tags: ['physical', 'health'], field: 'Quantum physics, public policy, history', body: 'Studied trapped-ion quantum computing at Washington University in St. Louis, and interned with the US Commission on Civil Rights.' },
  { name: 'Kateryna', work: 'Interned in radiation oncology', tags: ['medicine'], field: 'Oncology, radiation oncology', body: 'Completed a clinical internship in radiation oncology, including treatment planning. Has one published oncology paper and a review in preparation.' },
  { name: 'Meron', work: 'Shadowed PhD students researching Alzheimer’s', tags: ['brain', 'health'], field: 'Neuroscience, public health', body: 'A junior at Tulane University. Shadowed PhD students researching ataxia telangiectasia and Alzheimer’s, and learned PCR, Western blots and RNA sequencing.' },
  { name: 'Ariana', work: 'Studies medical neuroscience and psychology', tags: ['brain'], field: 'Clinical, cognitive and developmental neuroscience', body: 'Studies medical neuroscience and psychology independently, and took part in UCLA’s high school Neuroscience Grand Rounds.' },
  { name: 'Aneesa', work: 'Works on disparities in maternal health', tags: ['health', 'medicine'], field: 'Health disparities, maternal health, biomedical engineering', body: 'Works on the disparities pregnant Black women face in the US, and on access to care and medical devices in rural areas.' },
  { name: 'Iccha', work: 'Won a science fair with work on biofilms', tags: ['medicine'], field: 'Molecular biology, microbiology, genetics', body: 'Won a regional science fair with a project on breaking up bacterial biofilms. Now engineers proteins aimed at pulmonary fibrosis.' },
  { name: 'Zarreen', work: 'Tested a way to pull lead out of polluted water', tags: ['physical', 'medicine'], field: 'Environmental chemistry, immunology', body: 'Tested a low-cost composite for pulling lead and chromium out of polluted water, and compared it with ordinary biochar.' }
];

export const team: [string, string][] = [
  ['Sarah V.', 'Founder and CEO'], ['Henry N.', 'Academics'], ['MarcAnthony A.', 'Ambassadors'], ['Anushka P.', 'Blog and content'],
  ['Manha S.', 'Operations'], ['Anay S.', 'Growth and outreach'], ['Sehar S.', 'Social media'], ['Alejandra M.', 'Title 1 schools']
];

export const steps: [string, string][] = [
  ['Apply', 'Fill in the student form. It asks for your grade, your interests and when you’re free. You can name the mentor you’d like.'],
  ['Answer our email in 48 hours', 'It connects you with a mentor. If you don’t answer in time, your place goes to someone else.'],
  ['Meet your mentor', 'Choose a time together and talk online. One-on-one sessions are free.'],
  ['Start the research', 'Science fair and journal projects usually take six to eight weeks.']
];

export const roles = [
  { name: 'Mentor a student', who: 'High schoolers, undergraduates, graduate students and professors', body: 'Guide one student or a small group. Plan on about two hours a month for each.', cta: 'Apply to mentor', href: links.mentor },
  { name: 'Start a chapter', who: 'Anyone who wants Project MARS at their school or in their city', body: 'Recruit students and mentors, form research groups and run local events. You’ll get a guide by email after you apply.', cta: 'Apply to start a chapter', href: links.chapter },
  { name: 'Be an ambassador', who: 'High school students', body: 'Tell people at school about Project MARS, host events and help other students get started.', cta: 'Apply as an ambassador', href: links.ambassador }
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
