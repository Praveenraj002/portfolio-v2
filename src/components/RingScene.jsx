import { Block } from "./HeroBlocks";

// Sketched scenery around the tool ring, built from the hero's blocks. Shapes stay
// in the corners and along the sides so nothing sits under the logos.
const RingScene = () => (
  <svg className="ring-scene" viewBox="-260 -200 520 400" aria-hidden="true" focusable="false">
    <g filter="url(#tool-sketch)">
      <path className="scene-trail" d="M-205-88C-244-30-236 52-196 104M208-92C244-36 238 36 210 82" />
      <g className="float">
        <g transform="translate(-196 -136) scale(.65)"><Block at={[0, 0, 0]} size={[0.9, 0.9, 0.9]} tone="accent" /></g>
      </g>
      <g className="float float-late">
        <g transform="translate(-188 142) scale(.55)"><Block at={[0, 0, 0]} size={[0.8, 0.8, 0.8]} /></g>
      </g>
      <g transform="translate(198 112) scale(.6)">
        <Block at={[0, 0, 0.5]} size={[1.5, 1.5, 0.3]} />
        <Block at={[0.35, 0.35, 0.8]} size={[0.8, 0.8, 0.4]} tone="accent" />
      </g>
      <circle className="orb float float-later" cx="196" cy="-134" r="22" />
      <path className="scene-mark" d="M-128-168h18M-119-177v18M132 170h14M139 163v14M-236-44l-12-7M-238-24h-15" />
      <path className="scene-squiggle" d="M96-172q9-12 18 0t18 0t18 0" />
    </g>
  </svg>
);

export default RingScene;
