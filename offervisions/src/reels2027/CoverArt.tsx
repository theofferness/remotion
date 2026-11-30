import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import '../editorial/fonts';
import {SANS, SERIF} from '../editorial/fonts';
import {RATIO} from '../editorial/Logo';
import {rnd} from '../editorial/motion';
import {CropMarks, DevelopMask, EdgeCode, Grain, NAVY, PAPER, Sprockets} from './darkroom/Darkroom';

/*
 * COVER ART – one designed image per Reel, as a series.
 * Shared frame: the logo + OFFERVISIONS at the top, the episode and the slot at the bottom.
 * Each cover carries its Reel's own metaphor: the book, the darkroom print, the torn page, the vision board.
 * Every layout is centred, so the same art works at 9:16 (1920 high) and 4:5 (1350 high).
 */

const W = 1080;
const INK = NAVY;
const BLACK = '#0d0d0d';

type CoverProps = {readonly h: number};

export const Backdrop: React.FC<{readonly color: string; readonly seed: number}> = ({color, seed}) => (
	<AbsoluteFill style={{backgroundColor: color}}>
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 46%, rgba(255,255,255,0.07), transparent 70%)'}} />
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 100% 85% at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)'}} />
		<Grain seed={seed} opacity={0.07} />
	</AbsoluteFill>
);

/** The series frame: logo + wordmark on top, episode + slot at the bottom. */
export const Frame: React.FC<{readonly h: number; readonly episode: string; readonly color?: string}> = ({h, episode, color = '#fff'}) => {
	const top = h > 1500 ? 170 : 70;
	const bottom = h > 1500 ? h - 220 : h - 124;
	const lw = 92;
	return (
		<>
			<div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
				<Img src={staticFile(`brand/offervisions-logo-${color === '#fff' ? 'white' : 'black'}.png`)} style={{width: lw, height: lw * RATIO}} />
				<div style={{marginTop: 18, fontFamily: SANS, fontSize: 22, letterSpacing: '0.42em', color, paddingLeft: '0.42em'}}>OFFERVISIONS</div>
			</div>
			<div style={{position: 'absolute', top: bottom, left: 0, right: 0, textAlign: 'center', color}}>
				<div style={{fontFamily: SANS, fontWeight: 600, fontSize: 31, letterSpacing: '0.16em', paddingLeft: '0.16em'}}>{episode}</div>
				<div style={{marginTop: 16, fontFamily: SANS, fontWeight: 500, fontSize: 24, letterSpacing: '0.24em', paddingLeft: '0.24em', opacity: 0.75}}>MONDAYS 11 AM · BIG BANG RADIO</div>
			</div>
		</>
	);
};

/* ───────────────────────── 1 · Introduction – the book ───────────────────────── */

export const CoverIntro: React.FC<CoverProps> = ({h}) => {
	const cy = h / 2;
	const blockTop = cy + 150;
	return (
		<AbsoluteFill>
			<Backdrop color={BLACK} seed={5} />
			{/* a closed book lying on its side: boards, the block of pages, and a ribbon marking the first page */}
			<svg width={W} height={h} style={{position: 'absolute', inset: 0}}>
				<defs>
					<linearGradient id="ci-block" x1={0} y1={0} x2={0} y2={1}>
						<stop offset={0} stopColor="#f3efe6" />
						<stop offset={1} stopColor="#d9d3c6" />
					</linearGradient>
				</defs>
				<rect x={150} y={blockTop + 26} width={800} height={116} rx={6} fill="#000" opacity={0.55} transform="translate(10 18)" />
				<rect x={140} y={blockTop} width={820} height={20} rx={5} fill="#222" />
				<rect x={156} y={blockTop + 20} width={788} height={92} fill="url(#ci-block)" />
				{Array.from({length: 22}).map((_, i) => (
					<line key={i} x1={156} x2={944} y1={blockTop + 24 + i * 4} y2={blockTop + 24 + i * 4} stroke="#8a8272" strokeWidth={0.9} opacity={0.18 + rnd(i) * 0.12} />
				))}
				<rect x={140} y={blockTop + 112} width={820} height={20} rx={5} fill="#222" />
				{/* the ribbon */}
				<path d={`M 760 ${blockTop + 40} L 760 ${blockTop + 250} L 772 ${blockTop + 236} L 784 ${blockTop + 250} L 784 ${blockTop + 40} Z`} fill="#fff" opacity={0.92} />
			</svg>
			<div style={{position: 'absolute', top: cy - 330, left: 0, right: 0, textAlign: 'center', color: '#fff', fontFamily: SERIF}}>
				<div style={{fontSize: 170, lineHeight: 1, letterSpacing: '-0.03em'}}>This year</div>
				<div style={{fontSize: 118, lineHeight: 1.05, fontStyle: 'italic', fontWeight: 300, marginTop: 10}}>is built</div>
				<div style={{fontSize: 118, lineHeight: 1.05, fontStyle: 'italic', fontWeight: 300}}>like a book.</div>
			</div>
			<Frame h={h} episode="OPENING CREDITS · INTRODUCTION" />
		</AbsoluteFill>
	);
};

