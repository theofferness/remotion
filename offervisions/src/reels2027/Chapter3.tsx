import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '../editorial/fonts';
import {SANS} from '../editorial/fonts';
import {IN_OUT, mix, p} from '../editorial/motion';
import {SFX} from '../reels/kit/Sfx';
import {Cue, Head, Label, lineOf, Paper} from './Chapter1';
import {Grain, INK_ON_PAPER, Room} from './darkroom/Darkroom';
import {ChapterPage, CH, CoverFront, CoverInside, CW, CX, CY, Leaf, type Line, LoopFrame, OB, PH, PW, PX, PY, Stage, useGlyphX, Written} from './darkroom/Opening';

/*
 * VIDEO 5 – CHAPTER 3 · THE VOICE THAT JUDGES YOU (episode announcement, airs Monday, February 8, 11 AM).
 * The same book. The critic writes in a fainter, greyer pencil; Lucia answers in ink.
 * The key idea is shown on the page: "I'm not good enough." gets quotation marks drawn around it and is signed
 * "— Professor Doubt" – a statement becomes a quote, a voice, not a fact. All copy is from the Chapter 3 script.
 */

export const CH3_COPY = {
	chapter: 'Chapter 3',
	title: 'The Voice That Judges You',
	date: 'Monday, February 8',
	critic: ['“Who do you think you are?”', '“You’ll never do that.”'],
	friend: ['I would never talk', 'to a friend the way', 'that voice talked to me.'],
	learnedLabel: 'WHAT I’VE LEARNED',
	protect: ['It’s usually trying', 'to protect you.'],
	scared: ['It’s not evil.', 'It’s just scared.'],
	borrows: ['It often borrows', 'other people’s words.'],
	echoes: ['a teacher', 'a parent', 'a classmate'],
	notGood: 'I’m not good enough.',
	signed: '— Professor Doubt',
	voice: ['It’s a voice,', 'not a fact.'],
	challenge: ['These two weeks:', 'Name your critic.', 'Catch it', 'three times.'],
	thereItIs: ['Each time, acknowledge it.', 'Then let it go.'],
	cta: 'Listen to the podcast',
};

const PENCIL = '#7a7f93'; // the critic's handwriting: fainter, greyer

/* ───────────────────────── timeline (frames @30 fps) ───────────────────────── */

export const T5 = {
	turn1: [192, 236],
	critic: 244,
	friend: 336,
	turn2: [500, 544],
	protect: 552,
	scared: 648,
	borrows: 730,
	echoes: [808, 826, 844],
	turn3: [930, 974],
	notGood: 980,
	quotes: [1036, 1054],
	signed: 1060,
	voice: 1120,
	challenge: 1286,
	tally: [1380, 1392, 1404],
	thereItIs: 1420,
	riffle: [1555, 1615],
	cta: 1645,
	end: 1737,
} as const;
export const CH3_FRAMES = T5.end;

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
	{f: 258, x: 540, y: 820, s: 1.34},
	{f: 330, x: 540, y: 820, s: 1.34},
	{f: 356, x: 540, y: 1010, s: 1.34},
	{f: 486, x: 540, y: 1010, s: 1.34},
	{f: 510, x: 540, y: 930, s: 1.17},
	{f: 544, x: 540, y: 930, s: 1.17},
	{f: 566, x: 540, y: 800, s: 1.34},
	{f: 716, x: 540, y: 800, s: 1.34},
	{f: 742, x: 540, y: 1050, s: 1.34},
	{f: 912, x: 540, y: 1050, s: 1.34},
	{f: 938, x: 540, y: 930, s: 1.17},
	{f: 974, x: 540, y: 930, s: 1.17},
	{f: 994, x: 540, y: 860, s: 1.32},
	{f: 1236, x: 540, y: 900, s: 1.32},
	{f: 1270, x: -180, y: 910, s: 1.29},
	{f: 1535, x: -180, y: 910, s: 1.29},
	{f: 1555, x: 180, y: 930, s: 0.75},
	{f: 1615, x: 180, y: 930, s: 0.75},
	{f: 1639, ...HOME},
	{f: T5.end, ...HOME},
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

