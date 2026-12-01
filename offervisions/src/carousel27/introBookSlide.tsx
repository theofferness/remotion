import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SANS} from '../editorial/fonts';

/**
 * Intro carousel, slide 02 ("the book"): the line-drawn book replaced by a realistic open book,
 * everything else as in the original slide (black field with faint stars, logo, OFFERVISIONS,
 * A SELF-DEVELOPMENT PODCAST, the horizon line, the italic line and the 02 / 12 counter). 1080 × 1350.
 */

const W = 1080;
const H = 1350;
const QUOTE = '"Liberation Serif", "Times New Roman", Times, serif';

// faint "stars", fixed positions so the slide is repeatable
const STARS = Array.from({length: 46}, (_, i) => {
	const r = (k: number) => {
		const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
		return x - Math.floor(x);
	};
	return {x: r(1) * W, y: r(2) * H, s: 1 + r(3) * 1.8, o: 0.12 + r(4) * 0.3};
});

// book geometry (centred where the line drawing was: x 240–840, y 200–720)
const CX = 540;
const TOP = 205;
const BOT = 715;
const HALF = 318; // page width
const SAG = 16; // how far the page top/bottom dip towards the spine

const pagePath = (side: -1 | 1, inset = 0) => {
	const outer = CX + side * (HALF - inset);
	const t = TOP + inset * 0.35;
	const b = BOT - inset * 0.35;
	// top edge: rises from the spine and curls slightly at the outer corner; bottom mirrors it
	return [
		`M ${CX} ${t + SAG}`,
		`C ${CX + side * HALF * 0.25} ${t - 6}, ${CX + side * HALF * 0.7} ${t - 2}, ${outer} ${t + 4}`,
		`L ${outer} ${b - 4}`,
		`C ${CX + side * HALF * 0.7} ${b + 2}, ${CX + side * HALF * 0.25} ${b + 6}, ${CX} ${b + SAG * 0.4}`,
		'Z',
	].join(' ');
};

const Book: React.FC = () => (
	<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
		<defs>
			<radialGradient id="bk-shadow" cx="50%" cy="50%" r="50%">
				<stop offset="0%" stopColor="#000" stopOpacity={0.75} />
				<stop offset="100%" stopColor="#000" stopOpacity={0} />
			</radialGradient>
			{/* paper: lit from the upper left, shading into the gutter */}
			<linearGradient id="bk-left" x1="0" x2="1" y1="0" y2="0">
				<stop offset="0%" stopColor="#d9d3c6" />
				<stop offset="55%" stopColor="#e9e4d8" />
				<stop offset="93%" stopColor="#d6d0c2" />
				<stop offset="100%" stopColor="#8d877b" />
			</linearGradient>
			<linearGradient id="bk-right" x1="1" x2="0" y1="0" y2="0">
				<stop offset="0%" stopColor="#cfc9bb" />
				<stop offset="55%" stopColor="#e4dfd2" />
				<stop offset="93%" stopColor="#d1cbbd" />
				<stop offset="100%" stopColor="#857f73" />
			</linearGradient>
			<linearGradient id="bk-light" x1="0" x2="0" y1="0" y2="1">
				<stop offset="0%" stopColor="#fff" stopOpacity={0.12} />
				<stop offset="100%" stopColor="#000" stopOpacity={0.14} />
			</linearGradient>
			<linearGradient id="bk-gutter" x1="0" x2="1">
				<stop offset="0%" stopColor="#000" stopOpacity={0} />
				<stop offset="50%" stopColor="#000" stopOpacity={0.26} />
				<stop offset="100%" stopColor="#000" stopOpacity={0} />
			</linearGradient>
			<filter id="bk-grain" x="0" y="0" width="100%" height="100%">
				<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} />
				<feColorMatrix type="saturate" values="0" />
				<feComponentTransfer>
					<feFuncA type="linear" slope={0.09} />
				</feComponentTransfer>
				<feComposite in2="SourceGraphic" operator="in" />
			</filter>
			<filter id="bk-soft">
				<feGaussianBlur stdDeviation={14} />
			</filter>
			<clipPath id="bk-pages">
				<path d={pagePath(-1)} />
				<path d={pagePath(1)} />
			</clipPath>
		</defs>

		{/* shadow on the "table" */}
		<ellipse cx={CX} cy={BOT + 24} rx={HALF + 70} ry={46} fill="url(#bk-shadow)" />
		<rect x={CX - HALF - 10} y={TOP + 30} width={(HALF + 10) * 2} height={BOT - TOP} fill="#000" opacity={0.55} filter="url(#bk-soft)" />

		{/* hard cover, just showing around the pages */}
		<path
			d={`M ${CX} ${TOP + SAG + 10} C ${CX - 120} ${TOP + 4}, ${CX - 260} ${TOP + 6}, ${CX - HALF - 12} ${TOP + 14} L ${CX - HALF - 12} ${BOT + 10} C ${CX - 260} ${BOT + 16}, ${CX - 120} ${BOT + 18}, ${CX} ${BOT + 16} C ${CX + 120} ${BOT + 18}, ${CX + 260} ${BOT + 16}, ${CX + HALF + 12} ${BOT + 10} L ${CX + HALF + 12} ${TOP + 14} C ${CX + 260} ${TOP + 6}, ${CX + 120} ${TOP + 4}, ${CX} ${TOP + SAG + 10} Z`}
			fill="#2a2724"
			stroke="#3a3632"
			strokeWidth={1}
		/>

		{/* page block: a few sheets fanning out at the outer edges and bottom */}
		{[9, 8, 7, 6, 5, 4, 3, 2, 1].map((k, i) => (
			<g key={k} transform={`translate(0 ${k})`}>
				<path d={pagePath(-1)} fill={i % 2 ? '#bdb7aa' : '#cbc5b8'} transform={`translate(${-k * 0.9} 0)`} />
				<path d={pagePath(1)} fill={i % 2 ? '#b5afa2' : '#c4beb1'} transform={`translate(${k * 0.9} 0)`} />
			</g>
		))}

		{/* the open spread */}
		<path d={pagePath(-1)} fill="url(#bk-left)" />
		<path d={pagePath(1)} fill="url(#bk-right)" />
		<g clipPath="url(#bk-pages)">
			<rect x={CX - HALF} y={TOP - 20} width={HALF * 2} height={BOT - TOP + 40} fill="url(#bk-light)" />
			<rect x={CX - HALF} y={TOP - 20} width={HALF * 2} height={BOT - TOP + 40} fill="#fff" filter="url(#bk-grain)" />
			<rect x={CX - 26} y={TOP - 20} width={52} height={BOT - TOP + 40} fill="url(#bk-gutter)" />
			{/* the faint ruled lines of the original drawing, now printed on the paper */}
			{[0, 1].map((side) =>
				[245, 275, 305, 613, 643, 673].map((y) => (
					<line key={`${side}-${y}`} x1={side ? CX + 30 : CX - HALF + 30} x2={side ? CX + HALF - 30 : CX - 30} y1={y} y2={y} stroke="#6f695e" strokeOpacity={0.22} strokeWidth={1.2} />
				)),
			)}
		</g>
		{/* fine sheet edges along the outer sides */}
		{Array.from({length: 7}, (_, i) => (
			<g key={i} opacity={0.35}>
				<line x1={CX - HALF - 1 - i * 1.1} x2={CX - HALF - 1 - i * 1.1} y1={TOP + 10 + i} y2={BOT - 2 + i} stroke={i % 2 ? '#8f897c' : '#e4dfd3'} strokeWidth={0.6} />
				<line x1={CX + HALF + 1 + i * 1.1} x2={CX + HALF + 1 + i * 1.1} y1={TOP + 10 + i} y2={BOT - 2 + i} stroke={i % 2 ? '#8a8477' : '#dcd7cb'} strokeWidth={0.6} />
			</g>
		))}
		{/* soft highlight along the top edges, where the light catches the paper */}
		<path d={`M ${CX - HALF + 4} ${TOP + 5} C ${CX - HALF * 0.7} ${TOP - 1}, ${CX - HALF * 0.25} ${TOP - 5}, ${CX - 6} ${TOP + SAG - 1}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={1.2} fill="none" />
		<path d={`M ${CX + 6} ${TOP + SAG - 1} C ${CX + HALF * 0.25} ${TOP - 5}, ${CX + HALF * 0.7} ${TOP - 1}, ${CX + HALF - 4} ${TOP + 5}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={1.2} fill="none" />
		{/* spine fold line */}
		<path d={`M ${CX} ${TOP + SAG} L ${CX} ${BOT + SAG * 0.4}`} stroke="#5d584f" strokeOpacity={0.5} strokeWidth={1.4} />
	</svg>
);

