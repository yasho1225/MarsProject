// Every fact here comes from the official Project MARS site and its application forms, read on 23 December 2026.
const site = 'https://projectmars.squarespace.com/';
const form = id => `https://docs.google.com/forms/d/e/${id}/viewform`;
export const links = {
  official: site,
  student: form('1FAIpQLScg_24mhhUQUErXQmWX2_bS4yf56eLhugYZ_lTrLzNLHwO4vg'),
  mentor: form('1FAIpQLSfD_J9ztaExkVHoC-wOjoe6PBdG1pZkQZ8cDFxmQWGeTwS9iw'),
  chapter: form('1FAIpQLScXwOl2Kcri_By_tqvePYkEMwpG2jvj3US2NzTKxDUQNVLDGw'),
  ambassador: 'https://docs.google.com/forms/d/1qy2s4TU5cjGS1uD12VRSmYfDVK3UsDu68ttJ9KdrTmw/viewform',
  mentors: site + 'team',
  services: site + 'services',
  faq: site + 'faqs-3',
  blog: 'https://144234.github.io/Project-Mars-Blog/',
  instagram: 'https://www.instagram.com/project_mars09/',
  rules: 'https://www.societyforscience.org/isef/international-rules/rules-for-all-projects/',
  email: 'mailto:med.assoc.research.science@gmail.com'
};
export const email = 'med.assoc.research.science@gmail.com';

export const programs = [
  {
    id: 'intro', name: 'Introduction to Research', cue: 'You’ve never done research', short: 'You’re new to this. Learn to read studies, ask a question you can answer and choose a method.',
    lead: 'Learn how research works by building a first project of your own in science, public health or medicine.',
    learn: ['Asking a research question', 'Reading studies and writing a literature review', 'Designing a study', 'Making sense of data', 'Research ethics'],
    finish: 'A first research project'
  },
  {
    id: 'fair', name: 'Science Fair', cue: 'You have an idea to test', time: '6–8 weeks, or at your own pace', short: 'You have an idea to test. Build a lab or computational project and get it ready for judges.',
    lead: 'Take an idea to a local or state science fair. Your project can be lab-based or computational, and your mentor works with you from the plan to the display board.',
    learn: ['Planning the project and its forms', 'Designing the experiment', 'Analyzing and charting results', 'Building the display', 'Practicing for judges'],
    finish: 'An abstract, a research paper and an online symposium talk'
  },
  {
    id: 'journal', name: 'High School Journals', cue: 'You have findings to write up', time: '6–8 weeks, adjustable', short: 'You have findings to share. Write the paper, get feedback and prepare to submit it.',
    lead: 'Turn research into a paper and prepare it for a high school science journal. The journal decides what it publishes, so publication isn’t guaranteed. Strong work may also appear in Project MARS’s own online journal.',
    learn: ['Writing a manuscript', 'Peer review workshops', 'Feedback from your mentor', 'Presenting your work', 'Publishing ethics'],
    finish: 'A manuscript ready to submit'
  }
];

// Label, answer, detail.
export const facts = [
  ['Cost', 'Free', 'One-on-one sessions cost nothing. You can also ask for a small group.'],
  ['Who', 'Grades 9 to 12', 'High school students, from anywhere.'],
  ['Experience', 'None needed', 'A rough question or just an interest is enough.'],
  ['Where', 'Online', 'You and your mentor meet from home.'],
  ['Time', '6 to 8 weeks', 'For Science Fair and Journals projects.'],
  ['Mentor', 'A student ahead of you', 'In high school, college or graduate school, with research experience.']
];

// Which mentor's question sticks out of which folder in the hero.
export const slips = { 0: 'Zarreen', 1: 'Iccha', 3: 'Fiza', 4: 'Sarah' };

export const steps = [
  ['Fill in the student form.', 'Give your grade, your interests and the times you’re free. You can name the mentor you’d like.'],
  ['Watch your email.', 'Project MARS writes to connect you with a mentor.'],
  ['Reply within 48 hours.', 'If you miss that window, your place goes to someone else.'],
  ['Set a time and start.', 'You and your mentor schedule sessions and begin the research.']
];

// What the student form asks, with made-up sample answers. The mentor and question follow the card you last looked at.
export const formAsks = mentor => [
  ['Your grade', '10th'],
  ['What you’d like to research', mentor.ask],
  ['A mentor you’d like', mentor.name],
  ['One-on-one or a small group', 'one-on-one'],
  ['Times you’re free', 'Tuesdays after school']
];

