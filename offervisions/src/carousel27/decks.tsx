import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CHAPTER_CAROUSELS} from './chapterDecks';
import {Backdrop, Card, Deck, Defs, Hand, Scrap, SignOff, Sticky, Strike, Tape, Type, Underline} from './kit';

/**
 * Chapter carousels. Every line comes from the 2027 scripts docx.
 * Photos: set `photo` to a file in public/carousel/ once the backgrounds are chosen.
 */

type Slide = {readonly id: string; readonly C: React.FC};

const Slide: React.FC<{readonly photo?: string; readonly tint?: string; readonly children: React.ReactNode}> = ({photo, tint, children}) => (
	<AbsoluteFill>
		<Defs />
		<Backdrop photo={photo} tint={tint} />
		{children}
	</AbsoluteFill>
);

// ── Introduction ────────────────────────────────────────────────────────────
const INTRO: Deck = {ink: '#26211d', pencil: '#a8432f', paper: '#f2eee4', sticky: '#f1e7b8'};

const intro: Slide[] = [
	{
		id: '01',
		C: () => (
			<Slide photo="carousel/intro-02-dark-stone.jpg">
				<Scrap x={120} y={360} w={840} h={560} rot={-2} seed={2} color={INTRO.paper}>
					<Type size={60} color={INTRO.ink} italic>
						What do I want this year to offer me?
					</Type>
				</Scrap>
				<Tape x={280} y={330} w={520} rot={-4}>
					Offervisions · The introduction
				</Tape>
				<Hand size={46} color={INTRO.paper} rot={-3} style={{position: 'absolute', right: 110, bottom: 210}}>
					a new year, a new book →
				</Hand>
			</Slide>
		),
	},
	{
		id: '02',
		C: () => (
			<Slide photo="carousel/intro-01-fog.jpg">
				<Sticky x={230} y={330} size={620} rot={2.5} color={INTRO.sticky}>
					<Type size={54} color={INTRO.ink}>
						This year is built like a book.
					</Type>
					<Hand size={46} color={INTRO.pencil} rot={-2} style={{marginTop: 40}}>
						each chapter leads into the next.
					</Hand>
				</Sticky>
			</Slide>
		),
	},
	{
		id: '03',
		C: () => (
			<Slide photo="carousel/intro-03-dawn-sky.jpg">
				<Card x={130} y={360} w={820} h={560} rot={-1.5}>
					<Hand size={74} color={INTRO.pencil} style={{height: 70}}>
						hi, I&apos;m Lucia.
					</Hand>
					<Type size={42} color={INTRO.ink} lh={1.4} style={{marginTop: 34}}>
						I&apos;m not a psychologist. I&apos;m someone who loves growth, who reads, reflects, makes mistakes, and keeps learning.
					</Type>
				</Card>
			</Slide>
		),
	},
	{
		id: '04',
		C: () => {
			const parts: [string, string, string, string][] = [
				['Winter', 'Visualisation', '#141a36', '#fff'],
				['Spring', 'Realisation', '#142a20', '#fff'],
				['Summer', 'Connection', '#c99a2e', '#2a1810'],
				['Fall', 'Integration', '#4a1420', '#fff'],
				['Epilogue', 'Clear the Way', '#f3ede2', '#1f1f1f'],
			];
			return (
				<Slide photo="carousel/intro-01-fog.jpg">
					<Hand size={64} color={INTRO.ink} rot={-2} style={{position: 'absolute', left: 120, top: 190}}>
						four parts, one for each season.
					</Hand>
					{parts.map(([s, t, c, ink], i) => (
						<Scrap key={s} x={150 + (i % 2) * 70} y={330 + i * 165} w={720} h={150} rot={[-2, 1.5, -1, 2, -1.5][i]} seed={20 + i} color={c} pad={20}>
							<div style={{display: 'flex', alignItems: 'baseline', gap: 26}}>
								<span style={{fontFamily: 'Inter', fontSize: 20, fontWeight: 600, letterSpacing: '0.3em', color: ink, opacity: 0.8}}>{s.toUpperCase()}</span>
								<Type size={46} color={ink} italic>
									{t}
								</Type>
							</div>
						</Scrap>
					))}
				</Slide>
			);
		},
	},
	{
		id: '05',
		C: () => (
			<Slide photo="carousel/intro-02-dark-stone.jpg">
				<Scrap x={150} y={420} w={780} h={440} rot={1.5} seed={5} color={INTRO.paper}>
					<Type size={58} color={INTRO.ink} italic>
						You take what fits and leave the rest.
					</Type>
				</Scrap>
			</Slide>
		),
	},
	{
		id: '06',
		C: () => (
			<Slide photo="carousel/intro-03-dawn-sky.jpg">
				<Card x={120} y={290} w={840} h={720} rot={1}>
					<Type size={40} color={INTRO.ink} style={{height: 64}}>
						Take a slow breath in, and let it out.
					</Type>
					<Type size={50} color={INTRO.ink} italic lh={1.16} style={{marginTop: 40}}>
						What do I want this year to offer me?
					</Type>
					<Hand size={56} color={INTRO.pencil} rot={-1} style={{marginTop: 50}}>
						peace? courage? one honest conversation?
					</Hand>
					<Type size={34} color={INTRO.ink} style={{marginTop: 70, opacity: 0.85}}>
						Write down the first answer that comes. Keep it somewhere safe.
					</Type>
				</Card>
			</Slide>
		),
	},
	{id: '07', C: () => <SignOff deck={INTRO} line="The introduction" photo="carousel/intro-01-fog.jpg" />},
];