/* ───────────────────────── 2 · The Darkroom – the developing print ───────────────────────── */

export const CoverDarkroom: React.FC<CoverProps> = ({h}) => {
	const cy = h / 2 + (h > 1500 ? 10 : 0);
	const pw = 700;
	const ph = 860;
	const px = (W - pw) / 2 + 30;
	const py = cy - ph / 2;
	return (
		<AbsoluteFill>
			<Backdrop color="#0b0f22" seed={8} />
			<svg width={W} height={h} style={{position: 'absolute', inset: 0}}>
				{/* a film strip running past the print */}
				<g transform={`rotate(-8 ${W / 2} ${cy})`}>
					<rect x={40} y={cy - 1400} width={150} height={2800} fill="#05070f" />
					<Sprockets x={50} y={cy - 1400} length={2800} color="#232a4a" vertical pitch={30} />
					<Sprockets x={170} y={cy - 1400} length={2800} color="#232a4a" vertical pitch={30} />
					{[-2, -1, 0, 1, 2].map((k) => (
						<rect key={k} x={72} y={cy - 70 + k * 170} width={86} height={140} fill={NAVY} stroke="#3a4270" />
					))}
					<EdgeCode x={60} y={cy + 460} text="00 ▸ 00A ▸ 01" color="#8e97c4" size={14} rotate={-90} />
				</g>
				{/* the print */}
				<g transform={`rotate(3 ${px + pw / 2} ${cy})`}>
					<rect x={px + 14} y={py + 22} width={pw} height={ph} fill="#000" opacity={0.45} />
					<rect x={px} y={py} width={pw} height={ph} fill={PAPER} />
					<svg x={px} y={py} width={pw} height={ph} viewBox={`0 0 ${pw} ${ph}`}>
						<DevelopMask id="cv-a" w={pw} h={ph} progress={1.05} seed={4} />
						<DevelopMask id="cv-b" w={pw} h={ph} progress={0.66} seed={9} />
						<EdgeCode x={50} y={70} text="OFFERVISIONS 2027  ▸  PART ONE" color={INK} size={15} opacity={0.6} />
						<g mask="url(#cv-a)" fill={INK} fontFamily={SERIF}>
							<text x={50} y={330} fontSize={150} letterSpacing={-3}>
								The first
							</text>
							<text x={50} y={480} fontSize={150} letterSpacing={-3}>
								page
							</text>
						</g>
						<g mask="url(#cv-b)" fill={INK} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={70}>
							<text x={50} y={620}>isn’t about</text>
							<text x={50} y={710}>fixing anything.</text>
						</g>
					</svg>
				</g>
				<CropMarks x={px - 10} y={py - 10} w={pw + 40} h={ph + 40} color="#ffffff" gap={14} len={48} width={4} />
			</svg>
			<Frame h={h} episode="PART ONE · WINTER · VISUALISATION" />
		</AbsoluteFill>
	);
};

/* ───────────────────────── 3 · Chapter 1 – the torn page ───────────────────────── */

