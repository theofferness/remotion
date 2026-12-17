import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

/**
 * Intro carousel, slide 11 ("Start with one question"): the line-drawn pen replaced by a realistic fountain pen
 * whose nib touches the horizon line, as if writing it. Everything else is the original slide. 1080 × 1350.
 */

const W = 1080;
const H = 1350;
const CX = 540;
const TIP = 858; // the nib rests on the line (859)
const TOP = 690;

export const IntroPenSlide: React.FC = () => (
	<AbsoluteFill style={{background: '#181818'}}>
		<Img src={staticFile('carousel/intro-11-bg.png')} style={{position: 'absolute', inset: 0, width: W, height: H}} />
		<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
			<defs>
				<linearGradient id="pn-body" x1="0" x2="1">
					<stop offset="0%" stopColor="#0b0b0c" />
					<stop offset="22%" stopColor="#3c3d42" />
					<stop offset="34%" stopColor="#9a9ca3" />
					<stop offset="42%" stopColor="#2a2b2f" />
					<stop offset="80%" stopColor="#111113" />
					<stop offset="100%" stopColor="#050506" />
				</linearGradient>
				<linearGradient id="pn-gold" x1="0" x2="1">
					<stop offset="0%" stopColor="#6e5320" />
					<stop offset="30%" stopColor="#e9cf8a" />
					<stop offset="45%" stopColor="#fff2c8" />
					<stop offset="62%" stopColor="#b8913f" />
					<stop offset="100%" stopColor="#5d4519" />
				</linearGradient>
				<linearGradient id="pn-section" x1="0" x2="1">
					<stop offset="0%" stopColor="#050505" />
					<stop offset="35%" stopColor="#2c2c2e" />
					<stop offset="45%" stopColor="#5e5f63" />
					<stop offset="60%" stopColor="#1a1a1c" />
					<stop offset="100%" stopColor="#050505" />
				</linearGradient>
				<radialGradient id="pn-glow" cx="50%" cy="50%" r="50%">
					<stop offset="0%" stopColor="#f3e3c4" stopOpacity={0.22} />
					<stop offset="100%" stopColor="#f3e3c4" stopOpacity={0} />
				</radialGradient>
				<filter id="pn-soft">
					<feGaussianBlur stdDeviation={1.6} />
				</filter>
			</defs>

			{/* soft light where the pen meets the line */}
			<ellipse cx={CX} cy={TIP} rx={70} ry={26} fill="url(#pn-glow)" />

			<g transform={`translate(${CX} ${TIP}) scale(0.74) translate(${-CX} ${-TIP})`}>
			{/* barrel, rounded end at the top */}
			<path d={`M ${CX - 11} ${TOP + 12} Q ${CX - 11} ${TOP} ${CX} ${TOP} Q ${CX + 11} ${TOP} ${CX + 11} ${TOP + 12} L ${CX + 11} ${TOP + 104} L ${CX - 11} ${TOP + 104} Z`} fill="url(#pn-body)" />
			{/* gold cap band and end ring */}
			<rect x={CX - 11.5} y={TOP + 14} width={23} height={3} fill="url(#pn-gold)" />
			<rect x={CX - 11.5} y={TOP + 98} width={23} height={7} fill="url(#pn-gold)" />
			{/* grip section, tapering */}
			<path d={`M ${CX - 10} ${TOP + 105} L ${CX + 10} ${TOP + 105} L ${CX + 7} ${TOP + 132} L ${CX - 7} ${TOP + 132} Z`} fill="url(#pn-section)" />
			{/* nib */}
			<path d={`M ${CX - 7.5} ${TOP + 131} C ${CX - 8} ${TOP + 146}, ${CX - 3} ${TIP - 10}, ${CX} ${TIP} C ${CX + 3} ${TIP - 10}, ${CX + 8} ${TOP + 146}, ${CX + 7.5} ${TOP + 131} Z`} fill="url(#pn-gold)" />
			{/* breather hole and slit */}
			<circle cx={CX} cy={TOP + 145} r={1.5} fill="#2b1f0c" />
			<line x1={CX} y1={TOP + 146.5} x2={CX} y2={TIP - 1} stroke="#2b1f0c" strokeWidth={0.8} />
			{/* faint engraved lines on the nib shoulders */}
			<path d={`M ${CX - 5} ${TOP + 137} Q ${CX} ${TOP + 141} ${CX + 5} ${TOP + 137}`} stroke="#6a5122" strokeWidth={0.6} fill="none" opacity={0.7} />
			{/* contact shadow and a tiny ink bead on the line */}
			</g>
			<ellipse cx={CX + 3} cy={TIP + 2} rx={5} ry={1.6} fill="#000" opacity={0.45} filter="url(#pn-soft)" />
		</svg>
	</AbsoluteFill>
);
