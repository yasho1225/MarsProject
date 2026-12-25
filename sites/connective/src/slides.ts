/** Real stained slides, mostly connective tissue. x and y are the point kept in view when an image is cropped. */
export interface Slide { file: string; x: number; y: number; w: number; name: string; by: string; url: string }
const lib = 'Bioscience Image Library by Fayette Reynolds';
const nci = 'National Cancer Institute';
const p = (slug: string) => `https://unsplash.com/photos/${slug}`;
export const slides = {
  collagen: { file: 'collagen', x: 0.5, y: 0.5, w: 2600, name: 'Collagen fibers', by: lib, url: p('microscopic-view-of-pink-collagen-fibers-in-connective-tissue-1zIlR_Jq0ZU') },
  arch: { file: 'arch', x: 0.5, y: 0.5, w: 2200, name: 'Hyaline cartilage', by: lib, url: p('connective-tissue-hyaline-cartilage-GeAavw01dcc') },
  growth: { file: 'growth', x: 0.6, y: 0.4, w: 1800, name: 'Developing hyaline cartilage', by: lib, url: p('connective-tissue-developing-hyaline-cartilage-AcZj5r7jXiY') },
  muscle: { file: 'muscle', x: 0.6, y: 0.5, w: 1800, name: 'Skeletal muscle fibers', by: lib, url: p('muscle-tissue-skeletal-muscle-fibers-ZHIwUItZpaU') },
  waves: { file: 'waves', x: 0.5, y: 0.5, w: 2200, name: 'White fibrous connective tissue', by: lib, url: p('connective-tissue-white-fibrous-connective-er0EzjhBbP4') },
  pinkfib: { file: 'pinkfib', x: 0.72, y: 0.4, w: 1800, name: 'Pink fibers and cells', by: lib, url: p('microscopic-view-of-pink-fibers-and-dark-dots-heMnysO6PeQ') },
  blood: { file: 'blood', x: 0.5, y: 0.5, w: 1800, name: 'Red blood cells and leukocytes', by: lib, url: p('microscopic-view-of-red-blood-cells-and-leukocytes-tWRfk8Rx0O0') },
  wmuscle: { file: 'wmuscle', x: 0.6, y: 0.5, w: 1800, name: 'Whole skeletal muscle', by: lib, url: p('muscle-tissue-cross-section-whole-skeletal-muscle-1ELItkFw8bM') },
  neuron: { file: 'neuron', x: 0.47, y: 0.45, w: 1800, name: 'Spinal cord motor neuron', by: lib, url: p('nervous-tissue-spinal-cord-motor-neuron-WkDk5Dt3tk0') },
  bud: { file: 'bud', x: 0.45, y: 0.5, w: 1800, name: 'Plant tissue with cells', by: lib, url: p('microscopic-view-of-plant-tissue-with-cells-QXug_1QuM90') },
  ridge: { file: 'ridge', x: 0.5, y: 0.3, w: 1800, name: 'Plant stem, outer edge', by: lib, url: 'https://images.unsplash.com/photo-1716836089578-b858ba28d394' },
  cells: { file: 'cells', x: 0.6, y: 0.42, w: 1800, name: 'Stained cells', by: nci, url: p('green-plant-with-water-droplets-NbZQYileaOI') },
  web: { file: 'web', x: 0.33, y: 0.4, w: 2200, name: 'Fluorescent strands', by: nci, url: p('purple-and-white-abstract-painting-kk-9vQ0pFxM') },
} satisfies Record<string, Slide>;
const base = `${import.meta.env.BASE_URL}slides/`;
export const src = (s: Slide) => `${base}${s.file}.webp`;
export const srcSet = (s: Slide) => `${base}${s.file}-800.webp 800w, ${base}${s.file}-1200.webp 1200w, ${src(s)} ${s.w}w`;
export const near = `${base}near.webp`;
/** Everything an <img> needs to show a slide cropped around its point of interest. */
export const pic = (s: Slide, sizes = '100vw') => ({ src: src(s), srcSet: srcSet(s), sizes, width: s.w, height: Math.round(s.w * 0.5636), style: { objectPosition: `${s.x * 100}% ${s.y * 100}%` } });
