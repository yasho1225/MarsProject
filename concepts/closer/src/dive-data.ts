import type { PhotoId } from './photos';

/**
 * Pictures of the dive, each at its true size around one patch of gravel beside the rock called Link.
 *   w           width of the picture on the ground, in meters
 *   x, y        where that patch (or, from orbit, the landing site) sits inside the picture, from 0 to 1
 *   from, full  how much of the window the picture must fill before it starts to show, and before it is solid
 * Where the sizes come from: the map is 1 km per pixel; Gale was matched to the map; the elevation map has degree marks;
 * the wide orbit picture was matched to a NASA map with a 200 m bar; the close one comes from a camera with about 27 cm per pixel, and Link has NASA's own 1 cm bar. From orbit, places agree to within a few hundred meters.
 */
export interface Layer { photo: PhotoId; w: number; x: number; y: number; from: number; full: number }
export const layers: Layer[] = [
  { photo: 'planet', w: 7.8e6, x: 0.5, y: 0.5, from: 0, full: 0.01 },
  { photo: 'region', w: 1.3e6, x: 0.5, y: 0.5, from: 0.5, full: 1 },
  { photo: 'gale', w: 201500, x: 0.394, y: 0.256, from: 0.25, full: 0.6 },
  { photo: 'fan', w: 24760, x: 0.7069, y: 0.724, from: 0.4, full: 0.75 },
  { photo: 'orbit', w: 1030, x: 0.303, y: 0.703, from: 0.05, full: 0.13 },
  { photo: 'rover', w: 153, x: 0.766, y: 0.576, from: 0.5, full: 0.95 },
  { photo: 'link', w: 0.246, x: 0.19, y: 0.36, from: 0, full: 0.01 },
  { photo: 'stone', w: 0.0909, x: 0.497, y: 0.482, from: 0.35, full: 0.95 },
];

/** width: meters across the window. photo + look: the point of that picture in the middle of the view, with another one for phones where needed. */
export interface Beat { step: string; line: string; you: string; note?: string; width: number; photo: PhotoId; look: [number, number]; phone?: [number, number] }
export const beats: Beat[] = [
  { step: 'Ask', width: 5.0e6, photo: 'planet', look: [0.5, 0.5], line: 'Mars is cold and dry today. Was it always? A map of the surface can raise that question. It cannot settle it.', you: 'you start with one question.' },
  { step: 'Read', width: 215000, photo: 'gale', look: [0.5, 0.48], line: 'Start with what others already know. Gale crater is 154 km wide, and the layers in its mountain keep a record of the past.', you: 'you read what researchers have published.' },
  { step: 'Plan', width: 17500, photo: 'fan', look: [0.5, 0.45], line: 'An elevation map shows a fan of sediment below a channel. Running water can leave that shape, so this is a good place to look.', you: 'you plan what to change and what to keep the same.', note: 'Red is high, blue is low' },
  { step: 'Look', width: 118, photo: 'rover', look: [0.6, 0.52], line: 'Curiosity lands in August 2012 and starts to drive. From orbit its tracks are two thin lines. The answer has to come from the ground.', you: 'you go and collect the data.', note: 'color exaggerated by NASA' },
  { step: 'Measure', width: 0.2, photo: 'link', look: [0.56, 0.42], phone: [0.42, 0.52], line: 'A broken slab, named Link, turns out to be gravel turned to stone. The pieces are rounded, and too big for wind to carry.', you: 'you turn data into numbers and a graph.' },
  { step: 'Publish', width: 0.082, photo: 'stone', look: [0.55, 0.5], line: 'Rounded pebbles point to a stream. The team works out how deep and fast it ran, and publishes in Science in 2013 so others can check.', you: 'you write it up and present it.' },
];
