import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BrandLogo} from '../editorial/Logo';
import {CHAPTERS} from '../reels2027/book/chapters';
import {DECK, PHOTOS, Season} from './chapterDecks';
import {Backdrop, Deck, Defs, Hand, SANS, SERIF, Scrap, Sticky, Tape} from './kit';

/**
 * One single-image post per episode, announcing that it's out: a torn page with the chapter,
 * its title and air date over a season photo, plus a sticky note pointing to the link in bio. 1080 × 1350.
 */

type Ep = {key: string; n: number | null; title: string; date: string; season: Season | 'intro'};

const PART: Record<Season | 'intro', string> = {
	intro: 'Opening credits & introduction',
	winter: 'Part One · Winter · Visualisation',
	spring: 'Part Two · Spring · Realisation',
	summer: 'Part Three · Summer · Connection',
	fall: 'Part Four · Fall · Integration',
	epilogue: 'Epilogue · Clear the Way',
};

const seasonOf = (n: number): Season => (n <= 4 ? 'winter' : n <= 10 ? 'spring' : n <= 16 ? 'summer' : n <= 22 ? 'fall' : 'epilogue');

export const EPISODES: Ep[] = [
	{key: 'Intro', n: null, title: 'Welcome to Offervisions', date: 'Monday, January 11', season: 'intro'},
	{key: 'Chapter1', n: 1, title: 'Letting Go of Resolutions', date: 'Monday, January 18', season: 'winter'},
	{key: 'Chapter2', n: 2, title: 'Your Vision for 2027', date: 'Monday, January 25', season: 'winter'},
	{key: 'Chapter3', n: 3, title: 'The Voice That Judges You', date: 'Monday, February 8', season: 'winter'},
	...CHAPTERS.map((c) => ({key: `Chapter${c.n}`, n: c.n, title: c.title, date: c.date, season: seasonOf(c.n)})),
];

const INTRO_DECK: Deck = {ink: '#26211d', pencil: '#a8432f', paper: '#f2eee4', sticky: '#f1e7b8'};
const INTRO_PHOTOS = ['intro-01-fog', 'intro-03-dawn-sky', 'intro-02-dark-stone'];

export const NewEpisode: React.FC<{ep: Ep}> = ({ep}) => {
	const d = ep.season === 'intro' ? INTRO_DECK : DECK[ep.season];
	const photos = ep.season === 'intro' ? INTRO_PHOTOS : PHOTOS[ep.season];
	const i = ep.n ?? 0;
	const photo = photos[(i * 3 + 1) % photos.length];
	const tilt = ((i * 37) % 5) - 2; // −2…2°, repeatable
	const titleSize = Math.min(48, Math.round(700 / (ep.title.length * 0.55)));
	return (
		<AbsoluteFill>
			<Defs />
			<Backdrop photo={`carousel/${photo}.jpg`} />
			<Scrap x={120} y={250} w={840} h={800} rot={tilt * 0.6} seed={100 + i} color={d.paper} pad={56}>
				<BrandLogo variant="black" width={96} />
				<div style={{fontFamily: SANS, fontSize: 16, letterSpacing: '0.34em', marginTop: 14, color: '#1f1f1f'}}>OFFERVISIONS</div>
				<Hand size={60} color={d.pencil} rot={-2} style={{marginTop: 44}}>
					new episode, out now
				</Hand>
				<div style={{fontFamily: SERIF, fontSize: ep.n ? 112 : 84, lineHeight: 1.05, letterSpacing: '-0.02em', color: d.ink, marginTop: 18}}>
					{ep.n ? `Chapter ${ep.n}` : 'The Introduction'}
				</div>
				<div style={{fontFamily: SANS, fontSize: titleSize, fontWeight: 600, color: d.ink, marginTop: 18, textWrap: 'balance'}}>{ep.title}</div>
				<div style={{width: 68, height: 1.6, background: d.ink, opacity: 0.45, margin: '34px auto 26px'}} />
				<div style={{fontFamily: SANS, fontSize: 19, fontWeight: 500, letterSpacing: '0.28em', color: d.ink, textTransform: 'uppercase'}}>{ep.date} · 11 AM</div>
				<div style={{fontFamily: SANS, fontSize: 17, fontWeight: 500, letterSpacing: '0.28em', color: d.ink, opacity: 0.7, marginTop: 12}}>BIG BANG RADIO</div>
			</Scrap>
			<Tape x={190} y={222} w={700} rot={-tilt - 1}>
				{PART[ep.season]}
			</Tape>
			<Sticky x={700} y={960} size={260} rot={6 - tilt} color="#f1e7b8">
				<Hand size={44} color={d.pencil}>
					listen now
				</Hand>
				<Hand size={34} color={d.ink} style={{marginTop: 6}}>
					link in bio ↑
				</Hand>
			</Sticky>
		</AbsoluteFill>
	);
};
