import {Audio} from '@remotion/media';
import React, {useContext} from 'react';
import {AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '../../editorial/fonts';
import {SANS, SERIF} from '../../editorial/fonts';
import {EXPO_OUT, IN_OUT, mix, p} from '../../editorial/motion';
import {SFX} from '../../reels/kit/Sfx';
import {Grain, PAPER} from '../darkroom/Darkroom';
import {ChapterPage, CH, CoverFront, CoverInside, CW, CX, CY, Gutter, Leaf, type Line, LoopFrame, OB, PH, PW, PX, PY, SeasonCtx, type SeasonLook, Stage, useGlyphX, Written} from '../darkroom/Opening';

/*
 * CHAPTER BOOK – the reusable Offervisions chapter Reel.
 * Every chapter Reel shares one story: the intro (the hand offers the O, "Be visionary.", the season's cover opens),
 * the chapter page, three handwritten pages, the challenge on the facing page, the pages riffle back,
 * "Listen to the podcast · LINK IN BIO", and the loop back to the cover.
 * A chapter is described as data (ChapterSpec). Page content is a stack of blocks; each block is written or drawn
 * in turn, and the whole timeline (and camera) is derived from how long each line takes to write.
 * Topic-specific visuals are blocks too – add a new block type when an episode needs its own image.
 */

/* ───────────────────────── seasons ───────────────────────── */

export type SeasonKey = 'winter' | 'spring' | 'summer' | 'fall' | 'epilogue';

export type SeasonStyle = SeasonLook & {readonly room: readonly [string, string]; readonly pageInk: string; readonly ctaInk: string};

export const SEASON_STYLE: Record<SeasonKey, SeasonStyle> = {
	winter: {bg: '#141a36', ink: '#ffffff', logo: 'white', part: 'PART ONE · WINTER', theme: 'Visualisation', room: ['#141a36', '#0b0f22'], pageInk: '#141a36', ctaInk: '#ffffff'},
	spring: {bg: '#142a20', ink: '#ffffff', logo: 'white', part: 'PART TWO · SPRING', theme: 'Realisation', room: ['#163024', '#08130d'], pageInk: '#142a20', ctaInk: '#ffffff'},
	summer: {bg: '#c99a2e', ink: '#2a1810', logo: 'black', part: 'PART THREE · SUMMER', theme: 'Connection', room: ['#b8892a', '#5f4310'], pageInk: '#2a1810', ctaInk: '#2a1810'},
	fall: {bg: '#4a1420', ink: '#ffffff', logo: 'white', part: 'PART FOUR · FALL', theme: 'Integration', room: ['#4a1420', '#22080e'], pageInk: '#4a1420', ctaInk: '#ffffff'},
	epilogue: {bg: '#f3ede2', ink: '#1f1f1f', logo: 'black', part: 'EPILOGUE · DECEMBER', theme: 'Clear the Way', room: ['#d8cfbf', '#9c917e'], pageInk: '#1f1f1f', ctaInk: '#1f1f1f'},
};

export const PENCIL = '#7a7f93';

/* ───────────────────────── spec ───────────────────────── */

export type TextLine = {readonly t: string; readonly size: number; readonly italic?: boolean; readonly pencil?: boolean};

export type Block =
	| {readonly type: 'label'; readonly text: string}
	| {readonly type: 'lines'; readonly lines: readonly TextLine[]; readonly underline?: boolean}
	| {readonly type: 'rule'}
	| {readonly type: 'gap'; readonly h: number}
	/** a line is written, struck through, and corrected underneath */
	| {readonly type: 'strike'; readonly line: TextLine; readonly correction: TextLine}
	/** a pencil sentence gets quotation marks drawn around it and is signed */
	| {readonly type: 'quote'; readonly line: TextLine; readonly signed?: string}
	/** paper cards pinned in a row */
	| {readonly type: 'cards'; readonly cards: readonly (readonly string[])[]}
	/** n tally marks */
	| {readonly type: 'tally'; readonly n: number}
	/** a pencil circle around an empty space with a label */
	| {readonly type: 'circle'; readonly label: string}
	/** a checklist: each item gets a box, is written, then ticked */
	| {readonly type: 'checks'; readonly items: readonly string[]; readonly size?: number}
	/** a battery / energy gauge that drains, then refills a little */
	| {readonly type: 'battery'; readonly label?: string}
	/** two columns, left crossed out (e.g. "should" vs "want") */
	| {readonly type: 'versus'; readonly left: readonly string[]; readonly right: readonly string[]; readonly leftLabel: string; readonly rightLabel: string; readonly noStrike?: boolean}
	/** a word written large, then circled */
	| {readonly type: 'circleWord'; readonly line: TextLine}
	/** a sealed envelope / letter opening: "Dear me," + lines */
	| {readonly type: 'letter'; readonly lines: readonly TextLine[]; readonly sign?: string}
	/** a heart-rate style line that calms from jagged to smooth */
	| {readonly type: 'calm'; readonly label?: string}
	/** a dotted path with three steps, each lit in turn */
	| {readonly type: 'steps'; readonly items: readonly string[]}
	/** a mask: "I'm fine" written on a paper mask that lifts, revealing the true line */
	| {readonly type: 'reveal'; readonly cover: TextLine; readonly under: TextLine}
	/** a box being emptied: items crossed out one by one, leaving room */
	| {readonly type: 'declutter'; readonly items: readonly string[]; readonly keep: string}
	/** three concentric circles of people, drawn from the inside out */
	| {readonly type: 'rings'; readonly labels: readonly [string, string, string]}
	/** a ladder of small steps, built rung by rung from the bottom; optional first rung lit */
	| {readonly type: 'ladder'; readonly bottom: string; readonly top: string; readonly litFirst?: boolean}
	/** a cup that empties, then is refilled */
	| {readonly type: 'cup'};

export type PageSpec = {readonly blocks: readonly Block[]};

export type CoverSpec =
	| {readonly type: 'card'; readonly card: readonly TextLine[]; readonly quoteMarks?: boolean; readonly signed?: string; readonly strikeFirst?: boolean; readonly statement: readonly [string, string]}
	| {readonly type: 'cards'; readonly cards: readonly (readonly string[])[]; readonly center: readonly [string, string]}
	| {readonly type: 'statement'; readonly lines: readonly [string, string, string?]; readonly prop: 'battery' | 'checks' | 'calm' | 'steps' | 'circle' | 'envelope' | 'tally' | 'mask' | 'box' | 'rings' | 'cup'};

export type ChapterSpec = {
	readonly id: string; // composition id suffix, e.g. "Chapter4"
	readonly n: number;
	readonly season: SeasonKey;
	readonly title: string;
	readonly date: string; // "Monday, February 22"
	readonly pages: readonly [PageSpec, PageSpec, PageSpec];
	readonly challenge: PageSpec; // written on the facing page
	readonly cover: CoverSpec;
};

/* ───────────────────────── layout + timing ───────────────────────── */

const SPEED = 0.45;
const writeFrames = (t: string, speed = SPEED) => {
	const spaces = (t.match(/ /g) ?? []).length;
	return (t.length - spaces) * (0.47 / speed) + spaces * 4 + 8;
};

const CARD_W = 182;
const CARD_H = 124;

const blockHeight = (b: Block): number => {
	switch (b.type) {
		case 'label':
			return 52;
		case 'lines':
			return b.lines.reduce((a, l) => a + l.size * 1.16, 0) + (b.underline ? 18 : 0) + 10;
		case 'rule':
			return 44;
		case 'gap':
			return b.h;
		case 'strike':
			return b.line.size * 1.2 + b.correction.size * 1.3 + 20;
		case 'quote':
			return b.line.size * 1.4 + (b.signed ? 64 : 0) + 10;
		case 'cards':
			return Math.ceil(b.cards.length / 3) * (CARD_H + 26) + 10;
		case 'tally':
			return 120;
		case 'circle':
			return 250;
		case 'checks':
			return b.items.length * ((b.size ?? 46) * 1.5) + 10;
		case 'battery':
			return 210;
		case 'versus':
			return 60 + Math.max(b.left.length, b.right.length) * 62 + 20;
		case 'circleWord':
			return b.line.size * 1.6 + 20;
		case 'letter':
			return 70 + b.lines.reduce((a, l) => a + l.size * 1.2, 0) + (b.sign ? 70 : 0) + 30;
		case 'calm':
			return 200;
		case 'steps':
			return 90 + b.items.length * 80;
		case 'reveal':
			return Math.max(b.cover.size, b.under.size) * 1.9 + 30;
		case 'declutter':
			return b.items.length * 58 + 90;
		case 'rings':
			return 440;
		case 'ladder':
			return 330;
		case 'cup':
			return 280;
	}
};

const blockFrames = (b: Block, speed: number): number => {
	switch (b.type) {
		case 'label':
			return 10;
		case 'lines':
			return b.lines.reduce((a, l) => a + writeFrames(l.t, speed), 0) + (b.underline ? 18 : 0);
		case 'rule':
		case 'gap':
			return 4;
		case 'strike':
			return writeFrames(b.line.t, speed) + 22 + writeFrames(b.correction.t, speed);
		case 'quote':
			return writeFrames(b.line.t, speed) + 26 + (b.signed ? writeFrames(b.signed, speed) : 0);
		case 'cards':
			return b.cards.length * 12 + 18;
		case 'tally':
			return b.n * 13 + 8;
		case 'circle':
			return 44;
		case 'checks':
			return b.items.reduce((a, t) => a + writeFrames(t, speed) + 12, 0);
		case 'battery':
			return 70;
		case 'versus':
			return 16 + [...b.left, ...b.right].reduce((a, t) => a + writeFrames(t, speed * 1.2), 0) + b.left.length * 10;
		case 'circleWord':
			return writeFrames(b.line.t, speed) + 28;
		case 'letter':
			return 20 + b.lines.reduce((a, l) => a + writeFrames(l.t, speed), 0) + (b.sign ? writeFrames(b.sign, speed) : 0);
		case 'calm':
			return 70;
		case 'steps':
			return 20 + b.items.reduce((a, t) => a + writeFrames(t, speed) + 10, 0);
		case 'reveal':
			return writeFrames(b.cover.t, speed) + 30 + writeFrames(b.under.t, speed);
		case 'declutter':
			return b.items.reduce((a, t) => a + writeFrames(t, speed * 1.2) + 14, 0) + writeFrames(b.keep, speed) + 10;
		case 'rings':
			return 80;
		case 'ladder':
			return 70;
		case 'cup':
			return 70;
	}
};

const wordsIn = (b: Block): number => {
	const count = (s: string) => s.split(/\s+/).filter(Boolean).length;
	switch (b.type) {
		case 'lines':
		case 'letter':
			return b.lines.reduce((a, l) => a + count(l.t), 0);
		case 'strike':
			return count(b.line.t) + count(b.correction.t);
		case 'quote':
			return count(b.line.t) + 2;
		case 'cards':
			return b.cards.flat().join(' ').split(' ').length;
		case 'checks':
		case 'steps':
			return b.items.join(' ').split(' ').length;
		case 'versus':
			return [...b.left, ...b.right].join(' ').split(' ').length;
		case 'reveal':
			return count(b.cover.t) + count(b.under.t);
		case 'declutter':
			return b.items.join(' ').split(' ').length + count(b.keep);
		default:
			return 1;
	}
};

type Placed = {readonly block: Block; readonly y: number; readonly start: number; readonly end: number};
type PagePlan = {readonly placed: readonly Placed[]; readonly start: number; readonly end: number};

const planPage = (page: PageSpec, start: number, speed: number, top = 150): PagePlan => {
	const total = page.blocks.reduce((acc, b) => acc + blockHeight(b), 0);
	let y = top + Math.max(0, (PH - 110 - top - total) * 0.42);
	let t = start;
	const placed: Placed[] = [];
	for (const b of page.blocks) {
		const d = blockFrames(b, speed);
		placed.push({block: b, y, start: t, end: t + d});
		y += blockHeight(b);
		t += d + (b.type === 'label' || b.type === 'rule' || b.type === 'gap' ? 0 : 6);
	}
	return {placed, start, end: t};
};

const holdFor = (page: PageSpec, k: number) => Math.round(Math.max(36, Math.min(80, 26 + page.blocks.reduce((a, b) => a + wordsIn(b), 0) * 1.6)) * k);

export type Plan = {
	readonly speed: number;
	readonly turns: readonly (readonly [number, number])[];
	readonly pages: readonly PagePlan[];
	readonly challenge: PagePlan;
	readonly panLeft: number;
	readonly riffle: number;
	readonly cta: number;
	readonly end: number;
};

const MAX_FRAMES = 1790; // < 60 s

export const planChapter = (spec: ChapterSpec): Plan => {
	const attempt = (speed: number, holdK: number): Plan => {
		const turns: [number, number][] = [[192, 236]];
		const pages: PagePlan[] = [];
		let t = 244;
		for (let i = 0; i < 3; i++) {
			const pp = planPage(spec.pages[i], t, speed);
			pages.push(pp);
			const hold = holdFor(spec.pages[i], holdK);
			if (i < 2) {
				const a = Math.round(pp.end + hold);
				turns.push([a, a + 44]);
				t = a + 52;
			} else {
				t = Math.round(pp.end + hold);
			}
		}
		const panLeft = t;
		const challenge = planPage(spec.challenge, panLeft + 34, speed, 170);
		const riffle = Math.round(challenge.end + holdFor(spec.challenge, holdK) + 20);
		const cta = riffle + 90;
		return {speed, turns, pages, challenge, panLeft, riffle, cta, end: cta + 92};
	};
	let speed = SPEED;
	let holdK = 1;
	let plan = attempt(speed, holdK);
	while (plan.end > MAX_FRAMES && speed < 0.62) {
		speed += 0.02;
		holdK = Math.max(0.7, holdK - 0.04);
		plan = attempt(speed, holdK);
	}
	return plan;
};

/* ───────────────────────── page furniture ───────────────────────── */

type Ctx = {readonly ink: string; readonly done: boolean; readonly id: string; readonly speed: number};
const InkCtx = React.createContext<Ctx>({ink: '#141a36', done: false, id: 'x', speed: SPEED});

const lineOf = (l: TextLine, x: number, y: number, ink: string): Line & {color: string} => ({
	text: l.t,
	x,
	y,
	size: l.size,
	italic: l.italic,
	weight: l.italic ? 300 : 400,
	ls: l.size > 70 ? -1.5 : -0.5,
	color: l.pencil ? PENCIL : ink,
});

/** Writes a list of lines in the given colours (one Written per colour group, in order). */
const WriteLines: React.FC<{readonly lines: readonly (Line & {color: string})[]; readonly start: number; readonly id: string}> = ({lines, start, id}) => {
	const {done, speed} = useContext(InkCtx);
	let t = start;
	return (
		<>
			{lines.map((l, i) => {
				const s = t;
				t += writeFrames(l.text, speed);
				return <Written key={i} id={`${id}-${i}`} lines={[l]} start={s} color={l.color} speed={speed} done={done} outline={!done} />;
			})}
		</>
	);
};

const Head: React.FC<{readonly folio: string; readonly chapter: number}> = ({folio, chapter}) => {
	const {ink} = useContext(InkCtx);
	return (
		<>
			<g fontFamily={SANS} fontWeight={600} fontSize={16} letterSpacing={3} fill={ink} opacity={0.62}>
				<text x={72} y={84}>
					OFFERVISIONS 2027
				</text>
				<text x={PW - 72} y={84} textAnchor="end">
					{`CHAPTER ${chapter}`}
				</text>
			</g>
			<line x1={72} y1={106} x2={PW - 72} y2={106} stroke={ink} strokeWidth={1} opacity={0.18} />
			<text x={PW / 2} y={PH - 40} textAnchor="middle" fill={ink} opacity={0.5} fontFamily={SERIF} fontSize={22}>
				{folio}
			</text>
		</>
	);
};

/* ───────────────────────── blocks ───────────────────────── */

const BlockView: React.FC<{readonly pl: Placed; readonly k: number}> = ({pl, k}) => {
	const f = useCurrentFrame();
	const {ink, done, id, speed} = useContext(InkCtx);
	const {block: b, y, start} = pl;
	const bid = `${id}b${k}`;
	const prog = (a: number, d: number) => (done ? 1 : p(f, a, a + d, IN_OUT));
	switch (b.type) {
		case 'label':
			return (
				<text x={72} y={y + 30} fill={ink} opacity={0.7 * (done ? 1 : p(f, start, start + 12))} fontFamily={SANS} fontWeight={600} fontSize={22} letterSpacing={3.4}>
					{b.text}
				</text>
			);
		case 'rule':
			return <line x1={72} y1={y + 22} x2={PW - 72} y2={y + 22} stroke={ink} strokeWidth={1} opacity={0.12} />;
		case 'gap':
			return null;
		case 'lines': {
			let yy = y;
			const ls = b.lines.map((l) => {
				yy += l.size * 1.16;
				return lineOf(l, 72, yy - l.size * 0.2, ink);
			});
			const last = ls[ls.length - 1];
			const xs = useGlyphXSafe(b.underline ? [last] : []);
			const uk = prog(pl.end - 16, 16);
			return (
				<>
					<WriteLines lines={ls} start={start} id={bid} />
					{b.underline && xs ? <line x1={72} y1={last.y + 16} x2={72 + xs * uk} y2={last.y + 16} stroke={ink} strokeWidth={3} strokeLinecap="round" opacity={uk > 0 ? 0.85 : 0} /> : null}
				</>
			);
		}
		case 'strike': {
			const l1 = lineOf(b.line, 72, y + b.line.size, ink);
			const c = lineOf(b.correction, 72, y + b.line.size * 1.2 + b.correction.size * 1.05, ink);
			const w1 = writeFrames(b.line.t, speed);
			const xs = useGlyphXSafe([l1]);
			const sk = prog(start + w1 + 2, 14);
			const len = (xs ?? 300) + 20;
			return (
				<>
					<WriteLines lines={[l1]} start={start} id={`${bid}a`} />
					{xs ? (
						<path
							d={`M 66 ${l1.y - b.line.size * 0.3 + 3} C ${72 + xs * 0.3} ${l1.y - b.line.size * 0.3 - 4}, ${72 + xs * 0.7} ${l1.y - b.line.size * 0.3 + 5}, ${80 + xs} ${l1.y - b.line.size * 0.3 - 2}`}
							stroke={ink}
							strokeWidth={4}
							strokeLinecap="round"
							fill="none"
							strokeDasharray={len}
							strokeDashoffset={len * (1 - sk)}
							opacity={sk > 0 ? 0.9 : 0}
						/>
					) : null}
					<WriteLines lines={[c]} start={start + w1 + 22} id={`${bid}c`} />
				</>
			);
		}
		case 'quote': {
			const l = lineOf({...b.line, pencil: b.line.pencil ?? true}, 112, y + b.line.size * 1.1, ink);
			const xs = useGlyphXSafe([l]);
			const w = writeFrames(b.line.t, speed);
			const q1 = prog(start + w + 2, 10);
			const q2 = prog(start + w + 14, 10);
			const end = 112 + (xs ?? 400);
			return (
				<>
					<WriteLines lines={[l]} start={start} id={`${bid}q`} />
					<g fill={ink} fontFamily={SERIF} fontSize={b.line.size * 2}>
						<text x={56} y={l.y + b.line.size * 0.5} opacity={q1}>
							“
						</text>
						<text x={end + 6} y={l.y + b.line.size * 0.5} opacity={q2}>
							”
						</text>
					</g>
					{b.signed && xs ? <WriteLines lines={[lineOf({t: b.signed, size: 40, italic: true}, Math.max(240, end - 280), l.y + 70, ink)]} start={start + w + 26} id={`${bid}s`} /> : null}
				</>
			);
		}
		case 'cards':
			return (
				<>
					{b.cards.map((c, i) => {
						const at = start + 8 + i * 12;
						const kk = done ? 1 : p(f, at, at + 20, EXPO_OUT);
						if (kk <= 0) return null;
						const col = i % 3;
						const row = Math.floor(i / 3);
						const x = 72 + col * (CARD_W + 15) + CARD_W / 2;
						const cy = y + row * (CARD_H + 26) + CARD_H / 2 + 6;
						const rot = [-3, 2, -1.5, 2.5, -2, 1][i % 6];
						const size = c.length > 1 ? 28 : c[0].length > 9 ? 29 : 36;
						return (
							<g key={i} opacity={Math.min(1, kk * 1.4)} transform={`translate(${x} ${cy - (1 - kk) * 40}) rotate(${rot + (1 - kk) * 6})`}>
								<rect x={-CARD_W / 2 + 4} y={-CARD_H / 2 + 6} width={CARD_W} height={CARD_H} fill="#000" opacity={0.1} />
								<rect x={-CARD_W / 2} y={-CARD_H / 2} width={CARD_W} height={CARD_H} fill="#fbfaf6" stroke={ink} strokeOpacity={0.14} />
								{c.map((t, li) => (
									<text key={t} x={0} y={(li - (c.length - 1) / 2) * 34 + 11} textAnchor="middle" fill={ink} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={size}>
										{t}
									</text>
								))}
								<circle cx={0} cy={-CARD_H / 2 + 10} r={5.5} fill={ink} />
							</g>
						);
					})}
				</>
			);
		case 'tally':
			return (
				<>
					{Array.from({length: b.n}).map((_, i) => {
						const kk = prog(start + i * 13, 8);
						const x = 92 + i * 46;
						return <line key={i} x1={x} y1={y + 10} x2={x + 6} y2={y + 10 + 90 * kk} stroke={ink} strokeWidth={5} strokeLinecap="round" opacity={kk > 0 ? 0.9 : 0} />;
					})}
				</>
			);
		case 'circle': {
			const kk = prog(start, 28);
			const cy = y + 125;
			const cx = PW / 2;
			const len = 1100;
			return (
				<>
					<path d={`M ${cx + 236} ${cy} C ${cx + 246} ${cy - 132}, ${cx - 256} ${cy - 140}, ${cx - 246} ${cy} C ${cx - 240} ${cy + 130}, ${cx + 226} ${cy + 138}, ${cx + 242} ${cy - 12}`} stroke={ink} strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - kk)} opacity={kk > 0 ? 0.85 : 0} />
					<line x1={cx - 130} y1={cy - 8} x2={cx + 130} y2={cy - 8} stroke={ink} strokeWidth={1.5} strokeDasharray="6 7" opacity={0.45 * prog(start + 26, 12)} />
					<text x={cx} y={cy + 46} textAnchor="middle" fill={ink} opacity={0.7 * prog(start + 30, 12)} fontFamily={SANS} fontWeight={600} fontSize={20} letterSpacing={3.4}>
						{b.label}
					</text>
				</>
			);
		}
		case 'checks': {
			const size = b.size ?? 46;
			let t = start;
			return (
				<>
					{b.items.map((it, i) => {
						const s = t;
						const w = writeFrames(it, speed);
						t += w + 12;
						const yy = y + i * size * 1.5;
						const box = prog(s - 4, 8);
						const tick = prog(s + w + 2, 9);
						return (
							<g key={i}>
								<rect x={72} y={yy + size * 0.2} width={size * 0.72} height={size * 0.72} fill="none" stroke={ink} strokeWidth={2} opacity={0.6 * box} rx={3} />
								<path d={`M ${78} ${yy + size * 0.56} L ${72 + size * 0.3} ${yy + size * 0.8} L ${72 + size * 0.9} ${yy + size * 0.05}`} stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={120} strokeDashoffset={120 * (1 - tick)} opacity={tick > 0 ? 0.95 : 0} />
								<WriteLines lines={[lineOf({t: it, size, italic: i % 2 === 1}, 72 + size * 1.25, yy + size * 0.88, ink)]} start={s} id={`${bid}k${i}`} />
							</g>
						);
					})}
				</>
			);
		}
		case 'battery': {
			const drain = prog(start, 36);
			const refill = prog(start + 40, 26);
			const level = Math.max(0.08, 1 - 0.88 * drain) + 0.34 * refill;
			const bx = 72;
			const by = y + 40;
			const bw = 330;
			const bh = 130;
			return (
				<>
					{b.label ? (
						<text x={bx} y={y + 24} fill={ink} opacity={0.7} fontFamily={SANS} fontWeight={600} fontSize={20} letterSpacing={3.2}>
							{b.label}
						</text>
					) : null}
					<rect x={bx} y={by} width={bw} height={bh} rx={18} fill="none" stroke={ink} strokeWidth={5} />
					<rect x={bx + bw} y={by + bh * 0.3} width={22} height={bh * 0.4} rx={6} fill={ink} />
					<rect x={bx + 14} y={by + 14} width={(bw - 28) * level} height={bh - 28} rx={9} fill={ink} opacity={level < 0.2 ? 0.35 : 0.85} />
					<text x={bx + bw + 60} y={by + bh / 2 + 18} fill={ink} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={52}>
						{`${Math.round(level * 100)}%`}
					</text>
				</>
			);
		}
		case 'versus': {
			const colX = [72, PW / 2 + 10];
			let t = start + 16;
			return (
				<>
					<text x={colX[0]} y={y + 30} fill={ink} opacity={0.7} fontFamily={SANS} fontWeight={600} fontSize={20} letterSpacing={3}>
						{b.leftLabel}
					</text>
					<text x={colX[1]} y={y + 30} fill={ink} opacity={0.7} fontFamily={SANS} fontWeight={600} fontSize={20} letterSpacing={3}>
						{b.rightLabel}
					</text>
					<line x1={PW / 2} y1={y + 6} x2={PW / 2} y2={y + 60 + Math.max(b.left.length, b.right.length) * 62} stroke={ink} strokeWidth={1} opacity={0.2} />
					{b.left.map((it, i) => {
						const s = t;
						t += writeFrames(it, speed * 1.2) + 10;
						const yy = y + 100 + i * 62;
						const xs = 0;
						const sk = b.noStrike ? 0 : prog(s + writeFrames(it, speed * 1.2) + 2, 8);
						return (
							<g key={`l${i}`}>
								<WriteLines lines={[lineOf({t: it, size: 38, pencil: !b.noStrike, italic: true}, colX[0], yy, ink)]} start={s} id={`${bid}l${i}`} />
								<line x1={colX[0] - 4} y1={yy - 12} x2={colX[0] - 4 + (PW / 2 - 90) * sk} y2={yy - 14} stroke={ink} strokeWidth={3} opacity={sk > 0 ? 0.8 : 0} data-x={xs} />
							</g>
						);
					})}
					{b.right.map((it, i) => {
						const s = t;
						t += writeFrames(it, speed * 1.2);
						return <WriteLines key={`r${i}`} lines={[lineOf({t: it, size: 38, italic: true}, colX[1], y + 100 + i * 62, ink)]} start={s} id={`${bid}r${i}`} />;
					})}
				</>
			);
		}
		case 'circleWord': {
			const l = lineOf(b.line, 72, y + b.line.size * 1.15, ink);
			const xs = useGlyphXSafe([l]);
			const w = writeFrames(b.line.t, speed);
			const kk = prog(start + w + 4, 22);
			const cx = 72 + (xs ?? 300) / 2;
			const rx = (xs ?? 300) / 2 + 40;
			const ry = b.line.size * 0.75;
			const cy = l.y - b.line.size * 0.32;
			const len = 2 * Math.PI * Math.max(rx, ry) * 1.1;
			return (
				<>
					<WriteLines lines={[l]} start={start} id={`${bid}w`} />
					<path d={`M ${cx + rx} ${cy} C ${cx + rx} ${cy - ry * 1.3}, ${cx - rx - 10} ${cy - ry * 1.35}, ${cx - rx} ${cy} C ${cx - rx + 8} ${cy + ry * 1.3}, ${cx + rx - 12} ${cy + ry * 1.32}, ${cx + rx + 6} ${cy - ry * 0.2}`} stroke={ink} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - kk)} opacity={kk > 0 ? 0.85 : 0} />
				</>
			);
		}
		case 'letter': {
			const open = prog(start, 18);
			let yy = y + 64;
			const ls = b.lines.map((l) => {
				yy += l.size * 1.2;
				return lineOf(l, 104, yy - l.size * 0.2, ink);
			});
			const total = b.lines.reduce((a, l) => a + writeFrames(l.t, speed), 0);
			const boxH = 70 + b.lines.reduce((a, l) => a + l.size * 1.2, 0) + (b.sign ? 70 : 0);
			return (
				<>
					<g opacity={open}>
						<rect x={72} y={y + 6} width={PW - 144} height={boxH} fill="#fffdf7" stroke={ink} strokeOpacity={0.18} />
						<path d={`M 72 ${y + 6} L ${PW / 2} ${y + 6 + 40 * (1 - open)} L ${PW - 72} ${y + 6}`} stroke={ink} strokeOpacity={0.25} fill="none" />
						{Array.from({length: 6}).map((_, i) => (
							<line key={i} x1={100} x2={PW - 100} y1={y + 60 + i * 56} y2={y + 60 + i * 56} stroke={ink} strokeOpacity={0.06} />
						))}
					</g>
					<WriteLines lines={ls} start={start + 20} id={`${bid}L`} />
					{b.sign ? <WriteLines lines={[lineOf({t: b.sign, size: 40, italic: true}, PW - 330, yy + 60, ink)]} start={start + 20 + total} id={`${bid}S`} /> : null}
				</>
			);
		}
		case 'calm': {
			const kk = prog(start, 60);
			const pts = Array.from({length: 90}, (_, i) => {
				const u = i / 89;
				const jag = (1 - kk) * (Math.sin(u * 60) * 34 + Math.sin(u * 23 + 1) * 22) + kk * Math.sin(u * 7) * 16;
				return `${72 + u * (PW - 144)},${y + 110 + jag}`;
			}).join(' ');
			return (
				<>
					{b.label ? (
						<text x={72} y={y + 30} fill={ink} opacity={0.7} fontFamily={SANS} fontWeight={600} fontSize={20} letterSpacing={3}>
							{b.label}
						</text>
					) : null}
					<polyline points={pts} stroke={ink} strokeWidth={3.5} fill="none" strokeLinejoin="round" opacity={done ? 0.85 : Math.min(0.85, p(f, start - 6, start + 6) * 0.85)} />
				</>
			);
		}
		case 'steps': {
			let t = start + 20;
			const n = b.items.length;
			return (
				<>
					<path d={`M 96 ${y + 40} L 96 ${y + 40 + (n - 1) * 80}`} stroke={ink} strokeWidth={2} strokeDasharray="4 8" opacity={0.4 * prog(start, 20)} />
					{b.items.map((it, i) => {
						const s = t;
						t += writeFrames(it, speed) + 10;
						const lit = prog(s - 6, 8);
						const yy = y + 40 + i * 80;
						return (
							<g key={i}>
								<circle cx={96} cy={yy} r={14} fill={lit > 0.5 ? ink : PAPER} stroke={ink} strokeWidth={2.5} opacity={0.3 + 0.7 * lit} />
								<WriteLines lines={[lineOf({t: it, size: 44, italic: i === n - 1}, 140, yy + 15, ink)]} start={s} id={`${bid}p${i}`} />
							</g>
						);
					})}
				</>
			);
		}
		case 'reveal': {
			const cover = lineOf({...b.cover, pencil: true}, 72, y + b.cover.size * 1.1, ink);
			const under = lineOf(b.under, 72, y + b.cover.size * 1.1 + b.under.size * 0.85 + 30, ink);
			const w = writeFrames(b.cover.t, speed);
			const lift = prog(start + w + 4, 24);
			return (
				<>
					<WriteLines lines={[under]} start={start + w + 20} id={`${bid}u`} />
					<g transform={`translate(${lift * 120} ${lift * 10}) rotate(${lift * 5} 72 ${y})`} opacity={1 - 0.8 * lift}>
						<rect x={60} y={y + 8} width={PW - 120} height={b.cover.size * 1.5} fill="#fbfaf6" stroke={ink} strokeOpacity={0.15} opacity={done ? 0 : prog(start - 6, 8)} />
						<WriteLines lines={[cover]} start={start} id={`${bid}c`} />
					</g>
				</>
			);
		}
		case 'declutter': {
			let t = start;
			return (
				<>
					{b.items.map((it, i) => {
						const s = t;
						const w = writeFrames(it, speed * 1.2);
						t += w + 14;
						const yy = y + 44 + i * 58;
						const sk = prog(s + w + 2, 10);
						return (
							<g key={i} opacity={1 - 0.55 * sk}>
								<WriteLines lines={[lineOf({t: it, size: 40, pencil: true, italic: true}, 72, yy, ink)]} start={s} id={`${bid}d${i}`} />
								<line x1={66} y1={yy - 13} x2={66 + (PW - 220) * sk} y2={yy - 15} stroke={ink} strokeWidth={3} opacity={sk > 0 ? 0.8 : 0} />
							</g>
						);
					})}
					<WriteLines lines={[lineOf({t: b.keep, size: 52, italic: true}, 72, y + 44 + b.items.length * 58 + 46, ink)]} start={t} id={`${bid}K`} />
				</>
			);
		}
		case 'rings': {
			const cx = PW / 2;
			const cy = y + 220;
			const r = [70, 140, 210];
			return (
				<>
					{r.map((rr, i) => {
						const kk = prog(start + i * 22, 22);
						const len = 2 * Math.PI * rr;
						return (
							<g key={i}>
								<circle cx={cx} cy={cy} r={rr} fill="none" stroke={ink} strokeWidth={i === 0 ? 3.5 : 2.5} strokeDasharray={len} strokeDashoffset={len * (1 - kk)} opacity={kk > 0 ? 0.8 - i * 0.15 : 0} transform={`rotate(-90 ${cx} ${cy})`} />
								<text x={cx} y={i === 0 ? cy + 8 : cy - rr + 40} textAnchor="middle" fill={ink} opacity={0.75 * prog(start + i * 22 + 14, 10)} fontFamily={SANS} fontWeight={600} fontSize={17} letterSpacing={2.6}>
									{b.labels[i]}
								</text>
							</g>
						);
					})}
				</>
			);
		}
		case 'ladder': {
			const x0 = 200;
			const x1 = 380;
			const yb = y + 300;
			const yt = y + 20;
			const rails = prog(start, 16);
			return (
				<>
					<line x1={x0} y1={yb} x2={x0} y2={yb - (yb - yt) * rails} stroke={ink} strokeWidth={4} strokeLinecap="round" />
					<line x1={x1} y1={yb} x2={x1} y2={yb - (yb - yt) * rails} stroke={ink} strokeWidth={4} strokeLinecap="round" />
					{[0, 1, 2, 3, 4].map((i) => {
						const kk = prog(start + 14 + i * 9, 8);
						const yy = yb - 30 - i * 56;
						const lit = b.litFirst && i === 0;
						return <line key={i} x1={x0} y1={yy} x2={x0 + (x1 - x0) * kk} y2={yy} stroke={ink} strokeWidth={lit ? 9 : 4} strokeLinecap="round" opacity={kk > 0 ? (lit ? 1 : 0.75) : 0} />;
					})}
					<text x={x1 + 34} y={yb - 22} fill={ink} opacity={0.75 * prog(start + 20, 10)} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={36}>
						{b.bottom}
					</text>
					<text x={x1 + 34} y={yt + 30} fill={ink} opacity={0.75 * prog(start + 56, 10)} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={36}>
						{b.top}
					</text>
				</>
			);
		}
		case 'cup': {
			const drain = prog(start, 32);
			const refill = prog(start + 38, 28);
			const level = Math.max(0.06, 0.92 - 0.86 * drain) + 0.8 * refill;
			const cx = PW / 2 - 40;
			const top = y + 30;
			const h = 220;
			const wT = 230;
			const wB = 170;
			const lvlY = top + h - h * Math.min(0.92, level);
			const halfAt = (yy: number) => (wB + (wT - wB) * ((top + h - yy) / h)) / 2;
			return (
				<>
					<clipPath id={`${bid}cup`}>
						<path d={`M ${cx - wT / 2} ${top} L ${cx + wT / 2} ${top} L ${cx + wB / 2} ${top + h} L ${cx - wB / 2} ${top + h} Z`} />
					</clipPath>
					<rect x={cx - wT / 2} y={lvlY} width={wT} height={top + h - lvlY} fill={ink} opacity={0.75} clipPath={`url(#${bid}cup)`} />
					<path d={`M ${cx - wT / 2} ${top} L ${cx - wB / 2} ${top + h} L ${cx + wB / 2} ${top + h} L ${cx + wT / 2} ${top}`} fill="none" stroke={ink} strokeWidth={5} strokeLinejoin="round" />
					<path d={`M ${cx + wT / 2 - 8} ${top + 50} C ${cx + wT / 2 + 70} ${top + 50}, ${cx + wT / 2 + 70} ${top + 150}, ${cx + wB / 2 + 10} ${top + 150}`} fill="none" stroke={ink} strokeWidth={5} />
					<line x1={cx - halfAt(lvlY)} x2={cx + halfAt(lvlY)} y1={lvlY} y2={lvlY} stroke={ink} strokeWidth={1} opacity={0.4} />
				</>
			);
		}
	}
};

