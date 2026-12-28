/**
 * Every photograph on this site, with its source and the words used for people who cannot see it.
 * Files are made by scripts/photos.py. Nothing here is generated or composited: pictures are cropped, resized and, where
 * `note` says so, given a transparent sky or soft edges so type or a wider map can sit behind them.
 */
export interface Photo { alt: string; what: string; credit: string; id: string; page: string; note?: string; sizes: number[]; ratio: number }
import data from './photos.json';
export type PhotoId = string & keyof typeof data;
export const photo = data as Record<PhotoId, Photo>;
export const src = (id: PhotoId, w?: number) => `${import.meta.env.BASE_URL}mars/${id}-${w ?? photo[id].sizes.at(-1)}.webp`;
export const srcSet = (id: PhotoId) => photo[id].sizes.map((w) => `${src(id, w)} ${w}w`).join(', ');
