import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '../editorial/fonts';
import {SANS, SERIF} from '../editorial/fonts';
import {EXPO_OUT, IN_OUT, mix, p} from '../editorial/motion';
import {SFX} from '../reels/kit/Sfx';
import {Cue, Head, Label, lineOf, Paper} from './Chapter1';
import {Grain, INK_ON_PAPER, NAVY, Room} from './darkroom/Darkroom';
import {ChapterPage, CH, CoverFront, CoverInside, CW, CX, CY, Leaf, type Line, LoopFrame, OB, PH, PW, PX, PY, Stage, Written} from './darkroom/Opening';

/*
 * VIDEO 4 – CHAPTER 2 · YOUR VISION FOR 2027 (episode announcement, airs Monday, January 25, 11 AM).
 * Same book as Videos 2–3: the intro opens the navy cover onto the Chapter 2 page; every page is written by hand.
 * The idea is shown, not told: a page becomes the vision board – paper cards are pinned into its three areas –
 * and a pencil circles the empty centre where the viewer's word for 2027 belongs. All copy is from the Chapter 2 script.
 */

export const CH2_COPY = {
	chapter: 'Chapter 2',
	title: 'Your Vision for 2027',
	date: 'Monday, January 25',
	hook: ['A vision board', 'isn’t magic.', 'And it isn’t a', 'shopping list.'],
	mirrorLabel: 'FOR ME, IT’S A MIRROR OF',
	mirror: ['who I want', 'to become.'],
	boardTitle: ['Feelings and growth first.', 'Things second.'],
	zones: [
		{label: 'HOW I WANT TO FEEL', cards: [['Peaceful?'], ['Brave?'], ['Free?']]},
		{label: 'WHO I’M BECOMING', cards: [['Someone', 'who rests.'], ['Someone who', 'speaks up.'], ['Someone', 'who creates.']]},
		{label: 'WHAT I WANT TO GIVE', cards: [['People.'], ['Causes.'], ['Communities.']]},
	],
	december: 'Imagine it’s December 2027.',
	word: ['What’s the one word', 'that describes', 'how it felt?'],
	honest: ['The first word that comes', 'is usually the honest one.'],
	wordLabel: 'YOUR WORD FOR 2027',
	challenge: ['This month:', 'Make your', 'vision board.', 'Put your word', 'in the center.'],
	reminder: 'A reminder, not a rulebook.',
	cta: 'Listen to the podcast',
};

/* ───────────────────────── timeline (frames @30 fps) ───────────────────────── */

export const T4 = {
	turn1: [192, 236], // the Chapter 2 page turns
	hook: 242,
	mirror: 420,
	turn2: [528, 572],
	boardTitle: 580,
	zones: [672, 756, 840],
	turn3: [950, 994],
	december: 1000,
	word: 1040,
	honest: 1158,
	circle: [1236, 1262],
	challenge: 1336,
	reminder: 1446,
	riffle: [1530, 1590],
	cta: 1620,
	end: 1712,
} as const;
export const CH2_FRAMES = T4.end;

/* ───────────────────────── camera ───────────────────────── */