/** Width of a single line once Literata is ready (null before). */
const useGlyphXSafe = (ls: readonly Line[]): number | null => {
	const xs = useGlyphX(ls);
	if (!ls.length || !xs) return null;
	return xs[0][xs[0].length - 1];
};

/* ───────────────────────── pages ───────────────────────── */

const ContentPage: React.FC<{readonly plan: PagePlan; readonly folio: string; readonly chapter: number; readonly side?: 'left' | 'right'; readonly id: string; readonly done: boolean; readonly ink: string; readonly speed: number}> = ({plan, folio, chapter, side = 'right', id, done, ink, speed}) => (
	<InkCtx.Provider value={{ink, done, id, speed}}>
		<div style={{position: 'absolute', inset: 0, background: side === 'right' ? PAPER : '#efede6'}}>
			<svg width={PW} height={PH} viewBox={`0 0 ${PW} ${PH}`} style={{position: 'absolute', inset: 0}}>
				{side === 'right' ? <Head folio={folio} chapter={chapter} /> : null}
				{plan.placed.map((pl, i) => (
					<BlockView key={i} pl={pl} k={i} />
				))}
			</svg>
			<Gutter side={side} />
		</div>
	</InkCtx.Provider>
);

const BlankLeft: React.FC = () => (
	<div style={{position: 'absolute', inset: 0, background: '#efede6'}}>
		<Gutter side="left" />
	</div>
);

