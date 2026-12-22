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
  { id:'journal', type:'Write and publish', name:'High School Journal Research', subtitle:'Share your research findings', meta:'Estimated 6–8 weeks · Flexible pacing', title:'Make your findings worth sharing.', desc:'Develop your scientific writing and receive guidance on preparing and submitting a research manuscript. Publication is not guaranteed.', outcomes:['Research proposal & data analysis','Manuscript writing & feedback','Publication and peer-review guidance']}
];
export const steps = [
  {word:'Question', title:'Choose a research path.', desc:'Explore your interests and apply as a researcher. Select the topics and mentorship format that work for you.', prompt:'What do you want to understand?', note:'Start with curiosity. Refine an idea into a question you can investigate.'},
  {word:'Method', title:'Connect with a mentor.', desc:'Accepted students may receive guidance in individual sessions or research pods, subject to availability.', prompt:'How will you investigate it?', note:'With guidance, choose a thoughtful approach and make a plan.'},
  {word:'Evidence', title:'Develop your research.', desc:'Learn to evaluate literature, plan your approach, analyze evidence, and build a project with feedback.', prompt:'What does the evidence tell you?', note:'Collect, analyze, and evaluate information with care.'},
  {word:'Findings', title:'Communicate your findings.', desc:'Work toward an abstract, paper, and virtual presentation. Explore science fairs or journal submission with your mentor.', prompt:'What did you discover?', note:'Share your scientific reasoning, results, and next questions.'}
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
  ['Do I need research experience?','Project MARS says no prior research experience is required for high school applicants.'],
  ['Do I need to attend in person?','Project MARS describes its research programs as virtual; confirm participation arrangements on its official site.'],
  ['What is a research pod?','Research pods bring students with similar interests together to collaborate on a research project, often using literature reviews or secondary data analysis. Check current pod availability on the official website.'],
  ['Can I choose my mentor?','The official student form allows applicants to express a mentor preference. Availability and placement are determined by Project MARS.'],
  ['Can I publish my research?','Mentors can guide manuscript preparation and journal submission. Publication is subject to the journal’s review and acceptance process.'],
  ['Is there a fee for one-on-one mentorship?','One-on-one research sessions are free. Confirm any other costs or requirements directly with Project MARS.'],
  ['What about safety and research approval?','Mentorship is educational, not medical advice or authorization to conduct a study. Before working with people, animals, sensitive data or hazardous materials, obtain applicable approvals, consent and supervision.'],
  ['How do I get involved beyond research?','You can apply to be a mentor or start a chapter. Check eligibility requirements on the official website.']
];
// Example research questions, each paired with a real scientific image. Illustrations of a field, not Project MARS results.
export const topics = [
  { id:'neuroscience', name:'Neuroscience', query:'neuroscience', question:'How does sleep shape memory?', note:'Compare findings from published neuroscience studies.', src:'img/cajal.webp', w:842, h:1310, alt:'Santiago Ramón y Cajal’s ink drawing of branching Purkinje neurons on aged paper', title:'Purkinje neurons, 1899', credit:'Drawing by Santiago Ramón y Cajal, public domain', source:'https://commons.wikimedia.org/wiki/File:PurkinjeCell.jpg' },
  { id:'public-health', name:'Public health', query:'public health', question:'How does place influence health?', note:'Start with public community-health reports and published statistics.', src:'img/snow-map.webp', w:2000, h:1876, alt:'Historical London cholera map showing streets and marked locations', title:'London cholera map, 1854', credit:'Map by John Snow, public domain', source:'https://commons.wikimedia.org/wiki/File:Snow-cholera-map.jpg' },
  { id:'environment', name:'Environment', query:'environmental', question:'How does water quality shape ecosystems?', note:'Compare public water-quality reports with published ecology research.', src:'img/diatoms.webp', w:1100, h:722, alt:'Microscopic photograph of diverse diatoms with intricate silica structures', title:'Diatoms under a microscope, 1983', credit:'Micrograph by Gordon T. Taylor / NOAA, US public domain', source:'https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg' }
];
// Research imagery used as art direction. `what` says plainly what the viewer is looking at.
const sk = 'https://gitlab.com/scikit-image/data';
export const plates = {
  retina: { what:'A human retina, photographed through the pupil.', credit:'Photograph by Mikael Häggström, CC0', source:'https://commons.wikimedia.org/wiki/File:Fundus_photograph_of_normal_left_eye.jpg' },
  lily: { what:'The stem of a lily of the valley, in cross-section.', credit:'Confocal image by Genevieve Buckley, CC0. Color added.', source:sk },
  cells: { what:'One layer of cells, imaged at many depths. Membranes are shown in copper, nuclei in green.', credit:'Allen Institute for Cell Science, CC0. Color added.', source:sk },
  skin: { what:'Human skin in cross-section, stained and magnified ten times.', credit:'Micrograph by Kilbad, public domain', source:'https://commons.wikimedia.org/wiki/File:Normal_Epidermis_and_Dermis_with_Intradermal_Nevus_10x.JPG' },
  kidney: { what:'Mouse kidney tissue. The round knots are where blood is filtered.', credit:'Confocal image by Genevieve Buckley, CC0. Color added.', source:sk },
  nuclei: { what:'Nuclei of human cells grown in culture.', credit:'Jason Moffat via CellProfiler, CC0. Color added.', source:'https://cellprofiler.org/examples/#human-cells' }
};