export const IntroBookSlide: React.FC = () => (
	<AbsoluteFill style={{background: 'radial-gradient(90% 70% at 50% 35%, #262626 0%, #171717 55%, #111 100%)'}}>
		{STARS.map((s, i) => (
			<div key={i} style={{position: 'absolute', left: s.x, top: s.y, width: s.s, height: s.s, borderRadius: '50%', background: '#fff', opacity: s.o}} />
		))}
		<Book />
		{/* logo and words printed in ink on the pages */}
		<Img
			src={staticFile('brand/offervisions-logo-black.png')}
			style={{position: 'absolute', left: CX - 112, top: 340, width: 224, opacity: 0.9, mixBlendMode: 'multiply'}}
		/>
		<div style={{position: 'absolute', left: 0, right: 0, top: 552, textAlign: 'center', fontFamily: SANS, fontSize: 30, fontWeight: 400, letterSpacing: '0.34em', paddingLeft: '0.34em', color: '#24211d', opacity: 0.9}}>
			OFFERVISIONS
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: 608, textAlign: 'center', fontFamily: SANS, fontSize: 17, fontWeight: 500, letterSpacing: '0.3em', paddingLeft: '0.3em', color: '#3a362f', opacity: 0.85}}>
			A SELF-DEVELOPMENT PODCAST
		</div>
		{/* horizon line */}
		<div style={{position: 'absolute', left: 0, right: 0, top: 858, height: 2, background: '#d9d4c8', opacity: 0.85}} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 946, textAlign: 'center', fontFamily: QUOTE, fontStyle: 'italic', fontSize: 47, lineHeight: 1.28, color: '#e6e0d4'}}>
			Opening up to yourself, to others,
			<br />
			and to everything life has to offer.
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: 1270, textAlign: 'center', fontFamily: SANS, fontSize: 20, letterSpacing: '0.3em', color: '#8a8780'}}>
			02&nbsp;&nbsp;/&nbsp;&nbsp;12
		</div>
	</AbsoluteFill>
);