// ── Chapter 1 · Letting Go of Resolutions (Winter) ─────────────────────────
const CH1: Deck = {ink: '#1d2550', pencil: '#b23a2c', paper: '#f2f0ea', sticky: '#dfe6f0'};

const ch1: Slide[] = [
	{
		id: '01',
		C: () => (
			<Slide photo="carousel/winter-02-snow-branches.jpg">
				<Scrap x={120} y={380} w={840} h={520} rot={-1.5} seed={3} color={CH1.paper}>
					<Type size={64} color={CH1.ink} italic>
						Why do resolutions fade so fast?
					</Type>
				</Scrap>
				<Tape x={250} y={350} w={580} rot={3}>
					Chapter 1 · Letting go of resolutions
				</Tape>
			</Slide>
		),
	},
	{
		id: '02',
		C: () => (
			<Slide photo="carousel/winter-03-ice.jpg">
				<Sticky x={240} y={300} size={600} rot={-3} color={CH1.sticky}>
					<Type size={52} color={CH1.ink}>
						<Strike color={CH1.pencil}>I&apos;ll go to the gym</Strike>
						<br />
						<Strike color={CH1.pencil}>every day.</Strike>
					</Type>
				</Sticky>
				<Hand size={60} color="#fff" rot={-2} style={{position: 'absolute', left: 150, right: 150, top: 960, textAlign: 'center'}}>
					one missed day is just one missed day.
				</Hand>
			</Slide>
		),
	},
	{
		id: '03',
		C: () => (
			<Slide photo="carousel/winter-01-frost-glass.jpg">
				<Scrap x={140} y={450} w={800} h={420} rot={2} seed={8} color={CH1.paper}>
					<Type size={58} color={CH1.ink} italic>
						A goal built on “should” has no roots.
					</Type>
				</Scrap>
			</Slide>
		),
	},
	{
		id: '04',
		C: () => (
			<Slide photo="carousel/winter-04-snow-field.jpg">
				<Card x={110} y={190} w={760} h={380} rot={-3}>
					<Hand size={44} color={CH1.pencil} style={{height: 70}}>
						a resolution says
					</Hand>
					<Type size={50} color={CH1.ink} italic style={{marginTop: 30}}>
						“I will do this.”
					</Type>
				</Card>
				<Card x={210} y={560} w={760} h={360} rot={2}>
					<Hand size={44} color={CH1.pencil} style={{height: 70}}>
						an intention says
					</Hand>
					<Type size={44} color={CH1.ink} italic lh={1.32} style={{marginTop: 26}}>
						“This is how I want to feel and who I want to be.”
					</Type>
				</Card>
				<Hand size={46} color={CH1.ink} rot={-1.5} style={{position: 'absolute', left: 110, right: 110, top: 990, textAlign: 'center'}}>
					a resolution can break. an intention bends and comes back with you.
				</Hand>
			</Slide>
		),
	},
	{
		id: '05',
		C: () => (
			<Slide photo="carousel/winter-02-snow-branches.jpg">
				<Card x={120} y={330} w={840} h={640} rot={-1}>
					<Type size={42} color={CH1.ink} style={{height: 64}}>
						Why did I want this?
					</Type>
					<Hand size={54} color={CH1.pencil} style={{marginTop: 4}}>
						to gain strength.
					</Hand>
					<Type size={42} color={CH1.ink} style={{marginTop: 44}}>
						And why does that matter to me?
					</Type>
					<Hand size={54} color={CH1.pencil} style={{marginTop: 4}}>
						because I want to feel comfortable in my body.
					</Hand>
					<Type size={42} color={CH1.ink} italic style={{marginTop: 60}}>
						That last answer is your intention.
					</Type>
					<Underline color={CH1.pencil} w={520} />
				</Card>
			</Slide>
		),
	},
	{
		id: '06',
		C: () => (
			<Slide photo="carousel/winter-03-ice.jpg">
				<Scrap x={150} y={430} w={780} h={460} rot={-2} seed={12} color={CH1.paper}>
					<Type size={60} color={CH1.ink} italic>
						Letting go isn&apos;t failing.
						<br />
						It&apos;s learning.
					</Type>
				</Scrap>
			</Slide>
		),
	},
	{
		id: '07',
		C: () => (
			<Slide photo="carousel/winter-01-frost-glass.jpg">
				<Sticky x={210} y={330} size={660} rot={2} color="#f1e7b8">
					<Hand size={46} color={CH1.pencil} style={{marginBottom: 30}}>
						this week&apos;s challenge
					</Hand>
					<Type size={50} color={CH1.ink}>
						Let go of one “should,” and keep one intention.
					</Type>
				</Sticky>
			</Slide>
		),
	},
	{id: '08', C: () => <SignOff deck={CH1} line="Chapter 1 · Letting Go of Resolutions" photo="carousel/winter-04-snow-field.jpg" />},
];

export const CAROUSELS: Record<string, Slide[]> = {Intro: intro, Chapter1: ch1, ...CHAPTER_CAROUSELS};
