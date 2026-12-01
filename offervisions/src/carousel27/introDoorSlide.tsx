import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

/**
 * Intro carousel, slide 03 ("Hosted by Lucia"): the line-drawn door replaced by a realistic arched doorway,
 * a wooden door standing open and warm light coming through. Everything else is the original slide
 * (its background, text, horizon line and light beam), so it connects to slides 02 and 04. 1080 × 1350.
 */

const W = 1080;
const H = 1350;
// doorway as on the original slide
const L = 475;
const R = 605;
const TOP = 640;
const BASE = 859;
const RAD = (R - L) / 2;
const CX = (L + R) / 2;

const arch = (l: number, r: number, top: number, base: number) => {
	const rad = (r - l) / 2;
	return `M ${l} ${base} L ${l} ${top + rad} A ${rad} ${rad} 0 0 1 ${r} ${top + rad} L ${r} ${base} Z`;
};

export const IntroDoorSlide: React.FC = () => (
	<AbsoluteFill style={{background: '#181818'}}>
		<Img src={staticFile('carousel/intro-03-bg.png')} style={{position: 'absolute', inset: 0, width: W, height: H}} />
		<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
			<defs>
				<radialGradient id="dr-halo" cx="50%" cy="55%" r="50%">
					<stop offset="0%" stopColor="#f3e3c4" stopOpacity={0.32} />
					<stop offset="60%" stopColor="#f3e3c4" stopOpacity={0.08} />
					<stop offset="100%" stopColor="#f3e3c4" stopOpacity={0} />
				</radialGradient>
				<linearGradient id="dr-stone" x1="0" x2="1">
					<stop offset="0%" stopColor="#4a4641" />
					<stop offset="45%" stopColor="#5d5852" />
					<stop offset="100%" stopColor="#36332f" />
				</linearGradient>
				<linearGradient id="dr-light" x1="0" x2="0" y1="0" y2="1">
					<stop offset="0%" stopColor="#fffaf0" />
					<stop offset="55%" stopColor="#f6ecd9" />
					<stop offset="100%" stopColor="#e2d3b8" />
				</linearGradient>
				<radialGradient id="dr-core" cx="55%" cy="58%" r="55%">
					<stop offset="0%" stopColor="#ffffff" stopOpacity={0.9} />
					<stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
				</radialGradient>
				<linearGradient id="dr-wood" x1="0" x2="1">
					<stop offset="0%" stopColor="#2b1d14" />
					<stop offset="70%" stopColor="#4a3424" />
					<stop offset="100%" stopColor="#6b4c33" />
				</linearGradient>
				<linearGradient id="dr-floor" x1="0" x2="0" y1="0" y2="1">
					<stop offset="0%" stopColor="#d9c8a9" stopOpacity={0} />
					<stop offset="100%" stopColor="#b9a685" stopOpacity={0.7} />
				</linearGradient>
				<filter id="dr-grain" x="0" y="0" width="100%" height="100%">
					<feTurbulence type="fractalNoise" baseFrequency="0.9 0.04" numOctaves={3} seed={9} />
					<feColorMatrix type="saturate" values="0" />
					<feComponentTransfer>
						<feFuncA type="linear" slope={0.35} />
					</feComponentTransfer>
					<feComposite in2="SourceGraphic" operator="in" />
				</filter>
				<filter id="dr-stonegrain" x="0" y="0" width="100%" height="100%">
					<feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={3} seed={2} />
					<feColorMatrix type="saturate" values="0" />
					<feComponentTransfer>
						<feFuncA type="linear" slope={0.25} />
					</feComponentTransfer>
					<feComposite in2="SourceGraphic" operator="in" />
				</filter>
				<filter id="dr-blur">
					<feGaussianBlur stdDeviation={2} />
				</filter>
				<clipPath id="dr-open">
					<path d={arch(L, R, TOP, BASE)} />
				</clipPath>
			</defs>

			{/* light spilling into the dark around the doorway */}
			<ellipse cx={CX} cy={TOP + 140} rx={230} ry={230} fill="url(#dr-halo)" />

			{/* stone surround with a little depth */}
			<path d={arch(L - 11, R + 11, TOP - 11, BASE)} fill="url(#dr-stone)" />
			<path d={arch(L - 11, R + 11, TOP - 11, BASE)} fill="#fff" filter="url(#dr-stonegrain)" opacity={0.6} />
			<path d={arch(L - 11, R + 11, TOP - 11, BASE)} fill="none" stroke="#7a746c" strokeOpacity={0.55} strokeWidth={1} />
			<path d={arch(L - 2, R + 2, TOP - 2, BASE)} fill="#1c1a17" />

			{/* the room beyond, full of light */}
			<path d={arch(L, R, TOP, BASE)} fill="url(#dr-light)" />
			<g clipPath="url(#dr-open)">
				<rect x={L} y={TOP} width={R - L} height={BASE - TOP} fill="url(#dr-core)" />
				<rect x={L} y={BASE - 46} width={R - L} height={46} fill="url(#dr-floor)" />
				{/* inner reveal on the right, catching the light */}
				<path d={`M ${R - 9} ${BASE} L ${R - 9} ${TOP + RAD + 4} L ${R} ${TOP + RAD} L ${R} ${BASE} Z`} fill="#cbbb9f" opacity={0.8} />
				{/* the door, swung open inwards on its left hinge */}
				<path
					d={`M ${L} ${BASE} L ${L} ${TOP + RAD} C ${L + 4} ${TOP + 22}, ${L + 22} ${TOP + 12}, ${L + 40} ${TOP + 14} L ${L + 40} ${BASE - 7} Z`}
					fill="url(#dr-wood)"
				/>
				<path
					d={`M ${L} ${BASE} L ${L} ${TOP + RAD} C ${L + 4} ${TOP + 22}, ${L + 22} ${TOP + 12}, ${L + 40} ${TOP + 14} L ${L + 40} ${BASE - 7} Z`}
					fill="#fff"
					filter="url(#dr-grain)"
					opacity={0.35}
				/>
				{/* recessed panels */}
				<path d={`M ${L + 8} ${TOP + 70} L ${L + 33} ${TOP + 66} L ${L + 33} ${TOP + 128} L ${L + 8} ${TOP + 130} Z`} fill="none" stroke="#1a110b" strokeOpacity={0.7} strokeWidth={1.4} />
				<path d={`M ${L + 8} ${TOP + 146} L ${L + 33} ${TOP + 143} L ${L + 33} ${BASE - 22} L ${L + 8} ${BASE - 18} Z`} fill="none" stroke="#1a110b" strokeOpacity={0.7} strokeWidth={1.4} />
				{/* lit edge of the door */}
				<path d={`M ${L + 40} ${TOP + 14} L ${L + 44} ${TOP + 16} L ${L + 44} ${BASE - 8} L ${L + 40} ${BASE - 7} Z`} fill="#e9d2ae" />
				{/* small brass handle */}
				<circle cx={L + 35} cy={TOP + 138} r={2.6} fill="#d7b46a" />
				{/* the door's soft shadow on the floor inside */}
				<path d={`M ${L + 44} ${BASE - 8} L ${L + 88} ${BASE - 3} L ${L + 70} ${BASE} L ${L + 40} ${BASE} Z`} fill="#3a2a1c" opacity={0.25} filter="url(#dr-blur)" />
			</g>
			{/* threshold */}
			<rect x={L - 11} y={BASE - 1} width={R - L + 22} height={3} fill="#e8dcc6" opacity={0.85} />
			{/* warm wash where the light meets the ground */}
			<ellipse cx={CX} cy={BASE + 8} rx={95} ry={14} fill="#f3e3c4" opacity={0.18} filter="url(#dr-blur)" />
		</svg>
	</AbsoluteFill>
);
