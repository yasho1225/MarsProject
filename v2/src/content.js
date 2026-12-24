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
  { id: 'intro', name: 'Introduction to Research', time: null, weeks: 'Length varies', desc: 'New to this? Learn to read studies, ask a question you can investigate and choose a method.', outcomes: ['Scientific literature & literature reviews', 'Research questions & study design', 'Data interpretation & ethical practice'] },
  { id: 'fair', name: 'Science Fair', time: 'About 6–8 weeks, flexible', weeks: '6–8 weeks', desc: 'Build an experiment or a computer project, then practice presenting it to judges.', outcomes: ['Project planning & science fair forms', 'Experiment design & data visualization', 'Presentation & judging preparation'] },
  { id: 'journal', name: 'High School Journal Research', time: 'About 6–8 weeks, flexible', weeks: '6–8 weeks', desc: 'Write a research paper with guidance and get it ready to submit. Publication isn’t guaranteed.', outcomes: ['Research proposal & data analysis', 'Manuscript writing & feedback', 'Publication and peer-review guidance'] }
];
export const steps = [
  {word:'Question', title:'Choose a research path.', desc:'Explore your interests and apply as a researcher. Select the topics and mentorship format that work for you.', short:'Pick a topic you care about and apply. The form asks for your grade, your topic and whether you want one-on-one or a small group.', prompt:'What do you want to understand?', note:'Start with curiosity. Refine an idea into a question you can investigate.'},
  {word:'Method', title:'Connect with a mentor.', desc:'Accepted students may receive guidance in individual sessions or research pods, subject to availability.', short:'If you’re accepted, you’re matched with an available mentor. Meet one-on-one, or ask for a small group. Answer the match email within 48 hours to keep your place.', prompt:'How will you investigate it?', note:'With guidance, choose a thoughtful approach and make a plan.'},
  {word:'Evidence', title:'Develop your research.', desc:'Learn to evaluate literature, plan your approach, analyze evidence, and build a project with feedback.', short:'Judge published studies, plan your approach and analyze what you find. Your mentor gives feedback as you go.', prompt:'What does the evidence tell you?', note:'Collect, analyze, and evaluate information with care.'},
  {word:'Findings', title:'Communicate your findings.', desc:'Work toward an abstract, paper, and virtual presentation. Explore science fairs or journal submission with your mentor.', short:'Write an abstract and a paper, then present online. Your mentor can help you enter a science fair or submit to a journal.', prompt:'What did you discover?', note:'Share your scientific reasoning, results, and next questions.'}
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
  ['Who can apply?','High school students in grades 9 to 12, from anywhere.'],
  ['What happens after I apply?','Project MARS emails you to connect you with a mentor. Reply within 48 hours, or your place goes to someone else.'],
  ['Do I need research experience?','No. Project MARS doesn’t ask high school applicants for prior research experience.'],
  ['Do I need to attend in person?','No. Project MARS runs its research programs online. Check the official site for how each one meets.'],
  ['What is a research pod?','A small group of students with similar interests who work on one project together, often by reviewing published studies or analyzing existing data. Check the official website for current pods.'],
  ['Can I choose my mentor?','You can name a preferred mentor when you apply. Project MARS makes the final match, based on who’s available.'],
  ['Can I publish my research?','You can try. A mentor can help you prepare and submit a paper, but the journal decides what it publishes.'],
  ['Is there a fee for one-on-one mentorship?','One-on-one research sessions are free. Confirm any other costs or requirements directly with Project MARS.'],
  ['What about safety and research approval?','Mentorship is educational, not medical advice or authorization to conduct a study. Before working with people, animals, sensitive data or hazardous materials, obtain applicable approvals, consent and supervision.']
];
// Example research questions. Illustrations of a field, not Project MARS results.
export const topics = [
  { name:'Neuroscience', question:'How does sleep shape memory?', note:'Compare findings from published neuroscience studies.' },
  { name:'Public health', question:'How does place influence health?', note:'Start with public community-health reports and published statistics.' },
  { name:'Environment', question:'What makes some city blocks hotter than others?', note:'Compare public temperature records with maps of trees and buildings.' }
];
