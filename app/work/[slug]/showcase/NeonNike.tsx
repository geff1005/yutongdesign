/* eslint-disable @next/next/no-img-element */
import "./neon-nike.css";

const AT = "/work/neon-nike";

// Width over height of each drawn mark.
const MARKS = {
  logo: 2.3067,
  pin: 0.9752,
  star: 0.9014,
  flower: 1.036,
  n: 0.7797,
  tri: 1.0,
  smile: 1.0588,
  heart: 1.1951,
  sad: 1.0588,
};
type Mark = keyof typeof MARKS;

function Mark({ name }: { name: Mark }) {
  const url = `url(${AT}/mark-${name}.png)`;
  return <i className="nn-mark" aria-hidden style={{ aspectRatio: MARKS[name], maskImage: url, WebkitMaskImage: url }} />;
}

const SHAPES: [string, Mark][] = [
  ["#31FF0E", "pin"],
  ["#FFE792", "star"],
  ["#FF7A6B", "flower"],
  ["#7EFFD8", "n"],
  ["#66C8FF", "tri"],
];
const NEONS = ["#FF4848", "#FFE792", "#C8FF91", "#7EFFD8", "#66C8FF", "#8F1EFF"];
const ROW: Mark[] = ["pin", "tri", "smile", "star", "heart", "flower", "sad", "n"];
const PATTERN = Array.from({ length: 40 }, (_, at) => ROW[((at % 8) + Math.floor(at / 8) * 3) % 8]);
const POSTERS = ["main", "detail-1", "detail-2", "face"];

export const NEON_NIKE_SECTIONS = [
  { id: "blocks", label: "Start with blocks" },
  { id: "shapes", label: "Five shapes" },
  { id: "colour", label: "Colour" },
  { id: "pattern", label: "Pattern" },
  { id: "product", label: "On the product" },
  { id: "posters", label: "Line posters" },
];

function Words({ id, title, children }: { id: string; title: string; children: string }) {
  return (
    <section id={id} className="case-section nn-words">
      <h2 className="case-h2">{title}</h2>
      <p className="case-paragraph">{children}</p>
    </section>
  );
}

// The identity, step by step, on wide boards.
export function NeonNikeShowcase() {
  return (
    <div className="nn">
      <div className="nn-board nn-logo" role="img" aria-label="The Nike Neon logo in green blocks on black">
        <Mark name="logo" />
      </div>
      <Words id="blocks" title="Start with blocks">
        I studied Nike ISPA, where shoes are made from found parts. So I built the letters the same way, from squares, circles and steps.
      </Words>
      <img className="nn-board" src={`${AT}/build.jpg`} alt="The logo on its drawing grid" loading="lazy" />
      <Words id="shapes" title="Five shapes">
        Some parts of the letters became shapes of their own. The pinwheel is an old Nike mark.
      </Words>
      <div className="nn-board nn-five">
        {SHAPES.map(([colour, name]) => (
          <div key={name} style={{ background: colour }}>
            <Mark name={name} />
          </div>
        ))}
      </div>
      <Words id="colour" title="One green, six neons">
        Green and black do most of the work. The neon stripe is for moments that need light.
      </Words>
      <div className="nn-board nn-bar">
        <div style={{ background: "#000", color: "#fff" }}>#000000</div>
        <div style={{ background: "#31FF0E" }}>#31FF0E</div>
        <div className="nn-stripe" style={{ background: `linear-gradient(90deg, ${NEONS.join(", ")})` }}>
          {NEONS.map((neon) => (
            <span key={neon}>{neon}</span>
          ))}
        </div>
      </div>
      <img className="nn-board" src={`${AT}/grid.jpg`} alt="A neon room with a grid" loading="lazy" />
      <Words id="pattern" title="A pattern that can grow">
        The shapes and the pixel faces share one grid, so they can fill any size.
      </Words>
      <div className="nn-board nn-pattern" role="img" aria-label="Pattern of pixel faces, hearts and shapes">
        {PATTERN.map((name, at) => (
          <Mark key={at} name={name} />
        ))}
      </div>
      <Words id="product" title="On the product">
        The same parts work on a shoe, a tag, a poster and a shop page.
      </Words>
      <img className="nn-board" src={`${AT}/shoe.jpg`} alt="Logo and pinwheel on a running shoe" loading="lazy" />
      <img className="nn-board" src={`${AT}/detail.jpg`} alt="Logo and star over shoe details" loading="lazy" />
      <img className="nn-board" src={`${AT}/tags.jpg`} alt="Four product tags with the logo and pixel pattern" loading="lazy" />
      <div className="nn-board nn-two">
        <img src={`${AT}/shop.jpg`} alt="Shop page with a shoe and pixel shapes" loading="lazy" />
        <img src={`${AT}/react.jpg`} alt="React poster" loading="lazy" />
      </div>
      <img className="nn-board" src={`${AT}/sandal.jpg`} alt="Sandal page with a neon pixel pattern" loading="lazy" />
      <Words id="posters" title="Line posters">
        Here the swoosh is drawn in lines of light.
      </Words>
      <div className="nn-board nn-four">
        {POSTERS.map((name) => (
          <img key={name} src={`/craft/gems/nike-neon-line-posters-${name}.jpg`} alt="NIKE X NEON poster" loading="lazy" />
        ))}
      </div>
      <div className="nn-board nn-logo nn-close" role="img" aria-label="The Nike Neon logo in black on green">
        <Mark name="logo" />
      </div>
      <p className="nn-board nn-note">Concept work, not made for Nike. Nike names, marks and product photos belong to Nike.</p>
    </div>
  );
}
