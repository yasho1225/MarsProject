import type { PhotoId } from './photos';

/**
 * Pictures of the dive, each at its true size around one stone at Hottah.
 *   w           width of the picture on the ground, in meters
 *   x, y        where the stone (or, from orbit, the landing site) sits inside the picture, from 0 to 1
 *   from, full  how much of the window the picture must fill before it starts to show, and before it is solid
 * Where the sizes come from: the map is 1 km per pixel; Gale was matched to the map; the elevation map has degree marks;
 * the orbit pictures and Hottah have NASA's own scale bars. From orbit, places agree to within a few hundred meters.
 */
export interface Layer { photo: PhotoId; w: number; x: number; y: number; from: number; full: number }
export const layers: Layer[] = [
  { photo: 'planet', w: 7.8e6, x: 0.5, y: 0.5, from: 0, full: 0.01 },
  { photo: 'region', w: 1.3e6, x: 0.5, y: 0.5, from: 0.5, full: 1 },
  { photo: 'gale', w: 201500, x: 0.385, y: 0.256, from: 0.25, full: 0.6 },
  { photo: 'fan', w: 24760, x: 0.713, y: 0.724, from: 0.3, full: 0.85 },
  { photo: 'rover', w: 153, x: 0.762, y: 0.575, from: 0.12, full: 0.7 },
  { photo: 'slabwide', w: 1.027, x: 0.267, y: 0.191, from: 0.1, full: 0.7 },
  { photo: 'slab', w: 0.465, x: 0.3824, y: 0.1101, from: 0.35, full: 0.85 },
  { photo: 'stone', w: 0.2127, x: 0.486, y: 0.42, from: 0.6, full: 0.9 },
];

/** width: meters across the window. photo + look: the point of that picture in the middle of the view. */
export interface Beat { step: string; line: string; width: number; photo: PhotoId; look: [number, number] }
export const beats: Beat[] = [
  { step: 'Ask', width: 5.0e6, photo: 'planet', look: [0.5, 0.5], line: 'Mars is cold and dry today. Old valleys, mapped from orbit, raise a question worth years of work.' },
  { step: 'Read', width: 215000, photo: 'gale', look: [0.5, 0.48], line: 'Start with what others already know. Gale crater is 154 km wide, and the layers in its mountain keep a record of the past.' },
  { step: 'Plan', width: 17500, photo: 'fan', look: [0.5, 0.45], line: 'An elevation map shows a fan of sediment below a channel. Running water leaves that shape. It is a good reason to look here, and not yet proof.' },
  { step: 'Look', width: 118, photo: 'rover', look: [0.6, 0.52], line: 'Curiosity lands in August 2012 and starts to drive. From orbit its tracks are two thin lines. The answer has to come from the ground.' },
  { step: 'Measure', width: 0.38, photo: 'slab', look: [0.6, 0.27], line: 'A broken slab, named Hottah, turns out to be gravel turned to stone. Some pieces are round, and too heavy for wind to carry.' },
  { step: 'Publish', width: 0.12, photo: 'stone', look: [0.486, 0.42], line: 'Round pebbles mean a stream. The team estimates how deep and fast it ran, and publishes in Science in 2013 so others can check.' },
];