/* ───────────────────────── camera ───────────────────────── */

type Key = {readonly f: number; readonly x: number; readonly y: number; readonly s: number};
const HOME = {x: 540, y: 930, s: 1.25};

const cameraKeys = (plan: Plan): Key[] => {
	const keys: Key[] = [
		{f: 0, x: 540, y: 930, s: 2},
		{f: OB.pullBack[0], x: 540, y: 930, s: 2},
		{f: OB.pullBack[1], x: 540, y: 930, s: 1},
		{f: OB.cover[1] - 6, ...HOME},
		{f: plan.turns[0][0] - 12, ...HOME},
	];
	for (let i = 0; i < 3; i++) {
		const tStart = plan.turns[i][0];
		const tEnd = plan.turns[i][1];
		keys.push({f: tStart + 10, x: 540, y: 930, s: 1.17}, {f: tEnd, x: 540, y: 930, s: 1.17});
		const pg = plan.pages[i];
		const nextTurn = i < 2 ? plan.turns[i + 1][0] : plan.panLeft;
		keys.push({f: tEnd + 22, x: 540, y: 850, s: 1.32}, {f: Math.max(tEnd + 40, nextTurn - 14), x: 540, y: 1010, s: 1.32});
		void pg;
	}
	keys.push({f: plan.panLeft + 30, x: -180, y: 910, s: 1.29}, {f: plan.riffle - 20, x: -180, y: 910, s: 1.29}, {f: plan.riffle, x: 180, y: 930, s: 0.75}, {f: plan.riffle + 60, x: 180, y: 930, s: 0.75}, {f: plan.riffle + 84, ...HOME}, {f: plan.end, ...HOME});
	return keys;
};

