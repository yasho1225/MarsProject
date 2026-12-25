export type PageId = 'home' | 'programs' | 'mentors' | 'about' | 'volunteer' | 'questions' | 'notes';

/** One stain: how the page and the specimen are colored together. */
export interface Stain {
  paper: string; ink: string; label: string; soft: string;
  sheath: string; pith: [string, string, string, string]; core: string; accent: string; drop: string;
}

const methylene: Stain = {
  paper: '#eef1f7', ink: '#15194d', label: '#b4c1f3', soft: '#dce3f8',
  sheath: '#e63c2c', pith: ['#cbd5f7', '#b9c6f3', '#dae1fa', '#a9b8ef'], core: '#6576d2', accent: '#ffbca6', drop: '#f0563f'
};
const green: Stain = {
  paper: '#f0f6f2', ink: '#0b3a35', label: '#9fd3bf', soft: '#d6ebe1',
  sheath: '#dd3a2b', pith: ['#c9e6d9', '#b4dccb', '#dcefe6', '#a0d1bd'], core: '#5da68f', accent: '#f8b473', drop: '#f08a3c'
};
const orange: Stain = {
  paper: '#fdf3ec', ink: '#4a0f16', label: '#f9a77c', soft: '#fbdcc8',
  sheath: '#c2181f', pith: ['#f99f74', '#f68558', '#fbb792', '#f3703f'], core: '#e04b2b', accent: '#ffe0c4', drop: '#ffe9d6'
};
const eosin: Stain = {
  paper: '#faf2f5', ink: '#33134a', label: '#f2b3c6', soft: '#f8dbe4',
  sheath: '#cf1d4a', pith: ['#f7ced9', '#f3b9c9', '#fae0e7', '#eea5b9'], core: '#a58ad0', accent: '#c9b4ea', drop: '#8a63c4'
};
const violet: Stain = {
  paper: '#f7f6ee', ink: '#2d1a4d', label: '#f3d04a', soft: '#f6e9ac',
  sheath: '#6a3aa8', pith: ['#f8e08a', '#f5d564', '#faeaae', '#f1c840'], core: '#a988d6', accent: '#ffffff', drop: '#8d5cc9'
};

export const stains: Record<PageId, Stain> = {
  home: methylene, programs: green, mentors: orange, about: eosin, volunteer: violet, questions: methylene, notes: methylene
};
