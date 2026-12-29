/**
 * Every fact on both sites lives here.
 * Source: projectmars.squarespace.com and its public Google Forms, read 25 December 2026 and checked again 28 December 2026.
 * Items marked CONFIRM are published by Project MARS but need a check before launch (see README.md).
 */
export const org = {
  name: 'Project MARS',
  full: 'Medical Association of Research and Science',
  email: 'med.assoc.research.science@gmail.com',
  instagram: 'https://www.instagram.com/project_mars09/',
  instagramHandle: '@project_mars09',
  official: 'https://projectmars.squarespace.com/',
  blog: 'https://144234.github.io/Project-Mars-Blog/',
};

const form = (id: string) => `https://docs.google.com/forms/d/e/${id}/viewform`;
export const forms = {
  student: form('1FAIpQLScg_24mhhUQUErXQmWX2_bS4yf56eLhugYZ_lTrLzNLHwO4vg'),
  mentor: form('1FAIpQLSfD_J9ztaExkVHoC-wOjoe6PBdG1pZkQZ8cDFxmQWGeTwS9iw'),
  chapter: form('1FAIpQLScXwOl2Kcri_By_tqvePYkEMwpG2jvj3US2NzTKxDUQNVLDGw'),
  ambassador: 'https://docs.google.com/forms/d/1qy2s4TU5cjGS1uD12VRSmYfDVK3UsDu68ttJ9KdrTmw/viewform',
};

/** Published by Project MARS on its home page. CONFIRM. */
export const figures = [
  { value: 150, label: 'student researchers' },
  { value: 40, label: 'recruitment hubs' },
  { value: 32, label: 'states reached' },
];

/** The mission in direct words, as question and answer. Both home pages show this right after the first screen. */
export const brief: [string, string][] = [
  ['What is it?', 'An online research mentoring program run by high school students.'],
  ['Who is it for?', 'High school students in grades 9 to 12, anywhere. You don’t need research experience.'],
  ['What do you get?', 'A mentor who helps you choose a question, do the research, and write it up or present it.'],
  ['What does it cost?', 'One-on-one mentoring is free.'],
  ['How do you start?', 'Fill in the student form. We match you with a mentor, who emails you to set up the first session.'],
];

/** How a project works, in general terms. The order follows the published program schedules. */
export const steps: { name: string; line: string }[] = [
  { name: 'Ask', line: 'Start with a subject you care about. Your mentor helps you narrow it down to one question you can answer.' },
  { name: 'Read', line: 'Find out what other people already know. You learn how to read research papers and spot what is still missing.' },
  { name: 'Plan', line: 'Decide how you will answer your question, and get feedback from your mentor before you begin.' },
  { name: 'Collect', line: 'Gather your data. When something does not work, you and your mentor sort it out together.' },
  { name: 'Analyze', line: 'Turn the data into numbers and graphs. Then work out what they tell you, and what they do not.' },
  { name: 'Share', line: 'Write it up and present it. Mentors help you get ready for a science fair or a high school journal.' },
];

export type ProgramId = 'intro' | 'fair' | 'journal';
export type Work = 'ask' | 'read' | 'design' | 'collect' | 'write' | 'present';
export interface Week { label: string; title: string; text: string; work: Partial<Record<Work, number>>; optional?: boolean }
export interface Program {
  id: ProgramId; name: string; short: string; line: string; forWhom: string; length: string; intro: string;
  learn: string[]; weeks: Week[]; extra?: string;
}

