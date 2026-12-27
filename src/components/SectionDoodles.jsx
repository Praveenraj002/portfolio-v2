import { Block } from "./HeroBlocks";

// Small sketched scenes that sit in the empty space either side of a section
// heading. Each one hints at its section, using the hero's blocks.
const cube = (x, y, size, tone, scale = 0.8) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <Block at={[0, 0, 0]} size={[size, size, size]} tone={tone} />
  </g>
);

const scenes = {
  // Skills: pieces that build on each other.
  competencies: {
    left: <>{cube(-24, 26, 0.55)}{cube(24, 26, 0.55, "accent")}<g className="float">{cube(0, -26, 0.55)}</g></>,
    right: <><circle className="orb float float-late" cx="20" cy="-18" r="18" /><path className="scene-trail" d="M-62 34C-40 -8 -16 -30 4 -26" /><path className="scene-mark" d="M28 34h14M35 27v14" /></>,
  },
  // Selected work: things shipped, stacked up.
  projects: {
    left: <g transform="translate(0 -6) scale(.7)"><Block at={[0, 0, 0]} size={[1.2, 1.2, 0.2]} /><Block at={[0, 0, 0.42]} size={[1.2, 1.2, 0.2]} /><g className="float"><Block at={[0, 0, 0.9]} size={[1.2, 1.2, 0.2]} tone="accent" /></g></g>,
    right: <><g className="float float-late">{cube(8, 12, 0.7, "accent")}</g><path className="scene-squiggle" d="M-54 -30q9-12 18 0t18 0t18 0" /><path className="scene-mark" d="M50 -22l12-8M54 -6h16" /></>,
  },
  // Experience: steps going up.
  experience: {
    left: <><path className="scene-trail" d="M-64 36C-30 40 -20 -30 26 -26" /><circle className="orb float" cx="44" cy="-26" r="14" /></>,
    right: <g transform="translate(-48 30) scale(.8)">
      <Block at={[0, 0, 0]} size={[0.45, 0.45, 0.35]} />
      <Block at={[0.5, -0.5, 0]} size={[0.45, 0.45, 0.75]} />
      <Block at={[1, -1, 0]} size={[0.45, 0.45, 1.15]} tone="accent" />
    </g>,
  },
  // Contact: a paper plane on its way.
  contact: {
    left: <><path className="scene-trail" d="M-70 44C-40 46 -6 34 -4 8" /><g className="float"><path className="plane" d="M-10 -8L54 -36L26 30L14 6Z" /><path className="scene-mark" d="M14 6L54 -36" /></g></>,
    right: <><g className="float float-late">{cube(6, 0, 0.6, "accent")}</g>{cube(-38, 28, 0.4)}</>,
  },
};

const SectionDoodles = ({ scene }) => Object.entries(scenes[scene]).map(([side, shapes]) => (
  <svg key={side} className={`doodle doodle-${side}`} viewBox="-80 -70 160 140" aria-hidden="true" focusable="false">
    <g filter="url(#tool-sketch)">{shapes}</g>
  </svg>
));

export default SectionDoodles;