type Key = {readonly f: number; readonly x: number; readonly y: number; readonly s: number};
const HOME = {x: 540, y: 930, s: 1.25};
const KEYS: Key[] = [
	{f: 0, x: 540, y: 930, s: 2},
	{f: OB.pullBack[0], x: 540, y: 930, s: 2},
	{f: OB.pullBack[1], x: 540, y: 930, s: 1},
	{f: OB.cover[1] - 6, ...HOME},
	{f: 180, ...HOME},
	{f: 202, x: 540, y: 930, s: 1.17},
	{f: 236, x: 540, y: 930, s: 1.17},
	{f: 258, x: 540, y: 800, s: 1.34},
	{f: 400, x: 540, y: 820, s: 1.34},
	{f: 430, x: 540, y: 1000, s: 1.34},
	{f: 512, x: 540, y: 1000, s: 1.34},
	{f: 536, x: 540, y: 930, s: 1.17},
	{f: 572, x: 540, y: 930, s: 1.17},
	{f: 600, x: 540, y: 900, s: 1.24},
	{f: 930, x: 540, y: 930, s: 1.24},
	{f: 958, x: 540, y: 930, s: 1.17},
	{f: 994, x: 540, y: 930, s: 1.17},
	{f: 1016, x: 540, y: 860, s: 1.32},
	{f: 1140, x: 540, y: 860, s: 1.32},
	{f: 1170, x: 540, y: 1000, s: 1.32},
	{f: 1300, x: 540, y: 1000, s: 1.32},
	{f: 1330, x: -180, y: 910, s: 1.29},
	{f: 1510, x: -180, y: 910, s: 1.29},
	{f: 1530, x: 180, y: 930, s: 0.75},
	{f: 1590, x: 180, y: 930, s: 0.75},
	{f: 1614, ...HOME},
	{f: T4.end, ...HOME},
];
const camera = (f: number) => {
	let i = 0;
	while (i < KEYS.length - 2 && f >= KEYS[i + 1].f) i++;
	const a = KEYS[i];
	const b = KEYS[i + 1];
	const k = p(f, a.f, b.f, IN_OUT);
	return {x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), s: mix(a.s, b.s, k)};
};

/* ───────────────────────── pages ───────────────────────── */

const HEAD = 'CHAPTER 2';

const P2_HOOK = [lineOf(CH2_COPY.hook[0], 72, 262, 80), lineOf(CH2_COPY.hook[1], 72, 356, 80, true), lineOf(CH2_COPY.hook[2], 72, 476, 62), lineOf(CH2_COPY.hook[3], 72, 552, 62, true)];
const P2_MIRROR = [lineOf(CH2_COPY.mirror[0], 72, 790, 80), lineOf(CH2_COPY.mirror[1], 72, 880, 80, true)];

const PageHook: React.FC<{readonly done?: boolean}> = ({done = false}) => (
	<Paper>
		<Head folio="2" chapter={HEAD} />
		<Written id="h4" lines={P2_HOOK} start={T4.hook} color={INK_ON_PAPER} speed={0.42} done={done} />
		<line x1={72} y1={620} x2={PW - 72} y2={620} stroke={INK_ON_PAPER} strokeWidth={1} opacity={0.12} />
		<Label y={700}>{CH2_COPY.mirrorLabel}</Label>
		<Written id="m4" lines={P2_MIRROR} start={T4.mirror} color={INK_ON_PAPER} speed={0.42} done={done} />
	</Paper>
);

const B_TITLE = [lineOf(CH2_COPY.boardTitle[0], 72, 196, 50), lineOf(CH2_COPY.boardTitle[1], 72, 258, 42, true)];
const CARD_W = 182;
const CARD_H = 132;
const ZONE_Y = [312, 532, 752];

/** A cut-out paper card pinned to the board: it drops in, settles at its own angle, and gets a pin. */
const Card: React.FC<{readonly x: number; readonly y: number; readonly lines: readonly string[]; readonly at: number; readonly rot: number; readonly done: boolean}> = ({x, y, lines, at, rot, done}) => {
	const f = useCurrentFrame();
	const k = done ? 1 : p(f, at, at + 20, EXPO_OUT);
	const pin = done ? 1 : p(f, at + 14, at + 20);
	if (k <= 0) return null;
	const size = lines.length > 1 ? 28 : lines[0].length > 9 ? 29 : 38;
	return (
		<g opacity={Math.min(1, k * 1.4)} transform={`translate(${x + CARD_W / 2} ${y + CARD_H / 2 - (1 - k) * 46}) rotate(${rot + (1 - k) * 6}) scale(${1.06 - 0.06 * k})`}>
			<rect x={-CARD_W / 2 + 4} y={-CARD_H / 2 + 6} width={CARD_W} height={CARD_H} fill="#000" opacity={0.1 * k} />
			<rect x={-CARD_W / 2} y={-CARD_H / 2} width={CARD_W} height={CARD_H} fill="#fbfaf6" stroke={INK_ON_PAPER} strokeOpacity={0.14} />
			{lines.map((l, i) => (
				<text key={l} x={0} y={(i - (lines.length - 1) / 2) * 36 + 12} textAnchor="middle" fill={INK_ON_PAPER} fontFamily={SERIF} fontStyle="italic" fontWeight={300} fontSize={size}>
					{l}
				</text>
			))}
			<circle cx={0} cy={-CARD_H / 2 + 10} r={5.5 * pin} fill={NAVY} />
		</g>
	);
};