/** `work` says which kinds of work the published schedule names for that week (1 = named, 2 = main focus). */
export const programs: Program[] = [
  {
    id: 'intro', name: 'Introduction to Research', short: 'Intro to Research',
    line: 'Learn how research works, from first question to presenting what you found.',
    forWhom: 'You are new to research',
    length: 'Ask about length when you apply',
    intro: 'A first course for anyone new to research. You break the process down step by step, practice reading complex scientific articles, and build a full literature review.',
    learn: ['Forming a research question', 'Reading scientific articles', 'Writing a literature review', 'Designing a study', 'Analyzing data and drawing conclusions', 'Research methods and ethics'],
    weeks: [],
  },
  {
    id: 'fair', name: 'Science Fair', short: 'Science Fair',
    line: 'Plan, run and present a project for a local or state science fair.',
    forWhom: 'You want to compete with a project',
    length: '6 to 8 weeks, or at your own pace',
    intro: 'Mentors guide you through computational and lab-based projects for local and state fairs: the idea, the forms, the experiment, the paper and the judging.',
    learn: ['Choosing a project idea', 'Science fair forms', 'Experiment design', 'Graphs and data', 'Writing the paper', 'Practice runs and judging'],
    weeks: [
      { label: 'Week 1', title: 'Find the idea', text: 'Brainstorm and settle on a project idea to research.', work: { ask: 2 } },
      { label: 'Week 2', title: 'Background and forms', text: 'Start your background section and rough introduction. Complete every science fair form before you experiment.', work: { read: 2, write: 1 } },
      { label: 'Week 3', title: 'Design the experiment', text: 'Design the experiment, write the methodology and start collecting data.', work: { design: 2, collect: 1, write: 1 } },
      { label: 'Week 4', title: 'Collect and troubleshoot', text: 'Collect data, then regroup on further testing and the right graphs to show it.', work: { collect: 2, design: 1 } },
      { label: 'Week 5', title: 'Results and discussion', text: 'Write up the results and discussion, and the rest of the paper.', work: { write: 2 } },
      { label: 'Week 6', title: 'Edit', text: 'Work through feedback. Finalize the abstract and every part of the paper.', work: { write: 2 } },
      { label: 'Weeks 7 and 8', title: 'Prepare for judging', text: 'Get guidance on your display, practice runs and judging.', work: { present: 2 }, optional: true },
    ],
    extra: 'Already finished a project? Mentors also run practice presentations and give extra feedback if you advance to a state or international fair.',
  },
  {
    id: 'journal', name: 'High School Journal Research', short: 'Journal Research',
    line: 'Write a manuscript and learn how to submit it to a high school journal.',
    forWhom: 'You want to write and submit a paper',
    length: '6 to 8 weeks, flexible',
    intro: 'Mentors take first-time authors through writing a paper, following journal guidelines, submitting it and answering reviewers. Acceptance is always the journal’s decision.',
    learn: ['Structure of a research paper', 'Finding a knowledge gap', 'Basic statistics', 'Figures and tables', 'Peer review and submission', 'Plagiarism, data integrity and AI use'],
    weeks: [
      { label: 'Week 1', title: 'How papers work', text: 'Learn how peer review works and how a paper is built. Take apart papers published in high school journals.', work: { read: 2 } },
      { label: 'Week 2', title: 'Question and proposal', text: 'Find a knowledge gap, form a question and plan variables, controls and data collection. Outline the paper.', work: { ask: 2, design: 2 } },
      { label: 'Week 3', title: 'Research and analysis', text: 'Collect and manage data, use basic statistics, and make clear figures and tables.', work: { collect: 2 } },
      { label: 'Week 4', title: 'Write the manuscript', text: 'Draft the introduction, methodology, results and discussion.', work: { write: 2 } },
      { label: 'Week 5', title: 'Peer review workshop', text: 'Revise your manuscript with final feedback from mentors.', work: { write: 2, read: 1 } },
      { label: 'Week 6', title: 'Submit', text: 'Submit, and learn how to handle peer review in a question and answer session.', work: { write: 1, present: 1 } },
      { label: 'Week 7', title: 'Present and connect', text: 'Present your research and meet other researchers.', work: { present: 2 }, optional: true },
    ],
  },
];
export const program = (id: ProgramId) => programs.find((p) => p.id === id)!;

export const outputs = [
  { name: 'Abstract', text: 'Your whole project in one tight paragraph.' },
  { name: 'Research paper', text: 'Your question, method, results and what they mean.' },
  { name: 'Symposium talk', text: 'A presentation at the virtual symposium.' },
];

export const formats = [
  {
    id: 'one', name: 'One-on-one', line: 'You and a mentor, on your own project.',
    points: ['Free', 'A high school, undergraduate or graduate mentor', 'You schedule sessions through the program', 'Reply to your mentor’s first email within 48 hours to keep your place'],
  },
  {
    id: 'pod', name: 'Research pod', line: 'A group of students sharing one project.',
    points: ['Literature reviews and analysis of existing data', 'Current focuses: health care equality, biotechnology and health sciences', 'Opens during application periods; the form shows whether pods are open'],
  },
];

export type FieldId = 'neuro' | 'cancer' | 'molecular' | 'equity' | 'environment' | 'physics';
export const fields: { id: FieldId; name: string; text: string }[] = [
  { id: 'neuro', name: 'Neuroscience and psychology', text: 'Cognition, development, comparative neurobiology' },
  { id: 'cancer', name: 'Cancer and medicine', text: 'Oncology, regenerative medicine, disease pathology' },
  { id: 'molecular', name: 'Molecular biology and genetics', text: 'Microbiology, biotechnology, protein engineering' },
  { id: 'equity', name: 'Public health and equity', text: 'Maternal health, access to care, health law' },
  { id: 'environment', name: 'Environmental chemistry', text: 'Clean water, new materials, immunology' },
  { id: 'physics', name: 'Physics, policy and history', text: 'Quantum computing, federal policy, civil rights' },
];

