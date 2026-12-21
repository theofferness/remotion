import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

/**
 * Intro carousel, slide 11 ("Start with one question"): the line-drawn pen replaced by a realistic writing tool
 * whose tip touches the horizon line, as if writing it. Everything else is the original slide. 1080 × 1350.
 * `pen` picks the tool. Each is drawn pointing down with its tip at (0, 0), then placed on the line.
 */

const W = 1080;
const H = 1350;
const CX = 540;
const TIP = 858; // the tip rests on the line (859)

export type PenKind = 'fountain' | 'silver' | 'pencil' | 'dip' | 'quill' | 'brush';

const Grad: React.FC<{id: string; stops: [number, string][]; x2?: number; y2?: number}> = ({id, stops, x2 = 1, y2 = 0}) => (
	<linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
		{stops.map(([o, c]) => (
			<stop key={o} offset={`${o}%`} stopColor={c} />
		))}
	</linearGradient>
);

const GOLD: [number, string][] = [[0, '#6e5320'], [30, '#e9cf8a'], [45, '#fff2c8'], [62, '#b8913f'], [100, '#5d4519']];
const STEEL: [number, string][] = [[0, '#5d6066'], [28, '#d9dce2'], [42, '#ffffff'], [58, '#9a9ea6'], [100, '#3f4247']];

/** Black resin fountain pen with gold trim (the first version). */
const Fountain: React.FC = () => (
	<g>
		<defs>
			<Grad id="f-body" stops={[[0, '#0b0b0c'], [22, '#3c3d42'], [34, '#9a9ca3'], [42, '#2a2b2f'], [80, '#111113'], [100, '#050506']]} />
			<Grad id="f-gold" stops={GOLD} />
			<Grad id="f-sec" stops={[[0, '#050505'], [35, '#2c2c2e'], [45, '#5e5f63'], [60, '#1a1a1c'], [100, '#050505']]} />
		</defs>
		<path d="M -8 -115 Q -8 -124 0 -124 Q 8 -124 8 -115 L 8 -47 L -8 -47 Z" fill="url(#f-body)" />
		<rect x={-8.5} y={-113} width={17} height={2.2} fill="url(#f-gold)" />
		<rect x={-8.5} y={-51} width={17} height={5} fill="url(#f-gold)" />
		<path d="M -7.4 -46 L 7.4 -46 L 5.2 -26 L -5.2 -26 Z" fill="url(#f-sec)" />
		<path d="M -5.6 -27 C -6 -16, -2.2 -7, 0 0 C 2.2 -7, 6 -16, 5.6 -27 Z" fill="url(#f-gold)" />
		<circle cx={0} cy={-17} r={1.1} fill="#2b1f0c" />
		<line x1={0} y1={-16} x2={0} y2={-0.8} stroke="#2b1f0c" strokeWidth={0.6} />
	</g>
);

/** Brushed-steel fountain pen with a steel nib: monochrome, matching the slide. */
const Silver: React.FC = () => (
	<g>
		<defs>
			<Grad id="s-body" stops={STEEL} />
			<Grad id="s-dark" stops={[[0, '#1b1c1f'], [40, '#4a4d53'], [55, '#2a2c30'], [100, '#0e0f11']]} />
		</defs>
		<path d="M -8 -128 Q -8 -138 0 -138 Q 8 -138 8 -128 L 8 -50 L -8 -50 Z" fill="url(#s-body)" />
		{/* pocket clip */}
		<path d="M 5 -134 L 9.5 -134 L 9.5 -92 Q 9.5 -88 7 -88 L 5 -88 Z" fill="url(#s-body)" stroke="#55585e" strokeWidth={0.5} />
		<rect x={-8.4} y={-96} width={16.8} height={1.4} fill="#3b3e43" />
		<path d="M -7.4 -50 L 7.4 -50 L 5.2 -28 L -5.2 -28 Z" fill="url(#s-dark)" />
		<path d="M -5.6 -29 C -6 -17, -2.2 -7, 0 0 C 2.2 -7, 6 -17, 5.6 -29 Z" fill="url(#s-body)" />
		<circle cx={0} cy={-18} r={1.1} fill="#2a2c30" />
		<line x1={0} y1={-17} x2={0} y2={-0.8} stroke="#2a2c30" strokeWidth={0.6} />
	</g>
);

