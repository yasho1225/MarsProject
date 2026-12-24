// Applications are Project MARS's own Google Forms.
export const links = {
  student: 'https://docs.google.com/forms/d/e/1FAIpQLScg_24mhhUQUErXQmWX2_bS4yf56eLhugYZ_lTrLzNLHwO4vg/viewform',
  mentor: 'https://docs.google.com/forms/d/e/1FAIpQLSfD_J9ztaExkVHoC-wOjoe6PBdG1pZkQZ8cDFxmQWGeTwS9iw/viewform',
  chapter: 'https://docs.google.com/forms/d/e/1FAIpQLScXwOl2Kcri_By_tqvePYkEMwpG2jvj3US2NzTKxDUQNVLDGw/viewform',
  ambassador: 'https://docs.google.com/forms/d/1qy2s4TU5cjGS1uD12VRSmYfDVK3UsDu68ttJ9KdrTmw/viewform',
  people: 'people.html',
  blog: 'https://144234.github.io/Project-Mars-Blog/',
  instagram: 'https://www.instagram.com/project_mars09/',
  email: 'mailto:med.assoc.research.science@gmail.com'
};
export const tracks = [
  { id:'intro', type:'If you’re new to research', name:'Introduction to Research', subtitle:'Learn the fundamentals', meta:'Length varies · No experience needed', title:'Turn a question into a project.', desc:'Learn how to turn a question into a research project, read scientific literature and choose a method.', outcomes:['Scientific literature & literature reviews','Research questions & study design','Data interpretation & ethical practice']},
  { id:'fair', type:'If you have an idea to test', name:'Science Fair', subtitle:'Design, test and present', meta:'Estimated 6–8 weeks · Flexible pacing', title:'Take your idea to the science fair.', desc:'Build a computational or experimental project with guidance on methodology, analysis and presentation.', outcomes:['Project planning & science fair forms','Experiment design & data visualization','Presentation & judging preparation']},
  { id:'journal', type:'If you have findings to write up', name:'High School Journal Research', subtitle:'Share your research findings', meta:'Estimated 6–8 weeks · Flexible pacing', title:'Make your findings worth sharing.', desc:'Write up your research, with guidance on preparing and submitting the manuscript. Publication is not guaranteed.', outcomes:['Research proposal & data analysis','Manuscript writing & feedback','Publication and peer-review guidance']}
];
export const steps = [
  {word:'Apply', title:'Choose a research path.', desc:'Apply with the topics that interest you, and say which mentorship format you’d prefer.', prompt:'What do you want to understand?', note:'Start with curiosity. Refine an idea into a question you can investigate.'},
  {word:'Match', title:'Connect with a mentor.', desc:'If you’re accepted, you’re matched with an available mentor. Meet one-on-one, or ask to join a small research pod. ', rule:'Reply to your match email within 48 hours to keep your place.', prompt:'How will you investigate it?', note:'With guidance, choose a thoughtful approach and make a plan.'},
  {word:'Research', title:'Develop your research.', desc:'Learn to evaluate literature, plan your approach, analyze evidence, and build a project with feedback.', prompt:'What does the evidence tell you?', note:'Collect, analyze, and evaluate information with care.'},
  {word:'Share', title:'Communicate your findings.', desc:'Work toward an abstract, paper, and virtual presentation. Explore science fairs or journal submission with your mentor.', prompt:'What did you discover?', note:'Share your scientific reasoning, results, and next questions.'}
];
export const fields = [
  ['Neuroscience & psychology','Cognition, sleep, memory and behavior'],
  ['Public health & health equity','Community health, health disparities and maternal health'],
  ['Environmental science','Water quality, ecosystems and environmental chemistry'],
  ['Molecular biology & biotechnology','Genetics, microbiology and computational biology'],
  ['Physical sciences & policy','Physics, quantitative methods and public policy'],
  ['Biomedical research','Regenerative medicine, biomedical engineering and oncology']
];
export const faqs = [
  ['Who can apply?','High school students in grades 9 to 12, from anywhere. You don’t need any research experience.'],
  ['Is it free?','Yes. One-on-one mentorship is free.'],
  ['What happens after I apply?','We email you to connect you with a mentor. Reply within 48 hours, or your place goes to someone else.'],
  ['Do I need to attend in person?','No. All three programs run online.'],
  ['What is a research pod?','A small group of students with similar interests who work on one project together, often a literature review or a study of existing data. Pods open in cycles, and the application shows whether one is open.'],
  ['Can I choose my mentor?','You can name a mentor when you apply. Mentors only take as many students as they have time for, so you may be offered someone else.'],
  ['Can I publish my research?','You can try. A mentor can help you prepare and submit a paper, but the journal makes the decision. Publication is not guaranteed.'],
  ['What about safety and research approval?','Mentorship is educational, not medical advice or authorization to conduct a study. Before working with people, animals, sensitive data or hazardous materials, obtain applicable approvals, consent and supervision.']
];