/** topic: a short name for the work described in the published bio. */
export interface Mentor { name: string; topic: string; note?: string; fields: FieldId[]; areas: string; bio: string }
/** Bios are condensed from the published mentor page without adding facts. */
export const mentors: Mentor[] = [
  { name: 'Sarah Verma', topic: 'Mitochondrial genetics', note: 'Founder', fields: ['neuro', 'cancer', 'molecular'], areas: 'Regenerative medicine, biomedical sciences, computational biology, neuroscience, mitochondrial genetics',
    bio: 'Sarah’s first project was a review paper on organoids and regenerative medicine, written with a PhD student. Later work covered the gut-brain axis, telomerase-based biosensors for pancreatic cancer, and mitochondrial genetics in C. elegans at UCSB, plus computational approaches to Alzheimer’s disease and type 2 diabetes.' },
  { name: 'Fiza Syed', topic: 'Comparative neurobiology', fields: ['neuro', 'molecular'], areas: 'Psychology, cognitive neuroscience, comparative neurobiology, biology, anthropology and primatology',
    bio: 'Fiza’s first project was an independent wet lab study of Lactobacillus as a treatment for lupus. Fiza then worked with a psychology professor on memory training and executive function in adolescents, and now studies evolutionary differences between primates and humans using computational neural networks.' },
  { name: 'Razan Hazim', topic: 'Quantum computing', note: 'WashU ’28', fields: ['physics', 'equity'], areas: 'Quantum physics, public policy, history',
    bio: 'Razan has researched trapped-ion quantum computing, including qubit gates and sources of decoherence, through coursework at Washington University in St. Louis. Razan has also written comparative history on civil rights and public health, and interned with the U.S. Civil Rights Commission.' },
  { name: 'Kateryna Lytvynuik', topic: 'Radiation oncology', fields: ['cancer', 'equity'], areas: 'Oncology, radiation oncology, clinical research in oncology and aging, health law and ethics',
    bio: 'Kateryna completed a clinical internship in radiation oncology (2024 to 2026), working with linear accelerators, CT, MRI and X-ray, and taking part in treatment planning. Kateryna has one published oncology paper and a scoping review in preparation.' },
  { name: 'Meron Lema', topic: 'Neuroscience and public health', note: 'Tulane University', fields: ['neuro', 'equity'], areas: 'Neuroscience, public health',
    bio: 'Through the Next Gen High School Internship, Meron shadowed PhD students researching ataxia telangiectasia and enzyme dysfunctions linked to Alzheimer’s dementia, and learned PCR, Western blots and RNA sequencing analysis.' },
  { name: 'Ariana Ambartsumyan', topic: 'Cognitive neuroscience', fields: ['neuro'], areas: 'Clinical, cognitive, behavioral and developmental neuroscience, chemistry, psychology',
    bio: 'Ariana built research skills through independent study of medical neuroscience and psychology, and took part in UCLA High School Neuroscience Grand Rounds in 2025 to 2026.' },
  { name: 'Aneesa Sheikh', topic: 'Black maternal health', fields: ['equity'], areas: 'Health disparities, Black maternal health, prenatal and maternal health, biomedical engineering for maternal health',
    bio: 'Aneesa’s work centers on the disparities pregnant Black women face in U.S. health care, and on access to medical care and devices in rural areas.' },
  { name: 'Iccha Bendigeri', topic: 'Biofilms and proteins', fields: ['molecular', 'cancer'], areas: 'Molecular biology, microbiology, disease pathology, medicine, biotechnology, genetics',
    bio: 'Iccha studied diacetyl toxicity in C. elegans, then won a regional science fair with a project on Ayurvedic medicine and bacterial biofilms. Current projects engineer proteins against idiopathic pulmonary fibrosis and develop a new way to break down biofilms.' },
  { name: 'Zarreen Johnson', topic: 'Clean water', fields: ['environment'], areas: 'Environmental chemistry, immunology',
    bio: 'Zarreen investigated how a metal-organic framework and biochar composite could better remove lead and chromium from water, working toward a low-cost material for cleaning polluted water.' },
];
export const mentorsIn = (f: FieldId) => mentors.filter((m) => m.fields.includes(f));