/** A real wooden pencil, sharpened, with a metal ferrule and an eraser. */
const Pencil: React.FC = () => (
	<g>
		<defs>
			<Grad id="p-paint" stops={[[0, '#1b1b1d'], [30, '#3b3b3f'], [36, '#5a5a5f'], [50, '#2a2a2d'], [100, '#121214']]} />
			<Grad id="p-wood" stops={[[0, '#b98d5b'], [40, '#e6c79b'], [100, '#a67c4c']]} />
			<Grad id="p-ferrule" stops={STEEL} />
			<Grad id="p-eraser" stops={[[0, '#a86b64'], [40, '#d99a92'], [100, '#8e5650']]} />
		</defs>
		<rect x={-6.5} y={-150} width={13} height={8} rx={2.5} fill="url(#p-eraser)" />
		<rect x={-7} y={-143} width={14} height={14} fill="url(#p-ferrule)" />
		{[-140, -136, -132].map((y) => (
			<line key={y} x1={-7} x2={7} y1={y} y2={y} stroke="#6b6e74" strokeWidth={0.7} />
		))}
		<rect x={-6.5} y={-129} width={13} height={97} fill="url(#p-paint)" />
		{/* hexagon facet lines */}
		<line x1={-2.2} x2={-2.2} y1={-129} y2={-32} stroke="#000" strokeOpacity={0.35} strokeWidth={0.6} />
		<line x1={2.4} x2={2.4} y1={-129} y2={-32} stroke="#000" strokeOpacity={0.35} strokeWidth={0.6} />
		{/* sharpened wood cone with the scalloped paint edge */}
		<path d="M -6.5 -32 Q -4.3 -35 -2.2 -32 Q 0 -35 2.4 -32 Q 4.5 -35 6.5 -32 L 1.8 -7 L -1.8 -7 Z" fill="url(#p-wood)" />
		<path d="M -1.8 -7 L 1.8 -7 L 0 0 Z" fill="#2e2e30" />
	</g>
);

/** A dip pen: slim black wooden holder, silver ferrule, long pointed steel nib. */
const Dip: React.FC = () => (
	<g>
		<defs>
			<Grad id="d-wood" stops={[[0, '#0c0b0b'], [35, '#3a3533'], [45, '#5c5653'], [60, '#1d1a19'], [100, '#080707']]} />
			<Grad id="d-steel" stops={STEEL} />
		</defs>
		<path d="M -4 -160 Q -4 -166 0 -166 Q 4 -166 4 -160 L 6 -62 L -6 -62 Z" fill="url(#d-wood)" />
		<path d="M -6 -62 L 6 -62 L 5.5 -48 L -5.5 -48 Z" fill="url(#d-steel)" />
		<line x1={-6} x2={6} y1={-56} y2={-56} stroke="#6b6e74" strokeWidth={0.6} />
		<path d="M -4.6 -48 C -4.8 -30, -1.6 -10, 0 0 C 1.6 -10, 4.8 -30, 4.6 -48 Z" fill="url(#d-steel)" />
		<path d="M 0 -30 L -1.4 -33 L 0 -36 L 1.4 -33 Z" fill="#3a3d42" />
		<line x1={0} y1={-30} x2={0} y2={-0.6} stroke="#3a3d42" strokeWidth={0.55} />
	</g>
);