const PageBoard: React.FC<{readonly done?: boolean}> = ({done = false}) => {
	const f = useCurrentFrame();
	return (
		<Paper>
			<Head folio="3" chapter={HEAD} />
			<Written id="bt" lines={B_TITLE} start={T4.boardTitle} color={INK_ON_PAPER} speed={0.45} done={done} />
			{CH2_COPY.zones.map((z, zi) => {
				const at = T4.zones[zi];
				const y = ZONE_Y[zi];
				return (
					<g key={z.label}>
						<text x={72} y={y + 18} fill={INK_ON_PAPER} opacity={0.7 * (done ? 1 : p(f, at, at + 12))} fontFamily={SANS} fontWeight={600} fontSize={22} letterSpacing={3.2}>
							{z.label}
						</text>
						{z.cards.map((c, ci) => (
							<Card key={c.join(' ')} x={72 + ci * (CARD_W + 15)} y={y + 42} lines={c} at={at + 10 + ci * 12} rot={[-3, 2, -1.5][ci] + zi * 0.6} done={done} />
						))}
					</g>
				);
			})}
		</Paper>
	);
};

const W_DEC = [lineOf(CH2_COPY.december, 72, 196, 44, true)];
const W_LINES = [lineOf(CH2_COPY.word[0], 72, 314, 62), lineOf(CH2_COPY.word[1], 72, 392, 62), lineOf(CH2_COPY.word[2], 72, 470, 62, true)];
const W_HONEST = [lineOf(CH2_COPY.honest[0], 72, 578, 40, true), lineOf(CH2_COPY.honest[1], 72, 628, 40, true)];

const PageWord: React.FC = () => {
	const f = useCurrentFrame();
	const k = p(f, T4.circle[0], T4.circle[1], IN_OUT);
	const len = 900;
	return (
		<Paper>
			<Head folio="4" chapter={HEAD} />
			<Written id="dc" lines={W_DEC} start={T4.december} color={INK_ON_PAPER} speed={0.45} />
			<Written id="wd" lines={W_LINES} start={T4.word} color={INK_ON_PAPER} speed={0.45} />
			<Written id="ho" lines={W_HONEST} start={T4.honest} color={INK_ON_PAPER} speed={0.5} />
			{/* the empty centre of the board, waiting for the viewer's word */}
			<path d={`M ${PW / 2 + 236} 800 C ${PW / 2 + 246} 668, ${PW / 2 - 256} 660, ${PW / 2 - 246} 800 C ${PW / 2 - 240} 930, ${PW / 2 + 226} 938, ${PW / 2 + 242} 788`} stroke={INK_ON_PAPER} strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} opacity={k > 0 ? 0.85 : 0} />
			<line x1={PW / 2 - 130} y1={792} x2={PW / 2 + 130} y2={792} stroke={INK_ON_PAPER} strokeWidth={1.5} strokeDasharray="6 7" opacity={0.45 * p(f, T4.circle[1] - 4, T4.circle[1] + 10)} />
			<text x={PW / 2} y={846} textAnchor="middle" fill={INK_ON_PAPER} opacity={0.7 * p(f, T4.circle[1], T4.circle[1] + 14)} fontFamily={SANS} fontWeight={600} fontSize={20} letterSpacing={3.4}>
				{CH2_COPY.wordLabel}
			</text>
		</Paper>
	);
};

