import type { PageId } from './palettes';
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
  data: 'https://gitlab.com/scikit-image/data'
};
export const email = 'med.assoc.research.science@gmail.com';

export const pages: Record<PageId, { file: string; title: string; description: string; search: string }> = {
  home: { file: 'index.html', title: 'Project MARS research mentoring', description: 'Free one-on-one research mentoring for high school students, online.', search: 'Website for Project MARS, a nonprofit that gives high school students free online research mentoring. Visitors compare three programs, meet the mentors, see how joining works and open the application forms. A real microscope image of a plant stem changes color as the visitor moves and scrolls.' },
  programs: { file: 'programs.html', title: 'Programs at Project MARS', description: 'Introduction to Research, Science Fair and High School Journals, week by week.', search: 'The three Project MARS research programs for high school students, with week-by-week plans.' },
  mentors: { file: 'mentors.html', title: 'Mentors at Project MARS', description: 'Nine mentors and what they have researched.', search: 'Project MARS mentors and their research, with a filter by subject.' },
  about: { file: 'about.html', title: 'About Project MARS', description: 'Who runs Project MARS, why it exists and what it has done so far.', search: 'The mission, team and reach of Project MARS, a student-run research nonprofit.' },
  volunteer: { file: 'volunteer.html', title: 'Volunteer with Project MARS', description: 'Mentor a student, start a chapter or be an ambassador.', search: 'Ways to volunteer with Project MARS, with application links.' },
  questions: { file: 'questions.html', title: 'Questions about Project MARS', description: 'Answers for students and parents.', search: 'Answers to common questions from students and parents about Project MARS.' },
  notes: { file: 'notes.html', title: 'Privacy and credits', description: 'What this site collects, and who made the images and software in it.', search: 'Privacy, accessibility and credits for the Project MARS website.' }
};
export const nav: [PageId, string][] = [['programs', 'Programs'], ['mentors', 'Mentors'], ['about', 'About'], ['volunteer', 'Volunteer'], ['questions', 'Questions']];

export const steps: [string, string][] = [
  ['Apply', 'Fill in the student form. You can name the mentor you’d like.'],
  ['Get a match', 'Project MARS emails you a mentor. Reply within 48 hours to keep your place.'],
  ['Meet online', 'Pick a time that suits you both. One-on-one sessions are free.'],
  ['Do the research', 'Science fair and journal projects usually take six to eight weeks.']
];

export interface Program { id: string; name: string; when: string; what: string; finish: string; time?: string; learn: string; weeks?: [string, string][] }
export const programs: Program[] = [
  {
    id: 'intro', name: 'Introduction to Research', when: 'You’ve never done research before',
    what: 'Learn how a question becomes a project, how to read a scientific paper and how to choose a method.',
    finish: 'The skills to start a project of your own', 
    learn: 'Research questions, study design, methods, literature reviews and research ethics.'
  },
  {
    id: 'fair', name: 'Science Fair', when: 'You have an idea to test',
    what: 'Plan a lab or computer-based project, run it, and get ready to present it to judges.',
    finish: 'An abstract, a paper and a talk at the online symposium', time: '6 to 8 weeks, or at your own pace',
    learn: 'Experiment design, collecting data, making graphs, scientific writing and presenting.',
    weeks: [
      ['Choose a project', 'Settle on one idea with your mentor.'],
      ['Read and plan', 'Draft the background. Fill out the fair’s forms before you experiment.'],
      ['Design the experiment', 'Work out the method and start collecting data.'],
      ['Collect data', 'Fix what isn’t working and choose graphs.'],
      ['Write it up', 'Write the results and discussion.'],
      ['Edit', 'Get feedback, then finish the abstract and paper.'],
      ['Practice', 'Optional. Rehearse for judging. Can run into week 8.']
    ]
  },
  {
    id: 'journal', name: 'High School Journals', when: 'You want to write a paper and submit it',
    what: 'Develop a question, write the manuscript and learn how peer review works.',
    finish: 'A manuscript ready to submit. The journal decides what it publishes', time: '6 to 8 weeks, adjustable',
    learn: 'Manuscript writing, peer review, replying to reviewers, data integrity and avoiding plagiarism.',
    weeks: [
      ['See how papers work', 'Learn how published papers are built.'],
      ['Write a proposal', 'Set your question, design and outline.'],
      ['Gather data', 'Collect, analyze and make figures.'],
      ['Write the manuscript', 'Turn the outline into a full draft.'],
      ['Revise', 'Edit, and take part in a peer review workshop.'],
      ['Submit', 'Send it to a journal and learn how review works.'],
      ['Present', 'Optional. Practice, and meet other researchers.']
    ]
  }
];

