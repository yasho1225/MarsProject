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

// The questions on the home page. Each is our plain-language reading of that mentor's published profile.
export const questions = [
  { figure: 'worm', name: 'Sarah', ask: 'What can a one-millimeter worm tell us about our own cells?', body: 'Sarah researched mitochondrial genetics at UC Santa Barbara using C. elegans, a worm this shape and a great deal smaller.' },
  { figure: 'distance', name: 'Aneesa', ask: 'Who is left furthest from maternal care?', body: 'Aneesa works on the gaps in care that pregnant Black women face in the US, and on access to care in rural areas.' }
];

export const programs = [
  {
    id: 'intro', figure: 'scatter', name: 'Introduction to Research', time: 'Ask when you apply', short: 'You’re new to this. Learn to read studies, ask a question you can answer and choose a method.',
    lead: 'Start here if you have never done research. You learn how it works by building a first project of your own in science, public health or medicine.',
    learn: ['Asking a research question', 'Reading studies and writing a literature review', 'Designing a study', 'Making sense of data', 'Research ethics'],
    finish: 'A first research project'
  },
  {
    id: 'fair', figure: 'bars', name: 'Science Fair', time: '6–8 weeks, or at your own pace', short: 'You have an idea to test. Build a lab or computational project and get it ready for judges.',
    lead: 'Take an idea to a local or state science fair. Your project can be lab-based or computational, and your mentor works with you from the plan to the display board.',
    learn: ['Planning the project and its forms', 'Designing the experiment', 'Analyzing and charting results', 'Building the display', 'Practicing for judges'],
    finish: 'An abstract, a research paper and an online symposium talk'
  },
  {
    id: 'journal', figure: 'page', name: 'High School Journals', time: '6–8 weeks, adjustable', short: 'You have findings to share. Write the paper, get feedback and prepare to submit it.',
    lead: 'Turn research into a paper and prepare it for a high school science journal. The journal decides what it publishes, so publication isn’t guaranteed.',
    learn: ['Writing a manuscript', 'Peer review workshops', 'Feedback from your mentor', 'Presenting your work', 'Publishing ethics'],
    finish: 'A manuscript ready to submit'
  }
];

export const facts = [
  ['Cost', 'One-on-one sessions are free.'],
  ['Who can join', 'High school students in grades 9 to 12, from anywhere.'],
  ['Experience', 'None needed.'],
  ['Where', 'Online, from home.'],
  ['Time', 'About 6 to 8 weeks for most projects. The pace is flexible.'],
  ['Your mentor', 'An experienced high school, undergraduate or graduate student.'],
  ['After you apply', 'Answer the email from Project MARS within 48 hours to keep your place.']
];

export const steps = [
  ['Fill in the student form.', 'Give your grade, your interests and the times you’re free. You can name the mentor you’d like.'],
  ['Watch your email.', 'Project MARS writes to connect you with a mentor.'],
  ['Reply within 48 hours.', 'If you miss that window, your place goes to someone else.'],
  ['Set a time and start.', 'You and your mentor schedule sessions and begin the research.']
];

