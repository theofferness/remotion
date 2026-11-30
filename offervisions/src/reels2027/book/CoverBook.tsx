import React from 'react';
import {AbsoluteFill} from 'remotion';
import '../../editorial/fonts';
import {SANS, SERIF} from '../../editorial/fonts';
import {PAPER} from '../darkroom/Darkroom';
import {Backdrop, Frame} from '../CoverArt';
import {type ChapterSpec, PENCIL, SEASON_STYLE} from './ChapterBook';

/*
 * Cover art for a chapter Reel, in the series style: season backdrop, the logo + OFFERVISIONS on top,
 * the episode + slot at the bottom, and one image built from the chapter's own idea.
 * Works at 9:16 (h = 1920) and 4:5 (h = 1350).
 */

const W = 1080;

const Card: React.FC<{readonly spec: Extract<ChapterSpec['cover'], {type: 'card'}>; readonly ink: string; readonly n: number}> = ({spec, ink, n}) => {
	const cw = 840;
	const lines = spec.card;
	const chh = 150 + lines.reduce((a, l) => a + l.size * 1.3, 0) + (spec.signed ? 60 : 0);
	let y = -chh / 2 + 120;
	return (
		<g transform={`translate(0 ${-chh / 2 - 40}) rotate(-2.5)`}>
			<rect x={-cw / 2 + 12} y={-chh / 2 + 20} width={cw} height={chh} fill="#000" opacity={0.35} />
			<rect x={-cw / 2} y={-chh / 2} width={cw} height={chh} fill={PAPER} />
			<text x={-cw / 2 + 60} y={-chh / 2 + 56} fill={ink} opacity={0.55} fontFamily={SANS} fontWeight={600} fontSize={16} letterSpacing={3}>
				{`CHAPTER ${n}`}
			</text>
			{lines.map((l, i) => {
				y += l.size * 1.3;
				const struck = spec.strikeFirst && i === 0;
				const w = l.t.length * l.size * 0.43;
				return (
					<g key={i}>
						<text x={0} y={y} textAnchor="middle" fill={l.pencil || struck ? PENCIL : ink} fontFamily={SERIF} fontStyle={l.italic ? 'italic' : 'normal'} fontWeight={l.italic ? 300 : 400} fontSize={l.size}>
							{l.t}
						</text>
						{struck ? <path d={`M ${-w / 2 - 14} ${y - l.size * 0.3 + 3} C ${-w / 6} ${y - l.size * 0.3 - 5}, ${w / 6} ${y - l.size * 0.3 + 5}, ${w / 2 + 14} ${y - l.size * 0.3 - 2}`} stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" /> : null}
					</g>
				);
			})}
			{spec.quoteMarks ? (
				<g fill={ink} fontFamily={SERIF} fontSize={150}>
					<text x={-cw / 2 + 40} y={-chh / 2 + 150}>
						“
					</text>
					<text x={cw / 2 - 110} y={y + 60}>
						”
					</text>
				</g>
			) : null}
			{spec.signed ? (
				<text x={cw / 2 - 70} y={y + 70} textAnchor="end" fill={ink} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={42}>
					{spec.signed}
				</text>
			) : null}
		</g>
	);
};

const Cards: React.FC<{readonly cards: readonly (readonly string[])[]; readonly ink: string}> = ({cards, ink}) => {
	const pos = [
		[-365, -330, -6],
		[0, -380, 3],
		[340, -300, 7],
		[-390, 20, 5],
		[390, 40, -5],
		[-310, 330, -3],
		[20, 380, 2],
		[340, 330, 6],
	];
	return (
		<>
			{cards.slice(0, 8).map((c, i) => {
				const [x, y, r] = pos[i];
				const cw = 230;
				const ch = 150;
				return (
					<g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
						<rect x={-cw / 2 + 8} y={-ch / 2 + 12} width={cw} height={ch} fill="#000" opacity={0.35} />
						<rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} fill={PAPER} />
						{c.map((l, li) => (
							<text key={l} x={0} y={(li - (c.length - 1) / 2) * 42 + 13} textAnchor="middle" fill={ink} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={c.length > 1 ? 34 : l.length > 9 ? 34 : 44}>
								{l}
							</text>
						))}
						<circle cx={0} cy={-ch / 2 + 14} r={8} fill="#c9d0f0" />
					</g>
				);
			})}
		</>
	);
};