// `ask` is what each mentor has worked on or studies, as one plain question.
export const mentors = [
  { name: 'Sarah', ask: 'What can organoids teach us?', field: 'Regenerative medicine, computational biology, neuroscience', body: 'Wrote a review of organoids in Alzheimer’s disease, diabetes and cancer with a PhD student, then studied mitochondrial genetics in C. elegans worms at UC Santa Barbara.' },
  { name: 'Fiza', ask: 'What makes a brain human?', field: 'Psychology, cognitive neuroscience, comparative neurobiology', body: 'Ran a wet-lab study of Lactobacillus as a treatment for lupus. Now compares primate and human brains using computational neural networks.' },
  { name: 'Razan', ask: 'Can single atoms do the math?', field: 'Quantum physics, public policy, history', body: 'Studied trapped-ion quantum computing at Washington University in St. Louis, and interned with the US Commission on Civil Rights.' },
  { name: 'Kateryna', ask: 'How do you plan a radiation treatment?', field: 'Oncology, radiation oncology', body: 'Completed a clinical internship in radiation oncology, including treatment planning. Has one published oncology paper and a review in preparation.' },
  { name: 'Meron', ask: 'What goes wrong in Alzheimer’s?', field: 'Neuroscience, public health', body: 'A junior at Tulane University. Shadowed PhD students researching ataxia telangiectasia and Alzheimer’s, and learned PCR, Western blots and RNA sequencing.' },
  { name: 'Ariana', ask: 'How does a young brain develop?', field: 'Clinical, cognitive and developmental neuroscience', body: 'Studies medical neuroscience and psychology independently, and took part in UCLA’s high school Neuroscience Grand Rounds.' },
  { name: 'Aneesa', ask: 'Who gets left out of good care?', field: 'Health disparities, maternal health, biomedical engineering', body: 'Works on the disparities pregnant Black women face in the US, and on access to care and medical devices in rural areas.' },
  { name: 'Iccha', ask: 'Can we break up biofilms?', field: 'Molecular biology, microbiology, genetics', body: 'Won a regional science fair with a project on breaking up bacterial biofilms. Now engineers proteins aimed at pulmonary fibrosis.' },
  { name: 'Zarreen', ask: 'Can we pull lead out of water?', field: 'Environmental chemistry, immunology', body: 'Tested a low-cost composite for pulling lead and chromium out of polluted water, and compared it with ordinary biochar.' }
];

const people = (...names) => names.map(n => mentors.find(m => m.name === n));
export const groups = [
  { id: 'neuroscience', name: 'Neuroscience and psychology', people: people('Fiza', 'Meron', 'Ariana') },
  { id: 'medicine', name: 'Biology and medicine', people: people('Sarah', 'Kateryna', 'Iccha') },
  { id: 'physics', name: 'Physics, environment and public health', people: people('Razan', 'Zarreen', 'Aneesa') }
];

export const roles = [
  { id: 'mentor', name: 'Mentor', body: 'Guide a student or a small group. High schoolers, undergraduates, graduate students and professors can all apply. Each student or group takes about two hours a month.', cta: 'Apply to mentor', href: links.mentor },
  { id: 'chapter', name: 'Start a chapter', body: 'Bring Project MARS to your school or city: recruit students and mentors, form research groups and run local events. You get a guide by email after you apply.', cta: 'Apply to start a chapter', href: links.chapter },
  { id: 'ambassador', name: 'Ambassador', body: 'For high schoolers who want to spread the word at school, host peer events and help other students get started with research.', cta: 'Apply as an ambassador', href: links.ambassador }
];

export const faqs = [
  ['What can I research?', 'Current focus areas are health equity, biotechnology and health sciences, and other scientific interests are welcome too.'],
  ['I’m a parent. What should I know?', 'One-on-one mentoring is free and happens online. Mentors are high school, undergraduate and graduate students. How mentors are screened and sessions are supervised isn’t published, so ask before the first one:', ['Who checks the mentors?', 'Who can see sessions and messages?', 'Can a parent sit in?', 'Who do we contact with a concern?']],
  ['Can I choose my mentor?', 'You can name one on the form. Mentors only take as many students as they have time for, so you may be offered someone else, or you can choose to wait.'],
  ['Will my work be published?', 'It can be. Strong work may appear in the Project MARS online journal, or you can submit to an outside high school journal, which makes its own decision.'],
  ['Does it count as volunteering?', 'Project MARS says participants receive documented volunteer hours for their contributions.'],
  ['Is Project MARS part of a school?', 'No. It is an independent 501(c)(3) nonprofit, started by high school students in Cumming, Georgia.'],
  ['What about safety and approval?', 'Mentoring is educational. It isn’t medical advice or permission to run a study. Work with people, animals, private data or hazardous materials needs the right approvals and supervision first.']
];
