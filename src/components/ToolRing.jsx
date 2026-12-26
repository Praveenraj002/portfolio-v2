import CenterImage from "../assets/Images/pr-letters.png";

// A file in assets/Images/tools named after a tool (python.svg, claude-sdk.svg) is
// its logo; a tool without one shows its name. A file named me.* replaces the centre image.
const files = import.meta.glob("../assets/Images/tools/*.{svg,png,webp,jpg,jpeg}", { eager: true, query: "?url", import: "default" });
const key = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const images = Object.fromEntries(Object.entries(files).map(([path, url]) => [key(path.split("/").pop().replace(/\.\w+$/, "")), url]));

const tools = ["Python", "LangChain", "Strands", "AWS", "OpenAI", "Databricks", "FastAPI", "FastMCP", "PostgreSQL", "React", "GitHub", "Claude SDK"];

// Spaced evenly around a circle, starting at the top.
const position = (index) => {
  const angle = (index / tools.length) * 2 * Math.PI - Math.PI / 2;
  return { left: `${50 + 33 * Math.cos(angle)}%`, top: `${50 + 33 * Math.sin(angle)}%` };
};

const ToolRing = () => (
  <div className="tool-ring">
    {/* The same wobble as the hero blocks, so the edges read as hand drawn. */}
    <svg className="tool-ring-filter" aria-hidden="true" focusable="false">
      <filter id="tool-sketch" x="-15%" y="-15%" width="130%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    <svg className="tool-ring-center" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <g className="tool-ring-badge">
        <circle className="badge-side" cx="53" cy="53" r="46" />
        <circle className="badge-face" cx="50" cy="50" r="46" />
        <path className="badge-spark" d="M88 9 L96 -1 M98 21 L110 16 M74 0 L77 -12" />
      </g>
      <image href={images.me ?? CenterImage} x="18" y="18" width="64" height="64" />
    </svg>
    <ul aria-label="Tools I work with">
      {tools.map((tool, index) => {
        const logo = images[key(tool)];
        return (
          <li key={tool} style={position(index)} title={tool}>
            {logo ? <span className="tool-logo" role="img" aria-label={tool} style={{ maskImage: `url("${logo}")`, WebkitMaskImage: `url("${logo}")` }} /> : tool}
          </li>
        );
      })}
    </ul>
  </div>
);

export default ToolRing;
