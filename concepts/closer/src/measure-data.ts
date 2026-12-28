/**
 * Scale: NASA's PIA16188 shows the same rock with a 1 cm bar, 39 pixels long. PIA16189 is that view 2.52 times larger, so 98 pixels
 * are 1 cm and this 794 pixel crop is 81 mm wide. NASA also marks one stone in it as about 1 cm across, which agrees.
 * Points are shares of the picture.
 */
export interface Pt { x: number; y: number }
export const WIDTH_MM = 81;
const S = (x1: number, y1: number, x2: number, y2: number): [Pt, Pt] => [{ x: (x1 - 6) / 1191, y: y1 / 1380 }, { x: (x2 - 6) / 1191, y: y2 / 1380 }];
export const first = S(102, 1122, 231, 1090);
export const stones = [S(178, 306, 279, 300), S(345, 816, 421, 772), S(609, 716, 687, 718), S(352, 1176, 443, 1188), S(849, 112, 981, 108), S(318, 1258, 387, 1258), S(566, 652, 602, 712), S(66, 612, 170, 628)];