/** A small drawn object above the statement, in the page's ink on a paper panel. */
const Prop: React.FC<{readonly kind: Extract<ChapterSpec['cover'], {type: 'statement'}>['prop']; readonly ink: string}> = ({kind, ink}) => {
	const panel = (children: React.ReactNode, w = 620, h = 360) => (
		<g transform="rotate(-2)">
			<rect x={-w / 2 + 12} y={-h / 2 + 18} width={w} height={h} fill="#000" opacity={0.35} />
			<rect x={-w / 2} y={-h / 2} width={w} height={h} fill={PAPER} />
			{children}
		</g>
	);
	switch (kind) {
		case 'battery':
			return panel(
				<>
					<rect x={-200} y={-80} width={360} height={160} rx={22} fill="none" stroke={ink} strokeWidth={7} />
					<rect x={160} y={-34} width={28} height={68} rx={8} fill={ink} />
					<rect x={-182} y={-62} width={46} height={124} rx={10} fill={ink} opacity={0.35} />
					<text x={0} y={150} textAnchor="middle" fill={ink} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={44}>
						8%
					</text>
				</>,
			);
		case 'checks':
			return panel(
				<>
					{[0, 1, 2].map((i) => (
						<g key={i} transform={`translate(-220 ${-100 + i * 100})`}>
							<rect x={0} y={-30} width={52} height={52} rx={5} fill="none" stroke={ink} strokeWidth={3} opacity={0.6} />
							<path d="M 8 -4 L 22 14 L 56 -40" stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
							<line x1={90} x2={90 + 300 - i * 50} y1={4} y2={4} stroke={ink} strokeWidth={3} opacity={0.25} />
						</g>
					))}
				</>,
			);
		case 'calm': {
			const pts = Array.from({length: 90}, (_, i) => {
				const u = i / 89;
				const amp = u < 0.45 ? 60 : u < 0.6 ? 60 * (1 - (u - 0.45) / 0.15) + 12 : 12;
				return `${-260 + u * 520},${Math.sin(u * (u < 0.5 ? 70 : 14)) * amp}`;
			}).join(' ');
			return panel(<polyline points={pts} stroke={ink} strokeWidth={5} fill="none" strokeLinejoin="round" />, 640, 300);
		}
		case 'steps':
			return panel(
				<>
					<path d="M -230 90 L -90 30 L 50 -30 L 190 -90" stroke={ink} strokeWidth={3} strokeDasharray="6 10" fill="none" opacity={0.5} />
					{[-230, -90, 50, 190].map((x, i) => (
						<circle key={x} cx={x} cy={90 - i * 60} r={20} fill={i === 0 ? ink : PAPER} stroke={ink} strokeWidth={4} />
					))}
				</>,
				620,
				320,
			);
		case 'circle':
			return panel(
				<>
					<path d="M 230 0 C 240 -120, -250 -128, -240 0 C -234 118, 220 126, 236 -12" stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" />
					<line x1={-130} x2={130} y1={10} y2={10} stroke={ink} strokeWidth={2} strokeDasharray="8 9" opacity={0.6} />
				</>,
			);
		case 'envelope':
			return panel(
				<>
					<rect x={-230} y={-130} width={460} height={260} fill="#fffdf7" stroke={ink} strokeOpacity={0.4} strokeWidth={2} />
					<path d="M -230 -130 L 0 30 L 230 -130" stroke={ink} strokeOpacity={0.45} strokeWidth={2} fill="none" />
					<circle cx={0} cy={30} r={26} fill={ink} />
				</>,
			);
		case 'tally':
			return panel(
				<>
					{[0, 1, 2, 3].map((i) => (
						<line key={i} x1={-150 + i * 70} y1={-90} x2={-140 + i * 70} y2={90} stroke={ink} strokeWidth={9} strokeLinecap="round" />
					))}
					<line x1={-190} y1={70} x2={110} y2={-70} stroke={ink} strokeWidth={9} strokeLinecap="round" />
				</>,
			);
		case 'mask':
			return panel(
				<>
					<rect x={-200} y={-90} width={400} height={110} fill="#fbfaf6" stroke={ink} strokeOpacity={0.2} transform="rotate(-8 -200 -90)" />
					<text x={-170} y={-40} fill={PENCIL} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={56} transform="rotate(-8 -200 -90)">
						“I’m fine.”
					</text>
				</>,
				620,
				300,
			);
		case 'rings':
			return panel(
				<>
					{[50, 100, 150].map((r, i) => (
						<circle key={r} cx={0} cy={0} r={r} fill="none" stroke={ink} strokeWidth={i === 0 ? 6 : 4} opacity={0.9 - i * 0.2} />
					))}
					<circle cx={0} cy={0} r={12} fill={ink} />
				</>,
				620,
				380,
			);
		case 'cup':
			return panel(
				<>
					<path d="M -110 -120 L -80 120 L 80 120 L 110 -120" fill="none" stroke={ink} strokeWidth={7} strokeLinejoin="round" />
					<path d="M 104 -70 C 190 -70, 190 50, 88 50" fill="none" stroke={ink} strokeWidth={7} />
					<path d="M -84 90 L 84 90 L 80 120 L -80 120 Z" fill={ink} opacity={0.7} />
				</>,
			);
		case 'box':
			return panel(
				<>
					<path d="M -200 -40 L 200 -40 L 170 140 L -170 140 Z" fill="none" stroke={ink} strokeWidth={5} />
					<path d="M -200 -40 L -250 -110 M 200 -40 L 250 -110" stroke={ink} strokeWidth={5} />
				</>,
			);
	}
};

