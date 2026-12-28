/** Scale from the 5 cm bar in NASA's PIA17062: 470 pixels of 4372, so the picture is 465 mm wide. Points are shares of the picture. */
type Pt = { x: number; y: number };
export const WIDTH_MM = 465;
const S = (x1: number, y1: number, x2: number, y2: number): [Pt, Pt] => [{ x: x1 / 1800, y: y1 / 885 }, { x: x2 / 1800, y: y2 / 885 }];
export const grain = S(643, 180, 736, 192);
export const stones = [S(386, 134, 469, 141), S(637, 104, 677, 106), S(594, 142, 616, 143), S(586, 236, 652, 226), S(1027, 170, 1068, 178), S(851, 668, 888, 672), S(888, 571, 948, 572), S(96, 533, 136, 535), S(424, 535, 446, 535)];