const cameraAt = (keys: Key[], f: number) => {
	let i = 0;
	while (i < keys.length - 2 && f >= keys[i + 1].f) i++;
	const a = keys[i];
	const b = keys[i + 1];
	const k = p(f, a.f, b.f, IN_OUT);
	return {x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), s: mix(a.s, b.s, k)};
};

/* ───────────────────────── sound ───────────────────────── */

const Cue: React.FC<{readonly at: number; readonly src: string; readonly volume: number; readonly name: string}> = ({at, src, volume, name}) => (
	<Sequence from={Math.max(0, Math.round(at))} durationInFrames={90} layout="none" name={name}>
		<Audio src={staticFile(src)} volume={volume} />
	</Sequence>
);

const Sound: React.FC<{readonly plan: Plan}> = ({plan}) => {
	const {durationInFrames} = useVideoConfig();
	const pens = [...plan.pages, plan.challenge].flatMap((pg) => pg.placed.filter((x) => x.block.type !== 'label' && x.block.type !== 'rule' && x.block.type !== 'gap').map((x) => x.start));
	return (
		<>
			<Audio name="Ambient bed" src={staticFile('audio/2027/ambient.mp3')} volume={(fr) => 0.5 * interpolate(fr, [0, 6, durationInFrames - 6, durationInFrames], [0.6, 1, 1, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
			<Cue name="air" at={0} src={SFX.air} volume={0.26} />
			<Cue name="the O arrives (impact 1)" at={OB.o[1] - 10} src={SFX.chime} volume={0.3} />
			<Cue name="cover opens" at={OB.cover[0] + 4} src={SFX.pageTurn} volume={0.42} />
			{pens.map((a, i) => (
				<Cue key={i} name="pen on paper" at={a} src={SFX.pencil} volume={0.13} />
			))}
			{plan.turns.map((t) => (
				<Cue key={t[0]} name="page turns" at={t[0] + 2} src={SFX.pageTurn} volume={0.45} />
			))}
			{[0, 12, 24].map((d) => (
				<Cue key={d} name="riffle" at={plan.riffle + d} src={SFX.pageTurn} volume={0.35} />
			))}
			<Cue name="back to the chapter page (impact 2)" at={plan.riffle + 56} src={SFX.chime} volume={0.26} />
		</>
	);
};

/* ───────────────────────── the Reel ───────────────────────── */

const turnOf = (f: number, a: number, b: number) => 180 * p(f, a, b, IN_OUT);
const bendOf = (theta: number) => 5 * Math.sin((Math.PI * theta) / 180);

export const ChapterBook: React.FC<{readonly spec: ChapterSpec}> = ({spec}) => {
	const f = useCurrentFrame();
	const plan = React.useMemo(() => planChapter(spec), [spec]);
	const keys = React.useMemo(() => cameraKeys(plan), [plan]);
	const st = SEASON_STYLE[spec.season];
	const c0 = cameraAt(keys, f);
	const loop = p(f, plan.end - 26, plan.end - 1, IN_OUT);
	const c = {...c0, s: c0.s * (1 + 0.3 * loop)};
	const coverDone = f >= OB.cover[1];
	const pull = p(f, OB.pullBack[0], OB.pullBack[1], IN_OUT);
	const ink = st.pageInk;
	const id = `c${spec.n}`;

	// leaves: chapter page, page 1, page 2 (its back carries the challenge); page 3 is the base
	const r = plan.riffle;
	const back3 = p(f, r, r + 30, IN_OUT);
	const back2 = p(f, r + 12, r + 42, IN_OUT);
	const back1 = p(f, r + 24, r + 54, IN_OUT);
	const leaves = [
		{key: 'chapter', order: 0, theta: turnOf(f, plan.turns[0][0], plan.turns[0][1]) * (1 - back1), front: <ChapterPage footer="broadcast" chapter={`Chapter ${spec.n}`} title={spec.title} date={spec.date} />, back: <BlankLeft />},
		{key: 'p1', order: 1, theta: turnOf(f, plan.turns[1][0], plan.turns[1][1]) * (1 - back2), front: <ContentPage plan={plan.pages[0]} folio="2" chapter={spec.n} id={`${id}p1`} done={f >= plan.turns[1][0]} ink={ink} speed={plan.speed} />, back: <BlankLeft />},
		{
			key: 'p2',
			order: 2,
			theta: turnOf(f, plan.turns[2][0], plan.turns[2][1]) * (1 - back3),
			front: <ContentPage plan={plan.pages[1]} folio="3" chapter={spec.n} id={`${id}p2`} done={f >= plan.turns[2][0]} ink={ink} speed={plan.speed} />,
			back: <ContentPage plan={plan.challenge} folio="" chapter={spec.n} side="left" id={`${id}ch`} done={f >= r} ink={ink} speed={plan.speed} />,
		},
	];
	const right = leaves.filter((l) => l.theta <= 0.01).sort((a, b) => b.order - a.order);
	const left = leaves.filter((l) => l.theta >= 179.99).sort((a, b) => a.order - b.order);
	const moving = leaves.filter((l) => l.theta > 0.01 && l.theta < 179.99);
	const leafEl = (l: (typeof leaves)[number]) => {
		const turning = l.theta > 0.01 && l.theta < 179.99;
		return (
			<Stage key={l.key} x={PX} y={PY} w={PW} h={PH}>
				<Leaf theta={l.theta} bend={bendOf(l.theta)} strips={turning ? 10 : 1} w={PW} h={PH} front={l.front} back={l.back} />
			</Stage>
		);
	};
	const cover = (
		<Stage x={CX} y={CY} w={CW} h={CH}>
			<Leaf theta={180 * p(f, OB.cover[0], OB.cover[1], IN_OUT)} bend={0} strips={1} w={CW} h={CH} front={<CoverFront />} back={<CoverInside />} />
		</Stage>
	);
	const ctaLine: readonly Line[] = [{text: 'Listen to the podcast', center: true, x: PW / 2, y: 892, size: 40, italic: true, weight: 300}];

	return (
		<SeasonCtx.Provider value={st}>
			<AbsoluteFill style={{backgroundColor: st.room[1]}}>
				<AbsoluteFill style={{background: `radial-gradient(ellipse 85% 60% at 50% 50%, ${st.room[0]} 0%, ${st.room[0]} 30%, ${st.room[1]} 100%)`}} />
				<div style={{position: 'absolute', inset: 0, transformOrigin: '540px 930px', transform: `translate(${(540 - c.x) * c.s}px, ${(930 - c.y) * c.s}px) scale(${c.s})`}}>
					<div style={{position: 'absolute', left: PX - PW, top: PY + 30, width: PW * 2, height: PH, background: 'rgba(0,0,0,0.5)', filter: 'blur(44px)', opacity: pull}} />
					{coverDone ? cover : null}
					{[6, 4, 2].map((o) => (
						<div key={o} style={{position: 'absolute', left: PX + o, top: PY + o, width: PW, height: PH, background: o === 6 ? '#cfccc3' : '#e4e1d9'}} />
					))}
					<div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH}}>
						<ContentPage plan={plan.pages[2]} folio="4" chapter={spec.n} id={`${id}p3`} done={false} ink={ink} speed={plan.speed} />
					</div>
					{right.map(leafEl)}
					{left.map(leafEl)}
					{moving.map(leafEl)}
					{coverDone ? null : cover}
					{f >= plan.cta - 2 ? (
						<svg width={PW} height={PH} style={{position: 'absolute', left: PX, top: PY}}>
							<Written id={`${id}cta`} lines={ctaLine} start={plan.cta} color={st.ctaInk} speed={0.34} outline={false} feather={0.3} />
							<text x={PW / 2} y={938} textAnchor="middle" fill={st.ctaInk} opacity={0.85 * p(f, plan.cta + 40, plan.cta + 58)} fontFamily={SANS} fontWeight={600} fontSize={17} letterSpacing={5}>
								LINK IN BIO
							</text>
						</svg>
					) : null}
				</div>
				<AbsoluteFill style={{opacity: loop}}>
					<LoopFrame />
				</AbsoluteFill>
				<Grain seed={Math.floor(f / 2) + spec.n * 50} opacity={0.05} />
				<Sound plan={plan} />
			</AbsoluteFill>
		</SeasonCtx.Provider>
	);
};

export const chapterFrames = (spec: ChapterSpec) => planChapter(spec).end;