export const mentors = [
  { name: 'Sarah', figure: 'worm', field: 'Regenerative medicine, computational biology, neuroscience', body: 'Wrote a review of organoids in Alzheimer’s disease, diabetes and cancer with a PhD student, then studied mitochondrial genetics in C. elegans worms at UC Santa Barbara.', look: 'A worm, C. elegans' },
  { name: 'Fiza', figure: 'brains', field: 'Psychology, cognitive neuroscience, comparative neurobiology', body: 'Ran a wet-lab study of Lactobacillus as a treatment for lupus. Now compares primate and human brains using computational neural networks.', look: 'Two brains, compared' },
  { name: 'Razan', figure: 'ions', field: 'Quantum physics, public policy, history', body: 'Studied trapped-ion quantum computing at Washington University in St. Louis, and interned with the US Commission on Civil Rights.', look: 'Trapped ions, one out of step' },
  { name: 'Kateryna', figure: 'beams', field: 'Oncology, radiation oncology', body: 'Completed a clinical internship in radiation oncology, including treatment planning. Has one published oncology paper and a review in preparation.', look: 'Radiation beams meeting at a tumor' },
  { name: 'Meron', figure: 'gel', field: 'Neuroscience, public health', body: 'A junior at Tulane University. Shadowed PhD students researching ataxia telangiectasia and Alzheimer’s, and learned PCR, Western blots and RNA sequencing.', look: 'Bands on a gel' },
  { name: 'Ariana', figure: 'spikes', field: 'Clinical, cognitive and developmental neuroscience', body: 'Studies medical neuroscience and psychology independently, and took part in UCLA’s high school Neuroscience Grand Rounds.', look: 'Neurons firing together' },
  { name: 'Aneesa', figure: 'distance', field: 'Health disparities, maternal health, biomedical engineering', body: 'Works on the disparities pregnant Black women face in the US, and on access to care and medical devices in rural areas.', look: 'Distance from care' },
  { name: 'Iccha', figure: 'biofilm', field: 'Molecular biology, microbiology, genetics', body: 'Won a regional science fair with a project on breaking up bacterial biofilms. Now engineers proteins aimed at pulmonary fibrosis.', look: 'A biofilm with a hole cleared in it' },
  { name: 'Zarreen', figure: 'framework', field: 'Environmental chemistry, immunology', body: 'Tested a low-cost composite for pulling lead and chromium out of polluted water, and compared it with ordinary biochar.', look: 'A material that traps lead' }
];

export const roles = [
  { id: 'mentor', name: 'Mentor', body: 'Guide a student or a small group. High schoolers, undergraduates, graduate students and professors can all apply. Each student or group takes about two hours a month.', cta: 'Apply to mentor', href: links.mentor },
  { id: 'chapter', name: 'Start a chapter', body: 'Bring Project MARS to your school or city: recruit students and mentors, form research groups and run local events. You get a guide by email after you apply.', cta: 'Apply to start a chapter', href: links.chapter },
  { id: 'ambassador', name: 'Ambassador', body: 'For high schoolers who want to spread the word at school, host peer events and help other students get started with research.', cta: 'Apply as an ambassador', href: links.ambassador },
  { id: 'council', name: 'Executive Council', body: 'The student team that runs Project MARS, across mentorship, research programs, outreach and communications.', cta: 'Visit the official site', href: links.official }
];

export const faqs = [
  ['I’m a parent. What should I know?', 'One-on-one mentoring is free and happens online. Mentors are high school, undergraduate and graduate students. The official site doesn’t explain how mentors are screened or how sessions are supervised, so write to Project MARS and ask before the first one.'],
  ['Is there a deadline?', 'The official site doesn’t give a closing date or say how long matching takes. If you’re working toward a fair or a journal date, write first.'],
  ['Can I choose my mentor?', 'You can name one on the form. Mentors only take as many students as they have time for, so you may be offered someone else, or you can choose to wait.'],
  ['What is a research pod?', 'A small group of high school students with similar interests who work on one project together, usually a literature review or an analysis of existing data. Pods open in cycles; the student form shows whether one is open.'],
  ['What can I research?', 'Current focus areas are health equity, biotechnology and health sciences, and other scientific interests are welcome too.'],
  ['Will my work be published?', 'It can be. Strong work may appear in the Project MARS online journal, or you can submit to an outside high school journal, which makes its own decision.'],
  ['Does it count as volunteering?', 'Project MARS says participants receive documented volunteer hours for their contributions.'],
  ['Is Project MARS part of a school?', 'No. It is an independent 501(c)(3) nonprofit, started by high school students in Cumming, Georgia.'],
  ['What about safety and approval?', 'Mentoring is educational. It isn’t medical advice or permission to run a study. Work with people, animals, private data or hazardous materials needs the right approvals and supervision first.']
];