const HEAD = 'CHAPTER 3';

const P_CRITIC = [lineOf(CH3_COPY.critic[0], 72, 250, 50, true), lineOf(CH3_COPY.critic[1], 72, 330, 50, true)];
const P_FRIEND = [lineOf(CH3_COPY.friend[0], 72, 590, 56), lineOf(CH3_COPY.friend[1], 72, 662, 56), lineOf(CH3_COPY.friend[2], 72, 734, 56, true)];

const PageCritic: React.FC<{readonly done?: boolean}> = ({done = false}) => (
	<Paper>
		<Head folio="2" chapter={HEAD} />
		<Written id="cr5" lines={P_CRITIC} start={T5.critic} color={PENCIL} speed={0.5} done={done} />
		<line x1={72} y1={460} x2={PW - 72} y2={460} stroke={INK_ON_PAPER} strokeWidth={1} opacity={0.12} />
		<Written id="fr5" lines={P_FRIEND} start={T5.friend} color={INK_ON_PAPER} speed={0.45} done={done} />
	</Paper>
);

const P_PROTECT = [lineOf(CH3_COPY.protect[0], 72, 262, 66), lineOf(CH3_COPY.protect[1], 72, 344, 66, true)];
const P_SCARED = [lineOf(CH3_COPY.scared[0], 72, 440, 50), lineOf(CH3_COPY.scared[1], 72, 504, 50, true)];
const P_BORROWS = [lineOf(CH3_COPY.borrows[0], 72, 650, 56), lineOf(CH3_COPY.borrows[1], 72, 722, 56, true)];

/** "It often borrows other people's words" – with margin notes of whose words they might be. */
const PageProtect: React.FC<{readonly done?: boolean}> = ({done = false}) => {
	const f = useCurrentFrame();
	return (
		<Paper>
			<Head folio="3" chapter={HEAD} />
			<Label y={186}>{CH3_COPY.learnedLabel}</Label>
			<Written id="pr5" lines={P_PROTECT} start={T5.protect} color={INK_ON_PAPER} speed={0.45} done={done} />
			<Written id="sc5" lines={P_SCARED} start={T5.scared} color={INK_ON_PAPER} speed={0.5} done={done} />
			<line x1={72} y1={570} x2={PW - 72} y2={570} stroke={INK_ON_PAPER} strokeWidth={1} opacity={0.12} />
			<Written id="bo5" lines={P_BORROWS} start={T5.borrows} color={INK_ON_PAPER} speed={0.45} done={done} />
			{CH3_COPY.echoes.map((e, i) => {
				const at = T5.echoes[i];
				const x = 96 + i * 196;
				const k = done ? 1 : p(f, at, at + 12, IN_OUT);
				return (
					<g key={e}>
						<path d={`M ${x + 40} 748 Q ${x + 30} 790 ${x + 46} 818`} stroke={PENCIL} strokeWidth={1.6} fill="none" strokeDasharray={80} strokeDashoffset={80 * (1 - k)} />
						<path d={`M ${x + 38} 806 L ${x + 46} 818 L ${x + 55} 808`} stroke={PENCIL} strokeWidth={1.6} fill="none" opacity={k} />
						<Written id={`ec5${i}`} lines={[lineOf(e, x, 862, 36, true)]} start={at + 6} color={PENCIL} speed={0.55} done={done} />
					</g>
				);
			})}
		</Paper>
	);
};

const P_NOTGOOD = [lineOf(CH3_COPY.notGood, 112, 330, 58, true)];
const P_VOICE = [lineOf(CH3_COPY.voice[0], 72, 640, 84), lineOf(CH3_COPY.voice[1], 72, 734, 84, true)];