const C_LINES = [lineOf(CH2_COPY.challenge[0], 72, 250, 46, true), lineOf(CH2_COPY.challenge[1], 72, 392, 76), lineOf(CH2_COPY.challenge[2], 72, 480, 76, true), lineOf(CH2_COPY.challenge[3], 72, 610, 76), lineOf(CH2_COPY.challenge[4], 72, 698, 76, true)];
const C_REMINDER = [lineOf(CH2_COPY.reminder, 72, 830, 44, true)];

/** The back of the board page – where this month's challenge is written. */
const BoardBack: React.FC<{readonly done?: boolean}> = ({done = false}) => (
	<Paper side="left">
		<Written id="c4" lines={C_LINES} start={T4.challenge} color={INK_ON_PAPER} speed={0.42} done={done} />
		<Written id="r4" lines={C_REMINDER} start={T4.reminder} color={INK_ON_PAPER} speed={0.45} done={done} />
	</Paper>
);

/* ───────────────────────── the book ───────────────────────── */

type LeafSpec = {readonly key: string; readonly order: number; readonly theta: number; readonly front: React.ReactNode; readonly back: React.ReactNode};
const turnOf = (f: number, a: number, b: number) => 180 * p(f, a, b, IN_OUT);
const bendOf = (theta: number) => 5 * Math.sin((Math.PI * theta) / 180);

const Book: React.FC = () => {
	const f = useCurrentFrame();
	const blank = <Paper side="left" />;
	const r = T4.riffle;
	const back3 = p(f, r[0], r[0] + 30, IN_OUT);
	const back2 = p(f, r[0] + 12, r[0] + 42, IN_OUT);
	const back1 = p(f, r[0] + 24, r[0] + 54, IN_OUT);
	const riffling = f >= r[0];
	const leaves: LeafSpec[] = [
		{key: 'ch2', order: 0, theta: turnOf(f, T4.turn1[0], T4.turn1[1]) * (1 - back1), front: <ChapterPage footer="broadcast" chapter={CH2_COPY.chapter} title={CH2_COPY.title} date={CH2_COPY.date} />, back: blank},
		{key: 'hook', order: 1, theta: turnOf(f, T4.turn2[0], T4.turn2[1]) * (1 - back2), front: <PageHook done={f >= T4.turn2[0]} />, back: blank},
		{key: 'board', order: 2, theta: turnOf(f, T4.turn3[0], T4.turn3[1]) * (1 - back3), front: <PageBoard done={f >= T4.turn3[0]} />, back: <BoardBack done={riffling} />},
	];
	const right = leaves.filter((l) => l.theta <= 0.01).sort((a, b) => b.order - a.order);
	const left = leaves.filter((l) => l.theta >= 179.99).sort((a, b) => a.order - b.order);
	const moving = leaves.filter((l) => l.theta > 0.01 && l.theta < 179.99);
	const leafEl = (l: LeafSpec) => {
		const turning = l.theta > 0.01 && l.theta < 179.99;
		return (
			<Stage key={l.key} x={PX} y={PY} w={PW} h={PH}>
				<Leaf theta={l.theta} bend={bendOf(l.theta)} strips={turning ? 10 : 1} w={PW} h={PH} front={l.front} back={l.back} />
			</Stage>
		);
	};
	return (
		<>
			{[6, 4, 2].map((o) => (
				<div key={o} style={{position: 'absolute', left: PX + o, top: PY + o, width: PW, height: PH, background: o === 6 ? '#cfccc3' : '#e4e1d9'}} />
			))}
			<div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH}}>
				<PageWord />
			</div>
			{right.map(leafEl)}
			{left.map(leafEl)}
			{moving.map(leafEl)}
		</>
	);
};

/* ───────────────────────── sound ───────────────────────── */