const tornEdge = (y: number, x0: number, x1: number, seed: number) => {
	const pts: string[] = [];
	for (let i = 0; i <= 36; i++) {
		const x = x0 + ((x1 - x0) * i) / 36;
		pts.push(`${x},${y + (rnd(seed + i) - 0.5) * 26 + Math.sin(i * 0.7) * 6}`);
	}
	return pts;
};

export const CoverChapter1: React.FC<CoverProps> = ({h}) => {
	const cy = h / 2;
	const x0 = 150;
	const x1 = 930;
	const tearY = cy + 60;
	const edge = tornEdge(tearY, x0, x1, 3);
	const topPoly = [`${x0},${cy - 470}`, `${x1},${cy - 470}`, ...edge.slice().reverse()].join(' ');
	const botPoly = [...edge, `${x1},${cy + 330}`, `${x0},${cy + 330}`].join(' ');
	return (
		<AbsoluteFill>
			<Backdrop color={NAVY} seed={11} />
			<svg width={W} height={h} style={{position: 'absolute', inset: 0, transformOrigin: `540px ${cy}px`, transform: `translateY(${h > 1500 ? 0 : 48}px) scale(${h > 1500 ? 1 : 0.76})`}}>
				<defs>
					<clipPath id="tp-top">
						<polygon points={topPoly} />
					</clipPath>
					<clipPath id="tp-bot">
						<polygon points={botPoly} />
					</clipPath>
				</defs>
				{/* the half that stays */}
				<g>
					<polygon points={botPoly} fill="#000" opacity={0.4} transform="translate(10 18)" />
					<polygon points={botPoly} fill={PAPER} />
					<text x={x0 + 60} y={cy + 230} fill={INK} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={104}>
						It’s learning.
					</text>
				</g>
				{/* the half that is let go: lifted, turning away */}
				<g transform={`translate(-34 -70) rotate(-6 ${x0} ${tearY})`}>
					<polygon points={topPoly} fill="#000" opacity={0.45} transform="translate(14 30)" />
					<polygon points={topPoly} fill={PAPER} />
					<line x1={x0 + 60} x2={x1 - 60} y1={cy - 380} y2={cy - 380} stroke={INK} strokeWidth={1} opacity={0.2} />
					<text x={x0 + 60} y={cy - 400} fill={INK} opacity={0.6} fontFamily={SANS} fontWeight={600} fontSize={16} letterSpacing={3}>
						CHAPTER 1
					</text>
					<g fill={INK} fontFamily={SERIF} fontSize={108} letterSpacing={-2}>
						<text x={x0 + 60} y={cy - 230}>
							Letting go
						</text>
						<text x={x0 + 60} y={cy - 100}>
							isn’t failing.
						</text>
					</g>
				</g>
			</svg>
			<Frame h={h} episode="CHAPTER 1 · LETTING GO OF RESOLUTIONS" />
		</AbsoluteFill>
	);
};

/* ───────────────────────── 4 · Chapter 2 – the vision board ───────────────────────── */

const BOARD_CARDS: {t: string[]; x: number; y: number; r: number}[] = [
	{t: ['Peaceful?'], x: 175, y: -330, r: -6},
	{t: ['Brave?'], x: 540, y: -380, r: 3},
	{t: ['Free?'], x: 880, y: -300, r: 7},
	{t: ['Someone', 'who rests.'], x: 150, y: 20, r: 5},
	{t: ['Someone who', 'speaks up.'], x: 930, y: 40, r: -5},
	{t: ['People.'], x: 230, y: 330, r: -3},
	{t: ['Someone', 'who creates.'], x: 560, y: 380, r: 2},
	{t: ['Communities.'], x: 880, y: 330, r: 6},
];

