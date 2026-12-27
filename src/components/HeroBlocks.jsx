const SCALE = 70;
const COS30 = Math.cos(Math.PI / 6);

// Isometric projection: x runs down-right, y down-left, z up.
const point = (x, y, z) => `${((x - y) * COS30 * SCALE).toFixed(1)},${(((x + y) / 2 - z) * SCALE).toFixed(1)}`;

export const Block = ({ at: [x, y, z], size: [w, d, h], tone = "plain" }) => {
  const x2 = x + w;
  const y2 = y + d;
  const z2 = z + h;
  const faces = {
    top: [point(x, y, z2), point(x2, y, z2), point(x2, y2, z2), point(x, y2, z2)],
    left: [point(x, y2, z2), point(x2, y2, z2), point(x2, y2, z), point(x, y2, z)],
    right: [point(x2, y, z2), point(x2, y2, z2), point(x2, y2, z), point(x2, y, z)],
  };

  return (
    <g className={`block block-${tone}`}>
      {Object.entries(faces).map(([face, points]) => <polygon key={face} className={`face-${face}`} points={points.join(" ")} />)}
    </g>
  );
};

// Blue bracing on the tall block's left face.
const zigzag = [0, 1, 2, 3, 4].map((step) => point(step % 2 ? 1.45 : 0.55, 1.6, 0.6 + step * 0.42)).join(" ");

// Painted back to front, so later shapes sit in front of earlier ones.
// The turbulence filter roughens the edges so the outlines read as hand drawn.
const HeroBlocks = () => (
  <svg className="hero-art" viewBox="-260 -270 520 570" aria-hidden="true" focusable="false">
    <filter id="hand-drawn" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <g filter="url(#hand-drawn)">
    <Block at={[0, 0, 0]} size={[4, 4, 0.4]} />
    <Block at={[0.4, 0.4, 0.4]} size={[1.2, 1.2, 2.1]} />
    <polyline className="brace" points={zigzag} />
    <Block at={[2.3, 0.5, 0.4]} size={[1.2, 1.2, 1.2]} tone="accent" />
    <Block at={[0.5, 2.3, 0.4]} size={[1.4, 1.2, 0.7]} />
    <Block at={[2.5, 2.5, 0.4]} size={[1, 1, 0.45]} tone="accent" />
    <g className="float">
      <Block at={[0.6, 0.6, 3.1]} size={[0.8, 0.8, 0.8]} tone="accent" />
    </g>
    <g className="float float-late">
      <Block at={[0.4, 3, 2.1]} size={[0.55, 0.55, 0.55]} />
    </g>
    <circle className="orb float float-later" cx="150" cy="-80" r="36" />
    </g>
  </svg>
);

export default HeroBlocks;
