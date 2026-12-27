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