/** A white feather quill, as if writing. */
const Quill: React.FC = () => (
	<g transform="rotate(14)">
		<defs>
			<Grad id="q-vane" stops={[[0, '#bdb6aa'], [45, '#f4efe6'], [100, '#d6cfc3']]} />
			<filter id="q-soft">
				<feGaussianBlur stdDeviation={0.5} />
			</filter>
		</defs>
		{/* vane */}
		<path d="M 0 -40 C -16 -70, -20 -130, -6 -196 C 2 -150, 6 -95, 0 -40 Z" fill="url(#q-vane)" />
		<path d="M 0 -40 C 12 -75, 20 -130, -6 -196 C 6 -140, 6 -95, 0 -40 Z" fill="#ebe5da" opacity={0.85} />
		{/* barbs */}
		{Array.from({length: 22}, (_, i) => {
			const y = -48 - i * 6.6;
			const k = Math.sin((i / 22) * Math.PI);
			return <path key={i} d={`M ${-i * 0.27} ${y} q ${-9 * k - 4} ${-2} ${-14 * k - 3} ${-9}`} stroke="#a8a196" strokeWidth={0.5} fill="none" opacity={0.6} filter="url(#q-soft)" />;
		})}
		{/* shaft and the cut nib */}
		<path d="M -6 -196 C 2 -140, 2 -80, 0.6 -12" stroke="#cfc6b6" strokeWidth={1.4} fill="none" />
		<path d="M -1.6 -40 L 1.6 -40 L 0.4 -6 L 0 0 L -0.4 -6 Z" fill="#d9cfbd" />
		<path d="M -0.6 -10 L 0 0 L 0.6 -10 Z" fill="#2a2522" />
	</g>
);

/** A calligraphy brush with a bamboo handle. */
const Brush: React.FC = () => (
	<g>
		<defs>
			<Grad id="b-bamboo" stops={[[0, '#8f7a4f'], [35, '#d8c48f'], [50, '#efe0b0'], [100, '#7d6a42']]} />
			<Grad id="b-hair" stops={[[0, '#141414'], [45, '#3a3a3a'], [100, '#0c0c0c']]} />
		</defs>
		<rect x={-5.5} y={-170} width={11} height={122} rx={2} fill="url(#b-bamboo)" />
		{[-140, -95].map((y) => (
			<rect key={y} x={-6} y={y} width={12} height={3} rx={1} fill="#8a7547" />
		))}
		<rect x={-6} y={-50} width={12} height={8} fill="#2b2b2d" />
		<path d="M -6 -42 C -7 -28, -3 -10, 0 0 C 3 -10, 7 -28, 6 -42 Z" fill="url(#b-hair)" />
	</g>
);

const TOOLS: Record<PenKind, {C: React.FC; scale: number}> = {
	fountain: {C: Fountain, scale: 1},
	silver: {C: Silver, scale: 1},
	pencil: {C: Pencil, scale: 0.95},
	dip: {C: Dip, scale: 0.9},
	quill: {C: Quill, scale: 0.8},
	brush: {C: Brush, scale: 0.86},
};

export const IntroPenSlide: React.FC<{pen?: PenKind}> = ({pen = 'fountain'}) => {
	const {C, scale} = TOOLS[pen];
	return (
		<AbsoluteFill style={{background: '#181818'}}>
			<Img src={staticFile('carousel/intro-11-bg.png')} style={{position: 'absolute', inset: 0, width: W, height: H}} />
			<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
				<defs>
					<radialGradient id="pn-glow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stopColor="#f3e3c4" stopOpacity={0.22} />
						<stop offset="100%" stopColor="#f3e3c4" stopOpacity={0} />
					</radialGradient>
					<filter id="pn-soft">
						<feGaussianBlur stdDeviation={1.6} />
					</filter>
				</defs>
				{/* soft light where the tip meets the line */}
				<ellipse cx={CX} cy={TIP} rx={70} ry={26} fill="url(#pn-glow)" />
				<g transform={`translate(${CX} ${TIP}) scale(${scale})`}>
					<C />
				</g>
				<ellipse cx={CX + 3} cy={TIP + 2} rx={5} ry={1.6} fill="#000" opacity={0.45} filter="url(#pn-soft)" />
			</svg>
		</AbsoluteFill>
	);
};