const Sound: React.FC = () => {
	const {durationInFrames} = useVideoConfig();
	const pens = [T4.hook, T4.hook + 70, T4.mirror, T4.boardTitle, T4.december, T4.word, T4.word + 60, T4.honest, T4.challenge, T4.challenge + 60, T4.reminder];
	return (
		<>
			<Audio name="Ambient bed" src={staticFile('audio/2027/ambient.mp3')} volume={(fr) => 0.5 * interpolate(fr, [0, 6, durationInFrames - 6, durationInFrames], [0.6, 1, 1, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
			<Cue name="air" at={0} src={SFX.air} volume={0.26} />
			<Cue name="the O arrives (impact 1)" at={OB.o[1] - 10} src={SFX.chime} volume={0.3} />
			<Cue name="cover opens" at={OB.cover[0] + 4} src={SFX.pageTurn} volume={0.42} />
			{pens.map((a, i) => (
				<Cue key={i} name="pen on paper" at={a} src={SFX.pencil} volume={0.14} />
			))}
			{[T4.turn1[0], T4.turn2[0], T4.turn3[0]].map((a) => (
				<Cue key={a} name="page turns" at={a + 2} src={SFX.pageTurn} volume={0.45} />
			))}
			{T4.zones.flatMap((z) => [0, 12, 24].map((d) => z + 10 + d + 14)).map((a) => (
				<Cue key={a} name="card pinned" at={a} src={SFX.pop} volume={0.12} />
			))}
			<Cue name="pencil circle" at={T4.circle[0]} src={SFX.pencil} volume={0.3} />
			{[0, 12, 24].map((d) => (
				<Cue key={d} name="riffle" at={T4.riffle[0] + d} src={SFX.pageTurn} volume={0.35} />
			))}
			<Cue name="back to Chapter 2 (impact 2)" at={T4.riffle[0] + 56} src={SFX.chime} volume={0.26} />
		</>
	);
};

/* ───────────────────────── composition ───────────────────────── */

const CTA_LINE: readonly Line[] = [{text: CH2_COPY.cta, center: true, x: PW / 2, y: 892, size: 40, italic: true, weight: 300}];

/** VIDEO 4 – Chapter 2 · Your Vision for 2027. Loops: the last frame dissolves into the first (the cover). */
export const Chapter2: React.FC = () => {
	const f = useCurrentFrame();
	const c0 = camera(f);
	const loop = p(f, T4.end - 26, T4.end - 1, IN_OUT);
	const c = {...c0, s: c0.s * (1 + 0.3 * loop)};
	const coverDone = f >= OB.cover[1];
	const pull = p(f, OB.pullBack[0], OB.pullBack[1], IN_OUT);
	const cover = (
		<Stage x={CX} y={CY} w={CW} h={CH}>
			<Leaf theta={180 * p(f, OB.cover[0], OB.cover[1], IN_OUT)} bend={0} strips={1} w={CW} h={CH} front={<CoverFront />} back={<CoverInside />} />
		</Stage>
	);
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			<Room light={{x: 50, y: 50}} />
			<div style={{position: 'absolute', inset: 0, transformOrigin: '540px 930px', transform: `translate(${(540 - c.x) * c.s}px, ${(930 - c.y) * c.s}px) scale(${c.s})`}}>
				<div style={{position: 'absolute', left: PX - PW, top: PY + 30, width: PW * 2, height: PH, background: 'rgba(0,0,0,0.55)', filter: 'blur(44px)', opacity: pull}} />
				{coverDone ? cover : null}
				<Book />
				{coverDone ? null : cover}
				{f >= T4.cta - 2 ? (
					<svg width={PW} height={PH} style={{position: 'absolute', left: PX, top: PY}}>
						<Written id="cta4" lines={CTA_LINE} start={T4.cta} color="#ffffff" speed={0.34} outline={false} feather={0.3} />
						<text x={PW / 2} y={938} textAnchor="middle" fill="#fff" opacity={0.85 * p(f, T4.cta + 40, T4.cta + 58)} fontFamily={SANS} fontWeight={600} fontSize={17} letterSpacing={5}>
							LINK IN BIO
						</text>
					</svg>
				) : null}
			</div>
			<AbsoluteFill style={{opacity: loop}}>
				<LoopFrame />
			</AbsoluteFill>
			<Grain seed={Math.floor(f / 2) + 400} opacity={0.05} />
			<Sound />
		</AbsoluteFill>
	);
};