export const ChapterCover: React.FC<{readonly spec: ChapterSpec; readonly h: number}> = ({spec, h}) => {
	const st = SEASON_STYLE[spec.season];
	const light = st.ink !== '#ffffff';
	const fg = light ? st.ink : '#ffffff';
	const cy = h / 2 + (h > 1500 ? 0 : 24);
	const s = h > 1500 ? 1 : 0.78;
	const cv = spec.cover;
	const statement = (lines: readonly string[], top: number) => (
		<g fill={fg} fontFamily={SERIF} textAnchor="middle">
			{lines.map((l, i) => (
				<text key={i} x={0} y={top + i * 128} fontSize={112} fontStyle={i === lines.length - 1 ? 'italic' : 'normal'} fontWeight={i === lines.length - 1 ? 300 : 400} letterSpacing={-2}>
					{l}
				</text>
			))}
		</g>
	);
	return (
		<AbsoluteFill>
			<Backdrop color={st.bg} seed={spec.n * 3} />
			<svg width={W} height={h} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${W / 2} ${cy}) scale(${s})`}>
					{cv.type === 'card' ? (
						<>
							<Card spec={cv} ink={st.pageInk} n={spec.n} />
							{statement(cv.statement, 230)}
						</>
					) : cv.type === 'cards' ? (
						<>
							<Cards cards={cv.cards} ink={st.pageInk} />
							<path d="M 250 0 C 262 -150, -272 -158, -262 0 C -256 150, 240 160, 258 -14" stroke={fg} strokeWidth={4} fill="none" strokeLinecap="round" />
							<text x={0} y={-30} textAnchor="middle" fill={fg} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={56}>
								{cv.center[0]}
							</text>
							<text x={0} y={30} textAnchor="middle" fill={fg} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={56}>
								{cv.center[1]}
							</text>
						</>
					) : (
						<>
							<g transform="translate(0 -250)">
								<Prop kind={cv.prop} ink={st.pageInk} />
							</g>
							{statement(cv.lines.filter(Boolean) as string[], 120)}
						</>
					)}
				</g>
			</svg>
			<Frame h={h} episode={`CHAPTER ${spec.n} · ${spec.title.toUpperCase()}`} color={light ? st.ink : '#fff'} />
		</AbsoluteFill>
	);
};
