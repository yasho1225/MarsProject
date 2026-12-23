// The private concept points to the organization, not directly to applicant-data forms.
export const links = {
  official: 'https://projectmars.squarespace.com/',
  student: 'https://projectmars.squarespace.com/services',
  mentor: 'https://projectmars.squarespace.com/services',
  chapter: 'https://projectmars.squarespace.com/start-a-chapter',
  services: 'https://projectmars.squarespace.com/services',
  profiles: 'https://projectmars.squarespace.com/team',
  faq: 'https://projectmars.squarespace.com/faqs-3',
  researchRules: 'https://www.societyforscience.org/isef/international-rules/rules-for-all-projects/',
  email: 'mailto:med.assoc.research.science@gmail.com'
};
export const tracks = [
  { id:'intro', type:'New to research', name:'Introduction to Research', subtitle:'Learn the fundamentals', meta:'For students just getting started', title:'Turn a question into a project.', desc:'Learn how to turn a question into a research project, read scientific literature and choose a method.', outcomes:['Scientific literature & literature reviews','Research questions & study design','Data interpretation & ethical practice']},
  { id:'fair', type:'Build an experiment', name:'Science Fair', subtitle:'Design, test and present', meta:'Estimated 6–8 weeks · Flexible pacing', title:'Take your idea to the science fair.', desc:'Build a computational or experimental project with guidance on methodology, analysis and presentation.', outcomes:['Project planning & science fair forms','Experiment design & data visualization','Presentation & judging preparation']},
  { id:'journal', type:'Write and submit', name:'High School Journal Research', subtitle:'Share your research findings', meta:'Estimated 6–8 weeks · Flexible pacing', title:'Make your findings worth sharing.', desc:'Develop your scientific writing and receive guidance on preparing and submitting a research manuscript. Publication is not guaranteed.', outcomes:['Research proposal & data analysis','Manuscript writing & feedback','Publication and peer-review guidance']}
];
export const steps = [
  {word:'Question', title:'Choose a research path.', desc:'Explore your interests and apply as a researcher. Select the topics and mentorship format that work for you.', short:'Pick a topic you care about and apply.', prompt:'What do you want to understand?', note:'Start with curiosity. Refine an idea into a question you can investigate.'},
  {word:'Method', title:'Connect with a mentor.', desc:'Accepted students may receive guidance in individual sessions or research pods, subject to availability.', short:'Accepted students may be guided one-on-one or in a group, if a mentor is available.', prompt:'How will you investigate it?', note:'With guidance, choose a thoughtful approach and make a plan.'},
  {word:'Evidence', title:'Develop your research.', desc:'Learn to evaluate literature, plan your approach, analyze evidence, and build a project with feedback.', short:'Read, plan and study the evidence, with feedback as you go.', prompt:'What does the evidence tell you?', note:'Collect, analyze, and evaluate information with care.'},
  {word:'Findings', title:'Communicate your findings.', desc:'Work toward an abstract, paper, and virtual presentation. Explore science fairs or journal submission with your mentor.', short:'Work toward a paper and a presentation you can share.', prompt:'What did you discover?', note:'Share your scientific reasoning, results, and next questions.'}
];
// Illustrative research fields (not a roster or a promise of placement).
export const fields = [
  ['Neuroscience & psychology','Cognition, sleep, memory and behavior','neuroscience brain psychology biology'],
  ['Public health & health equity','Community health, health disparities and maternal health','public health healthcare epidemiology medicine'],
  ['Environmental science','Water quality, ecosystems and environmental chemistry','environmental water chemistry climate'],
  ['Molecular biology & biotechnology','Genetics, microbiology and computational biology','biology biotechnology genetics medicine'],
  ['Physical sciences & policy','Physics, quantitative methods and public policy','physics policy computation'],
  ['Biomedical research','Regenerative medicine, biomedical engineering and oncology','medicine biomedical science chemistry biology']
];
export const faqs = [
  ['Do I need research experience?','Project MARS says no prior research experience is required for high-school applicants.'],
  ['Do I need to attend in person?','Project MARS describes its research programs as virtual; confirm participation arrangements on its official site.'],
  ['What is a research pod?','Research pods bring students with similar interests together to collaborate on a research project, often using literature reviews or secondary data analysis. Check current pod availability on the official website.'],
  ['Can I choose my mentor?','The official student form allows applicants to express a mentor preference. Availability and placement are determined by Project MARS.'],
  ['Can I publish my research?','Mentors can guide manuscript preparation and journal submission. Publication is subject to the journal’s review and acceptance process.'],
  ['Is there a fee for one-on-one mentorship?','One-on-one research sessions are free. Confirm any other costs or requirements directly with Project MARS.'],
  ['What about safety and research approval?','Mentorship is educational, not medical advice or authorization to conduct a study. Before working with people, animals, sensitive data or hazardous materials, obtain applicable approvals, consent and supervision.'],
  ['How do I get involved beyond research?','Visit the official website for mentor and chapter opportunities and eligibility requirements.']
];
// Example research questions. Illustrations of a field, not Project MARS results.
export const topics = [
  { name:'Neuroscience', question:'How does sleep shape memory?', note:'Compare findings from published neuroscience studies.' },
  { name:'Public health', question:'How does place influence health?', note:'Start with public community-health reports and published statistics.' },
  { name:'Environment', question:'How does water quality shape ecosystems?', note:'Compare public water-quality reports with published ecology research.' }
];
