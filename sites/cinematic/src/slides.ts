/** Real stained slides. x and y are the point of interest, used for cropping and as the place dye spreads from. */
export interface Slide { file: string; x: number; y: number; name: string; by: string; url: string }
const lib = 'Bioscience Image Library by Fayette Reynolds';
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;
const p = (slug: string) => `https://unsplash.com/photos/${slug}`;
export const slides = {
  neuron: { file: 'neuron', x: 0.62, y: 0.57, name: 'Spinal cord motor neuron', by: lib, url: p('nervous-tissue-spinal-cord-motor-neuron-wDH7c3pXkpY') },
  neuronWide: { file: 'neuron-wide', x: 0.47, y: 0.45, name: 'Spinal cord motor neuron, wider view', by: lib, url: p('nervous-tissue-spinal-cord-motor-neuron-WkDk5Dt3tk0') },
  pineWhole: { file: 'pine-whole', x: 0.485, y: 0.5, name: 'One-year pine stem, whole section', by: lib, url: u('1718719793887-05c5b97be2bb') },
  pineCambium: { file: 'pine-cambium', x: 0.5, y: 0.5, name: 'Growth layer of a five-year pine stem', by: lib, url: u('1718719793962-0d46196410db') },
  pineCork: { file: 'pine-cork', x: 0.42, y: 0.6, name: 'Cork in a three-year pine stem', by: lib, url: u('1718719793922-876bbaad3d5b') },
  stomata: { file: 'stomata', x: 0.5, y: 0.5, name: 'Sunflower stem', by: lib, url: u('1716836302835-b655639011c5') },
  cells: { file: 'cells', x: 0.5, y: 0.45, name: 'Cells under fluorescence', by: 'National Cancer Institute', url: p('black-pink-and-blue-floral-textile-c-wqrSCjVf4') },
  epithelium: { file: 'epithelium', x: 0.45, y: 0.5, name: 'Stratified squamous epithelium', by: lib, url: p('epithelial-tissues-stratified-squamous-epithelium-GAGetw-WkHs') },
  rings: { file: 'rings', x: 0.4, y: 0.6, name: 'Annual rings in a three-year pine stem', by: lib, url: u('1718719793973-8c0f78c4f05f') },
  villi: { file: 'villi', x: 0.32, y: 0.5, name: 'Villi in the digestive tract', by: lib, url: p('microscopic-view-of-villi-in-the-digestive-tract-mh7kstChDCc') },
  wood: { file: 'wood', x: 0.5, y: 0.6, name: 'Annual ring boundary in pine wood', by: lib, url: u('1718719793955-5ea0b90c124f') },
  nuclei: { file: 'nuclei', x: 0.5, y: 0.5, name: 'Plant cells with nuclei', by: lib, url: p('microscopic-view-of-plant-cells-with-nuclei-gs8Sy5sSATk') },
  myriophyllum: { file: 'myriophyllum', x: 0.35, y: 0.55, name: 'Water milfoil stem', by: lib, url: u('1716836089513-0c689cf25a96') },
  trifolium: { file: 'trifolium', x: 0.5, y: 0.47, name: 'Clover stem', by: lib, url: u('1716836089506-55387bec4c02') },
} satisfies Record<string, Slide>;
const base = `${import.meta.env.BASE_URL}slides/`;
export const src = (s: Slide) => `${base}${s.file}.webp`;
export const srcSet = (s: Slide) => `${base}${s.file}-800.webp 800w, ${base}${s.file}-1200.webp 1200w, ${src(s)} 1700w`;
/** Smallest file that still covers a box this many device pixels wide. */
export const srcFor = (s: Slide, px: number) => (px <= 800 ? `${base}${s.file}-800.webp` : px <= 1200 ? `${base}${s.file}-1200.webp` : src(s));