/** The statement becomes a quote: quotation marks are drawn around it, and it is signed. */
const PageVoice: React.FC = () => {
	const f = useCurrentFrame();
	const xs = useGlyphX(P_NOTGOOD);
	const end = xs ? 112 + xs[0][xs[0].length - 1] : 600;
	const q1 = p(f, T5.quotes[0], T5.quotes[0] + 10, IN_OUT);
	const q2 = p(f, T5.quotes[1], T5.quotes[1] + 10, IN_OUT);
	const signed = [lineOf(CH3_COPY.signed, Math.max(260, end - 300), 410, 40, true)];
	return (
		<Paper>
			<Head folio="4" chapter={HEAD} />
			<Written id="ng5" lines={P_NOTGOOD} start={T5.notGood} color={PENCIL} speed={0.45} />
			{/* hand-drawn quotation marks */}
			<g fill={INK_ON_PAPER} fontFamily="Literata, serif" fontSize={130}>
				<text x={56} y={360} opacity={q1} transform={`translate(0 ${(1 - q1) * 10})`}>
					“
				</text>
				<text x={end + 6} y={360} opacity={q2} transform={`translate(0 ${(1 - q2) * 10})`}>
					”
				</text>
			</g>
			{xs ? <Written id="sg5" lines={signed} start={T5.signed} color={INK_ON_PAPER} speed={0.45} /> : null}
			<line x1={72} y1={520} x2={PW - 72} y2={520} stroke={INK_ON_PAPER} strokeWidth={1} opacity={0.12} />
			<Written id="vo5" lines={P_VOICE} start={T5.voice} color={INK_ON_PAPER} speed={0.42} />
		</Paper>
	);
};

const C_LINES = [lineOf(CH3_COPY.challenge[0], 72, 250, 46, true), lineOf(CH3_COPY.challenge[1], 72, 390, 70), lineOf(CH3_COPY.challenge[2], 72, 510, 70), lineOf(CH3_COPY.challenge[3], 72, 594, 70, true)];
const C_THERE = [lineOf(CH3_COPY.thereItIs[0], 72, 830, 44, true), lineOf(CH3_COPY.thereItIs[1], 72, 892, 44, true)];

/** The back of page 3 – this fortnight's challenge, with three tally marks. */
const ProtectBack: React.FC<{readonly done?: boolean}> = ({done = false}) => {
	const f = useCurrentFrame();
	return (
		<Paper side="left">
			<Written id="c5" lines={C_LINES} start={T5.challenge} color={INK_ON_PAPER} speed={0.42} done={done} />
			{T5.tally.map((at, i) => {
				const k = done ? 1 : p(f, at, at + 8, IN_OUT);
				const x = 92 + i * 46;
				return <line key={i} x1={x} y1={660} x2={x + 6} y2={660 + 90 * k} stroke={INK_ON_PAPER} strokeWidth={5} strokeLinecap="round" opacity={k > 0 ? 0.9 : 0} />;
			})}
			<Written id="t5" lines={C_THERE} start={T5.thereItIs} color={INK_ON_PAPER} speed={0.45} done={done} />
		</Paper>
	);
};

/* ───────────────────────── the book ───────────────────────── */

type LeafSpec = {readonly key: string; readonly order: number; readonly theta: number; readonly front: React.ReactNode; readonly back: React.ReactNode};
const turnOf = (f: number, a: number, b: number) => 180 * p(f, a, b, IN_OUT);
const bendOf = (theta: number) => 5 * Math.sin((Math.PI * theta) / 180);