export const team: [string, string][] = [
  ['Sarah V', 'Founder and CEO'], ['Henry N', 'Academics'], ['MarcAnthony A', 'Ambassadors'], ['Anushka P', 'Blog and content'],
  ['Manha S', 'Operations'], ['Anay S', 'Growth and outreach'], ['Sehar S', 'Social media'], ['Alejandra M', 'Title 1 schools'],
];

/** Ambassadors named on the published team page, by place. */
export const ambassadors: { code: string; place: string; people: string[] }[] = [
  { code: 'TX', place: 'Texas', people: ['Aahana K', 'Jade I', 'Suleiman N', 'Aashmi G'] },
  { code: 'CA', place: 'California', people: ['Shreya N', 'Kenneth Y', 'Nolan Y'] },
  { code: 'GA', place: 'Georgia', people: ['Nehaa S', 'Mithun K', 'Lehana G'] },
  { code: 'NJ', place: 'New Jersey', people: ['Shreyan N', 'Anay P'] },
  { code: 'CO', place: 'Colorado', people: ['Hreem P'] },
  { code: 'DE', place: 'Delaware', people: ['Shlok S'] },
  { code: 'IN', place: 'Indiana', people: ['Adithya G'] },
  { code: 'MD', place: 'Maryland', people: ['Amaria V'] },
  { code: 'MN', place: 'Minnesota', people: ['Siyonna S'] },
  { code: 'ON', place: 'Ontario, Canada', people: ['Iccha B'] },
];

export type RoleId = 'student' | 'mentor' | 'chapter' | 'ambassador' | 'council';
export interface Role {
  id: RoleId; name: string; verb: string; line: string; who: string; needs: string[]; asks: string[]; next: string; href: string; action: string;
}
export const roles: Role[] = [
  {
    id: 'student', name: 'Student researcher', verb: 'Research', line: 'Work on a project with a mentor, or join a research pod.',
    who: 'High school students in grades 9 to 12, anywhere. No research experience needed.',
    needs: ['A computer and internet access. Everything is online.', 'Weekly time that fits your school schedule.', 'A reply to your mentor’s first email within 48 hours.'],
    asks: ['Name, email and grade', 'Research areas that interest you', 'The mentor you would like, and what to do if they are full', 'One-on-one, pod, or both', 'Your weekly availability', 'A few sentences on why you want to join'],
    next: 'Project MARS assigns mentors by availability. Your mentor emails you to set up the first session.',
    href: forms.student, action: 'Open the student form',
  },
  {
    id: 'mentor', name: 'Research mentor', verb: 'Mentor', line: 'Guide a student or a pod through a project.',
    who: 'High school, undergraduate and graduate students, and professors, with research experience.',
    needs: ['Two hours a month for each student or pod.', 'Research experience you can teach from.'],
    asks: ['Name, email and academic level', 'School or university', 'Your research expertise and experience', 'Days, times and how many students you can take', 'Pod, one-on-one, or either'],
    next: 'The form links to a mentorship information packet with the details.',
    href: forms.mentor, action: 'Open the mentor form',
  },
  {
    id: 'chapter', name: 'Chapter founder', verb: 'Start a chapter', line: 'Bring Project MARS to your school or city.',
    who: 'Students ready to lead a local team.',
    needs: ['Recruit students and mentors, and run local research pods.', 'Organize events and local fundraising.', 'Report to central leadership and follow its guidelines.'],
    asks: ['Contact details and location', 'A proposed chapter name and the community it serves', 'Your vision for the chapter', 'Experience leading projects or teams', 'Local connections and co-founders, if you have them'],
    next: 'You receive an email guide. Successful applicants then go through onboarding.',
    href: forms.chapter, action: 'Open the chapter form',
  },
  {
    id: 'ambassador', name: 'Ambassador', verb: 'Be an ambassador', line: 'Spread the word and help other students learn research.',
    who: 'Motivated high school students.',
    needs: ['Promote Project MARS at your school or online.', 'Host outreach events for your peers.'],
    asks: ['Name, email, grade and school', 'Clubs and organizations you belong to', 'Why you want to be an ambassador', 'Whether you are comfortable sharing on social media'],
    next: 'The team follows up by email.',
    href: forms.ambassador, action: 'Open the ambassador form',
  },
  {
    id: 'council', name: 'Executive Council', verb: 'Join the council', line: 'Help set the direction of the whole organization.',
    who: 'Students who want to lead at the national level.',
    needs: ['Work on mentorship, research programming, outreach, partnerships, communications or community engagement.'],
    asks: ['Roles and responsibilities are listed on the official application form.'],
    next: 'Email the team and ask for the council application form.',
    href: `mailto:${org.email}?subject=Executive%20Council%20application`, action: 'Email about the council',
  },
];
export const role = (id: RoleId) => roles.find((r) => r.id === id)!;