export const CoverChapter2: React.FC<CoverProps> = ({h}) => {
	const cy = h / 2 + (h > 1500 ? 0 : 10);
	const s = h > 1500 ? 1 : 0.82;
	return (
		<AbsoluteFill>
			<Backdrop color={NAVY} seed={14} />
			<svg width={W} height={h} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${W / 2} ${cy}) scale(${s}) translate(${-W / 2} 0)`}>
					{BOARD_CARDS.map((c, i) => {
						const cw = 230;
						const ch = 150;
						return (
							<g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}>
								<rect x={-cw / 2 + 8} y={-ch / 2 + 12} width={cw} height={ch} fill="#000" opacity={0.35} />
								<rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} fill={PAPER} />
								{c.t.map((l, li) => (
									<text key={l} x={0} y={(li - (c.t.length - 1) / 2) * 42 + 13} textAnchor="middle" fill={INK} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={c.t.length > 1 ? 34 : c.t[0].length > 9 ? 34 : 44}>
										{l}
									</text>
								))}
								<circle cx={0} cy={-ch / 2 + 14} r={8} fill="#c9d0f0" />
								<circle cx={-2} cy={-ch / 2 + 12} r={3} fill="#fff" opacity={0.8} />
							</g>
						);
					})}
					{/* the empty centre, circled in pencil, waiting for your word */}
					<path d={`M ${W / 2 + 250} 0 C ${W / 2 + 262} -150, ${W / 2 - 272} -158, ${W / 2 - 262} 0 C ${W / 2 - 256} 150, ${W / 2 + 240} 160, ${W / 2 + 258} -14`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
					<text x={W / 2} y={-40} textAnchor="middle" fill="#fff" fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={56}>
						Your word
					</text>
					<text x={W / 2} y={18} textAnchor="middle" fill="#fff" fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={56}>
						for 2027
					</text>
					<line x1={W / 2 - 150} x2={W / 2 + 150} y1={70} y2={70} stroke="#fff" strokeWidth={2} strokeDasharray="8 9" opacity={0.7} />
				</g>
			</svg>
			<Frame h={h} episode="CHAPTER 2 · YOUR VISION FOR 2027" />
		</AbsoluteFill>
	);
};

/* ───────────────────────── 5 · Chapter 3 – a voice, not a fact ───────────────────────── */

export const CoverChapter3: React.FC<CoverProps> = ({h}) => {
	const cy = h / 2 + (h > 1500 ? -10 : 20);
	const s = h > 1500 ? 1 : 0.8;
	const cw = 820;
	const chh = 420;
	return (
		<AbsoluteFill>
			<Backdrop color={NAVY} seed={17} />
			<svg width={W} height={h} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${W / 2} ${cy}) scale(${s})`}>
					{/* the critic's sentence on a slip of paper, now in quotation marks and signed */}
					<g transform="translate(0 -170) rotate(-2.5)">
						<rect x={-cw / 2 + 12} y={-chh / 2 + 20} width={cw} height={chh} fill="#000" opacity={0.4} />
						<rect x={-cw / 2} y={-chh / 2} width={cw} height={chh} fill={PAPER} />
						<text x={-cw / 2 + 60} y={-chh / 2 + 56} fill={INK} opacity={0.55} fontFamily={SANS} fontWeight={600} fontSize={16} letterSpacing={3}>
							CHAPTER 3
						</text>
						<text x={-290} y={80} textAnchor="end" fill={INK} fontFamily={SERIF} fontSize={150}>
							“
						</text>
						<text x={0} y={12} textAnchor="middle" fill="#7a7f93" fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={62}>
							I’m not good enough.
						</text>
						<text x={290} y={80} fill={INK} fontFamily={SERIF} fontSize={150}>
							”
						</text>
						<text x={cw / 2 - 70} y={120} textAnchor="end" fill={INK} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={44}>
							— Professor Doubt
						</text>
					</g>
					<g fill="#fff" fontFamily={SERIF} textAnchor="middle">
						<text x={0} y={250} fontSize={118} letterSpacing={-2}>
							It’s a voice,
						</text>
						<text x={0} y={378} fontSize={118} fontStyle="italic" fontWeight={300}>
							not a fact.
						</text>
					</g>
				</g>
			</svg>
			<Frame h={h} episode="CHAPTER 3 · THE VOICE THAT JUDGES YOU" />
		</AbsoluteFill>
	);
};