const Book: React.FC = () => {
	const f = useCurrentFrame();
	const blank = <Paper side="left" />;
	const r = T5.riffle;
	const back3 = p(f, r[0], r[0] + 30, IN_OUT);
	const back2 = p(f, r[0] + 12, r[0] + 42, IN_OUT);
	const back1 = p(f, r[0] + 24, r[0] + 54, IN_OUT);
	const riffling = f >= r[0];
	const leaves: LeafSpec[] = [
		{key: 'ch3', order: 0, theta: turnOf(f, T5.turn1[0], T5.turn1[1]) * (1 - back1), front: <ChapterPage footer="broadcast" chapter={CH3_COPY.chapter} title={CH3_COPY.title} date={CH3_COPY.date} />, back: blank},
		{key: 'critic', order: 1, theta: turnOf(f, T5.turn2[0], T5.turn2[1]) * (1 - back2), front: <PageCritic done={f >= T5.turn2[0]} />, back: blank},
		{key: 'protect', order: 2, theta: turnOf(f, T5.turn3[0], T5.turn3[1]) * (1 - back3), front: <PageProtect done={f >= T5.turn3[0]} />, back: <ProtectBack done={riffling} />},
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
				<PageVoice />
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
	const pens = [T5.critic, T5.friend, T5.protect, T5.scared, T5.borrows, T5.notGood, T5.signed, T5.voice, T5.challenge, T5.challenge + 60, T5.thereItIs];
	return (
		<>
			<Audio name="Ambient bed" src={staticFile('audio/2027/ambient.mp3')} volume={(fr) => 0.5 * interpolate(fr, [0, 6, durationInFrames - 6, durationInFrames], [0.6, 1, 1, 0.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
			<Cue name="air" at={0} src={SFX.air} volume={0.26} />
			<Cue name="the O arrives (impact 1)" at={OB.o[1] - 10} src={SFX.chime} volume={0.3} />
			<Cue name="cover opens" at={OB.cover[0] + 4} src={SFX.pageTurn} volume={0.42} />
			{pens.map((a, i) => (
				<Cue key={i} name="pen on paper" at={a} src={SFX.pencil} volume={0.14} />
			))}
			{[T5.turn1[0], T5.turn2[0], T5.turn3[0]].map((a) => (
				<Cue key={a} name="page turns" at={a + 2} src={SFX.pageTurn} volume={0.45} />
			))}
			<Cue name="quotation marks" at={T5.quotes[0]} src={SFX.pencil} volume={0.28} />
			{T5.tally.map((a) => (
				<Cue key={a} name="tally mark" at={a} src={SFX.pencil} volume={0.2} />
			))}
			{[0, 12, 24].map((d) => (
				<Cue key={d} name="riffle" at={T5.riffle[0] + d} src={SFX.pageTurn} volume={0.35} />
			))}
			<Cue name="back to Chapter 3 (impact 2)" at={T5.riffle[0] + 56} src={SFX.chime} volume={0.26} />
		</>
	);
};

/* ───────────────────────── composition ───────────────────────── */

const CTA_LINE: readonly Line[] = [{text: CH3_COPY.cta, center: true, x: PW / 2, y: 892, size: 40, italic: true, weight: 300}];

/** VIDEO 5 – Chapter 3 · The Voice That Judges You. Loops: the last frame dissolves into the first (the cover). */
export const Chapter3: React.FC = () => {
	const f = useCurrentFrame();
	const c0 = camera(f);
	const loop = p(f, T5.end - 26, T5.end - 1, IN_OUT);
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
				{f >= T5.cta - 2 ? (
					<svg width={PW} height={PH} style={{position: 'absolute', left: PX, top: PY}}>
						<Written id="cta5" lines={CTA_LINE} start={T5.cta} color="#ffffff" speed={0.34} outline={false} feather={0.3} />
						<text x={PW / 2} y={938} textAnchor="middle" fill="#fff" opacity={0.85 * p(f, T5.cta + 40, T5.cta + 58)} fontFamily={SANS} fontWeight={600} fontSize={17} letterSpacing={5}>
							LINK IN BIO
						</text>
					</svg>
				) : null}
			</div>
			<AbsoluteFill style={{opacity: loop}}>
				<LoopFrame />
			</AbsoluteFill>
			<Grain seed={Math.floor(f / 2) + 500} opacity={0.05} />
			<Sound />
		</AbsoluteFill>
	);
};
