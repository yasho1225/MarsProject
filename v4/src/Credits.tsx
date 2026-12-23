import { links } from './content';

export default function Credits() {
  return (
    <main id="main" className="credits" tabIndex={-1}>
      <h1>Photo credit and privacy</h1>
      <h2>The photograph</h2>
      <p>It’s a real microscope photograph of human cells (a lab-grown line called U2OS), taken for the JUMP Cell Painting project. It wasn’t made with AI, and it isn’t Project MARS students’ work. The conversation beside it is an example we wrote.</p>
      <p>A microscope records each stain as a separate black-and-white photo. We colored three of them: yellow for the cell body, plum for the mitochondria and teal for the nucleus. We also adjusted contrast and cropped. No cells were added, moved or removed.</p>
      <p>Source: JUMP Cell Painting dataset cpg0016, from the <a href="https://registry.opendata.aws/cellpainting-gallery/">Cell Painting Gallery</a> on the Registry of Open Data on AWS, shared under CC0 1.0. Please cite Chandrasekaran et al. (2023) for the dataset and <a href="https://arxiv.org/abs/2402.02203">Weisbart et al. (2024)</a> for the gallery.</p>
      <h2>Privacy</h2>
      <p>This site sets no cookies and runs no analytics. If you type a question, it goes straight to your own email app and isn’t saved here. The links to apply open the official Project MARS website, which has its own practices.</p>
      <h2>Type and color</h2>
      <p>STIX Two Text, a typeface made for scientific papers, and Nothing You Could Do, a handwriting typeface by Kimberly Geswein. Both are under the SIL Open Font License. The colors are combination 168 in Sanzo Wada’s <cite>A Dictionary of Colour Combinations</cite>.</p>
      <h2>About this site</h2>
      <p>This is an independent design concept by BotWeb, not the official Project MARS website. Program details come from Project MARS’s own pages and may change. We haven’t independently checked its figures of 150 researchers and 32 states. Check the <a href={links.official}>official site</a> before you apply.</p>
    </main>
  );
}