export type Field = 'brain' | 'medicine' | 'health' | 'physical';
export const fields: [Field, string][] = [['brain', 'Brain and mind'], ['medicine', 'Medicine and biology'], ['health', 'Public health'], ['physical', 'Physics and chemistry']];
export interface Mentor { name: string; tags: Field[]; short: string; field: string; body: string }
export const mentors: Mentor[] = [
  { name: 'Sarah', tags: ['medicine', 'brain'], short: 'Regenerative medicine', field: 'Regenerative medicine, computational biology, neuroscience', body: 'Wrote a review of organoids and regenerative medicine, then worked with C. elegans worms at UC Santa Barbara and on computational ways to detect Alzheimer’s.' },
  { name: 'Fiza', tags: ['brain'], short: 'Cognitive neuroscience', field: 'Psychology, cognitive neuroscience, primatology', body: 'Started with a wet-lab study of Lactobacillus and lupus. Now uses neural network models to study how primates and humans differ.' },
  { name: 'Razan', tags: ['physical', 'health'], short: 'Quantum physics and public policy', field: 'Quantum physics, public policy, history', body: 'Studied trapped-ion quantum computing at Washington University in St. Louis and interned with the US Commission on Civil Rights.' },
  { name: 'Kateryna', tags: ['medicine'], short: 'Radiation oncology', field: 'Oncology, radiation oncology', body: 'Completed a clinical internship in radiation oncology, including treatment planning. Has one published paper and a review in preparation.' },
  { name: 'Meron', tags: ['brain', 'health'], short: 'Neuroscience and public health', field: 'Neuroscience, public health', body: 'A junior at Tulane University. Has worked on ataxia telangiectasia and Alzheimer’s, with hands-on PCR, Western blots and RNA sequencing.' },
  { name: 'Ariana', tags: ['brain'], short: 'Clinical neuroscience', field: 'Clinical, cognitive and developmental neuroscience', body: 'Studies medical neuroscience and psychology, and took part in UCLA’s high school Neuroscience Grand Rounds.' },
  { name: 'Aneesa', tags: ['health', 'medicine'], short: 'Maternal health', field: 'Health disparities, maternal health, biomedical engineering', body: 'Works on the disparities Black pregnant women face in the US, and on access to care and medical devices in rural areas.' },
  { name: 'Iccha', tags: ['medicine'], short: 'Molecular biology', field: 'Molecular biology, microbiology, genetics', body: 'Won a regional science fair with a project on bacterial biofilms. Now works on protein engineering for pulmonary fibrosis.' },
  { name: 'Zarreen', tags: ['physical', 'medicine'], short: 'Environmental chemistry', field: 'Environmental chemistry, immunology', body: 'Studied a low-cost material for removing heavy metals such as lead and chromium from water.' }
];

export const team: [string, string][] = [
  ['Sarah V.', 'Founder and CEO'], ['Henry N.', 'Academics'], ['MarcAnthony A.', 'Ambassadors'], ['Anushka P.', 'Blog and content'],
  ['Manha S.', 'Operations'], ['Anay S.', 'Growth and outreach'], ['Sehar S.', 'Social media'], ['Alejandra M.', 'Title 1 schools']
];

export const posts: [string, string][] = [
  ['The Effect of Chronic Illness on Children', `${links.blog}posts/pediatrics-chronic-illness.html`],
  ['6 Steps to a Successful Review Paper', `${links.blog}posts/skills-review-paper.html`],
  ['Fundraising for Federal Research Cuts', `${links.blog}posts/policy-fundraising.html`]
];

export const roles = [
  { id: 'mentor', name: 'Mentor a student', who: 'For high schoolers, undergraduates, graduate students and professors with research experience.', body: 'You guide one student or a small group through a project. Plan on about two hours a month for each.', cta: 'Apply to mentor', href: links.mentor },
  { id: 'chapter', name: 'Start a chapter', who: 'For anyone who wants Project MARS at their school or in their city.', body: 'You recruit students and mentors, form research groups and run local events. A guide comes by email after you apply.', cta: 'Apply to start a chapter', href: links.chapter },
  { id: 'ambassador', name: 'Be an ambassador', who: 'For high school students.', body: 'You tell people at school about Project MARS, host events and help other students get started.', cta: 'Apply as an ambassador', href: links.ambassador }
];

export interface Faq { q: string; a: string; list?: string[]; link?: [string, string] }
export const faqs: { title: string; items: Faq[] }[] = [
  { title: 'Students', items: [
    { q: 'Do I need experience?', a: 'No. Any high school student can take part, from anywhere. A rough question or an interest is enough.' },
    { q: 'Is it free?', a: 'One-on-one mentoring is free. If you’d like a small group instead, ask about it when you apply.' },
    { q: 'How long does it take?', a: 'Science Fair and High School Journals run for six to eight weeks, and you can adjust the pace. For Introduction to Research, ask when you apply.' },
    { q: 'What can I research?', a: 'Current focus areas are health equity, biotechnology and health sciences. Other scientific interests are welcome.' },
    { q: 'Can I choose my mentor?', a: 'You can name one on the form. If they’re full, you may be offered someone else.' },
    { q: 'What’s a research pod?', a: 'A small group of students who work on one project together. Pods usually review published papers or analyze data that already exists.' },
    { q: 'Will my work be published?', a: 'It can be. Strong work may appear in the Project MARS online journal, and you can submit to outside high school journals. Those make their own decisions.' },
    { q: 'Does it count as volunteering?', a: 'Project MARS documents volunteer hours. Check with your school about what it accepts.' }
  ] },
  { title: 'Parents', items: [
    { q: 'Who are the mentors?', a: 'Mostly high school, undergraduate and graduate students who have done research themselves. Professors can apply too.' },
    { q: 'How is my child kept safe online?', a: 'How mentors are screened and sessions are supervised isn’t published yet. Email Project MARS before the first session and ask:', list: ['Who checks the mentors?', 'Who can see sessions and messages?', 'Can a parent sit in?', 'Who do we contact with a concern?'] },
    { q: 'Is it run by a school?', a: 'No. It’s an independent 501(c)(3) nonprofit.' }
  ] },
  { title: 'Research safety', items: [
    { q: 'Does a project need approval?', a: 'Some do. Work with people, animals, private data or hazardous materials needs approval and supervision before it starts. A mentor can’t give that permission.', link: ['Read the rules for international science fairs', links.rules] },
    { q: 'Is this medical advice?', a: 'No. Mentoring is educational.' }
  ] }
];