export const faqGroups: { name: string; items: [string, string][] }[] = [
  { name: 'Joining', items: [
    ['Who can join?', 'High school students from anywhere. You do not need research experience, and the whole program is online.'],
    ['Does it cost anything?', 'One-on-one mentorship is free. If you are unsure about anything else, email before you apply.'],
    ['Can I choose my mentor?', 'You can name a preferred mentor on the form. Placement depends on who is available, and you can say whether you would rather wait or start with someone else.'],
    ['When do research pods open?', 'Pods open during application periods. The student form shows whether they are open now.'],
  ] },
  { name: 'Doing the research', items: [
    ['What do pods work on?', 'Literature reviews and analysis of existing data. Current focuses are health care equality, biotechnology and health sciences, and broader interests are welcome.'],
    ['How long does it take?', 'Science Fair and Journal Research are planned for six to eight weeks. You can also take science fair lessons at your own pace.'],
    ['Will my paper be published?', 'Mentors help you prepare and submit it, to the Project MARS online journal or to outside high school journals. Acceptance is up to the journal.'],
    ['What if my project involves people, animals or hazardous materials?', 'Get the right approvals and supervision before you start. Science fairs require forms to be complete before any experiment begins.'],
  ] },
  { name: 'The organization', items: [
    ['Is Project MARS part of a school or university?', 'No. It is an independent nonprofit started by high school students.'],
    ['Do I get volunteer hours?', 'Yes. Participants receive documented volunteer hours for their contributions.'],
    ['What is the work on research funding?', 'Project MARS raises awareness of federal research funding cuts and is working on ways to support affected research institutions.'],
  ] },
];

export const speakers = 'Every month, Project MARS hosts guest speakers from science and medicine. Accepted students can send in questions, and recordings are shared on social media.';
export const partner = { name: 'The HEAL Project', full: 'Health Education Access League', text: 'A student-led organization that gives teens free resources on health and STEM.' };
export const articles = [
  { title: '6 Steps to a Successful Review Paper', topic: 'Research skills', href: org.blog + 'posts/skills-review-paper.html' },
  { title: 'The Effect of Chronic Illness on Children', topic: 'Pediatrics', href: org.blog + 'posts/pediatrics-chronic-illness.html' },
  { title: 'Fundraising for Federal Research Cuts', topic: 'Public policy', href: org.blog + 'posts/policy-fundraising.html' },
];

export type Route = 'home' | 'programs' | 'mentors' | 'about' | 'join' | 'privacy';
export const routes: Route[] = ['home', 'programs', 'mentors', 'about', 'join', 'privacy'];
export const meta: Record<Route, { title: string; description: string }> = {
  home: { title: 'Project MARS: research mentorship for high school students', description: 'Project MARS, the Medical Association of Research and Science, pairs high school students with research mentors. Online, open to beginners, with free one-on-one mentoring.' },
  programs: { title: 'Programs | Project MARS', description: 'Three research programs for high school students: Introduction to Research, Science Fair and High School Journal Research, with week-by-week schedules.' },
  mentors: { title: 'Mentors | Project MARS', description: 'Meet the Project MARS mentors and find one by research field, from neuroscience to environmental chemistry.' },
  about: { title: 'About | Project MARS', description: 'Project MARS is a student-led organization founded in Cumming, Georgia, that opens up research and mentorship to high school students. Who runs it, common questions and how to get in touch.' },
  join: { title: 'Join | Project MARS', description: 'How to apply to Project MARS as a student researcher, mentor, chapter founder or ambassador, and what each form asks.' },
  privacy: { title: 'Privacy and credits | Project MARS', description: 'What this site does and does not collect, where applications go, and credits for images, type and code.' },
};
export const privacy: [string, string][] = [
  ['This site collects nothing', 'There are no accounts, cookies, analytics or trackers here, and no form on this site stores what you type.'],
  ['Applications go to Google Forms', 'Each application button opens a Google Form run by Project MARS. What you enter there is held by Google and read by the Project MARS team. Look at the questions first, and share only what they ask for.'],
  ['If you are under 18', 'Talk to a parent or guardian before you send personal details, and include them in arrangements with a mentor.'],
  ['Asking about your information', `To see, correct or delete something you submitted, email ${org.email}.`],
];

/** The address of a mentor on the mentors page. */
export const slug = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, '-');
