import { Block } from "./HeroBlocks";

// The path a task takes: in to the agent, out for review, then shipped.
const route = "M-84-170C-40-170-20-120 14-96L6-22C-70-20-120-5-130 40L-60 105C-10 115 30 150 52 168";

// How the work moves, drawn with the same blocks used across the page.
const AgentFlow = () => (
  <svg className="hero-art" viewBox="-240 -265 480 550" role="img" aria-label="A task goes to an AI agent that uses MCP tools, I review the result, then it ships.">
    <filter id="hand-drawn" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <marker id="flow-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path className="flow-head" d="M0 0L10 5L0 10Z" />
    </marker>
    <g filter="url(#hand-drawn)">
      <path className="flow-line" d="M-84-170C-40-170-20-130 16-102" markerEnd="url(#flow-arrow)" />
      <path className="flow-line" d="M4-20C-60-24-120-8-130 22" markerEnd="url(#flow-arrow)" />
      <path className="flow-line" d="M-60 105C-10 115 30 150 52 168" markerEnd="url(#flow-arrow)" />
      <path className="flow-line" d="M184-138C182-114 156-102 124-100" markerStart="url(#flow-arrow)" markerEnd="url(#flow-arrow)" />

      {/* Task: a sheet with a couple of lines on it. */}
      <g transform="translate(-150 -198)">
        <Block at={[0, 0, 0]} size={[1, 1, 0.15]} />
        <path className="flow-ink" d="M-24 18L10 35M-8 10L26 27M-36 27L-14 38" />
      </g>

      {/* Tools and data the agent calls. */}
      <g transform="translate(188 -192)">
        <path className="flow-shape" d="M-34 0V40C-34 62 34 62 34 40V0" />
        <ellipse className="flow-shape flow-blue" rx="34" ry="15" />
        <path className="flow-ink" d="M-34 20C-34 40 34 40 34 20" />
      </g>

      {/* The agent: a small robot on its own plate. */}
      <g transform="translate(70 -60)">
        <g transform="translate(0 8)"><Block at={[0, 0, 0]} size={[1.1, 1.1, 0.15]} /></g>
        <rect className="flow-shape" x="-30" y="-10" width="60" height="48" rx="14" />
        <path className="flow-ink" d="M-30 6L-44 24M30 6L44 24M0-74V-90" />
        <rect className="flow-shape" x="-46" y="-74" width="92" height="62" rx="20" />
        <rect className="flow-shape flow-blue" x="-33" y="-60" width="66" height="32" rx="13" />
        <circle className="flow-eye" cx="-13" cy="-44" r="6" />
        <circle className="flow-eye" cx="13" cy="-44" r="6" />
        <circle className="flow-shape flow-blue" cy="-95" r="8" />
      </g>

      {/* You review: a person on their own plate. */}
      <g transform="translate(-130 62)">
        <Block at={[0, 0, 0]} size={[1, 1, 0.15]} />
        <path className="flow-shape flow-blue" d="M-28 32C-28-6 28-6 28 32C10 42-10 42-28 32Z" />
        <circle className="flow-shape" cy="-20" r="17" />
      </g>

      <g transform="translate(108 176)">
        <Block at={[0, 0, 0]} size={[0.85, 0.85, 0.85]} tone="accent" />
        <path className="flow-check" d="M-20-31L-5-20L22-40" />
      </g>

      <circle className="flow-dot" r="9">
        <animateMotion dur="7s" repeatCount="indefinite" path={route} />
      </circle>
    </g>
    <g className="flow-label" textAnchor="middle">
      <text x="-150" y="-100">Task</text>
      <text x="188" y="-224">MCP tools</text>
      <text x="70" y="54">Agent</text>
      <text x="-130" y="164">You review</text>
      <text x="108" y="266">Shipped</text>
    </g>
  </svg>
);

export default AgentFlow;
