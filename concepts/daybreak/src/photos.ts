/** Real photographs used on this site, made by scripts/planet.py. Cropped and resized only. */
import data from './photos.json';
export interface Photo { what: string; alt: string; credit: string; note?: string; id: string; page: string; sizes: number[]; ratio: number }
export type PhotoId = keyof typeof data;
export const photo = data as Record<PhotoId, Photo>;
export const src = (id: PhotoId, w?: number) => `${import.meta.env.BASE_URL}mars/${id}-${w ?? photo[id].sizes.at(-1)}.webp`;
export const srcSet = (id: PhotoId) => photo[id].sizes.map((w) => `${src(id, w)} ${w}w`).join(', ');
