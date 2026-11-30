import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Backdrop, Card, Deck, Defs, Hand, Scrap, SignOff, Sticky, Strike, Tape, Type, Underline} from './kit';

/**
 * Chapters 2–24 as data. Copy comes from each chapter's script (the same lines used in the chapter Reels).
 * Slide kinds: cover · scrap · sticky · strike · list · qa · challenge (+ automatic sign-off).
 * Free handwriting never sits straight on a photo: it goes on a small paper strip so it stays readable.
 */

export type Season = 'winter' | 'spring' | 'summer' | 'fall' | 'epilogue';
type S =
	| {k: 'cover'; q: string}
	| {k: 'scrap'; t: string; note?: string}
	| {k: 'sticky'; t: string; note?: string}
	| {k: 'strike'; from: string; to: string; label?: string}
	| {k: 'list'; label: string; items: string[]; note?: string}
	| {k: 'qa'; rows: [string, string][]; end?: string}
	| {k: 'challenge'; when: string; t: string; note?: string};

type ChapterDeck = {n: number; season: Season; title: string; slides: S[]};

export const PHOTOS: Record<Season, string[]> = {
	winter: ['winter-02-snow-branches', 'winter-03-ice', 'winter-01-frost-glass', 'winter-04-snow-field'],
	spring: ['spring-04-fern', 'spring-06-blossom', 'spring-01-moss', 'spring-03-rain-glass', 'spring-02-new-leaves', 'spring-05-forest-floor'],
	summer: ['summer-02-golden-grass', 'summer-03-sea', 'summer-01-sand', 'summer-06-dusk-sky', 'summer-04-wheat', 'summer-05-warm-stone'],
	fall: ['fall-04-misty-forest', 'fall-01-red-leaves', 'fall-06-dried-plants', 'fall-03-bark', 'fall-02-leaves-ground', 'fall-05-wet-wood'],
	epilogue: ['epilogue-02-pine', 'epilogue-04-linen-light', 'epilogue-01-pale-snow', 'epilogue-03-white-sky'],
};

export const DECK: Record<Season, Deck> = {
	winter: {ink: '#1d2550', pencil: '#b23a2c', paper: '#f2f0ea', sticky: '#dfe6f0'},
	spring: {ink: '#1c3426', pencil: '#a8432f', paper: '#f1efe6', sticky: '#e2ead2'},
	summer: {ink: '#2a1810', pencil: '#a8432f', paper: '#f4eee2', sticky: '#f3dfa6'},
	fall: {ink: '#3b1219', pencil: '#a8432f', paper: '#f2ece3', sticky: '#efd9c6'},
	epilogue: {ink: '#1f1f1f', pencil: '#a8432f', paper: '#faf7f0', sticky: '#f1e7b8'},
};

const YELLOW = '#f1e7b8';

const qaH = (s: {rows: [string, string][]; end?: string}) => 150 + s.rows.reduce((a, [q, b]) => a + (q.length > 34 ? 120 : 64) + (b.length > 30 ? 124 : 66) + 44, 0) + (s.end ? 130 : 0);

// text size that keeps long lines inside the paper
const fit = (t: string, base: number, per = 34, floor = 34) => Math.max(floor, Math.round(Math.min(base, base * Math.sqrt(per / Math.max(per, t.length)))));

const Slide: React.FC<{photo: string; children: React.ReactNode}> = ({photo, children}) => (
	<AbsoluteFill>
		<Defs />
		<Backdrop photo={`carousel/${photo}.jpg`} />
		{children}
	</AbsoluteFill>
);

/** A handwritten note on a narrow torn strip, for words that sit outside the main paper. */
const NoteStrip: React.FC<{d: Deck; y: number; rot: number; seed: number; children: string}> = ({d, y, rot, seed, children}) => {
	const lines = children.length > 34 ? 2 : 1;
	return (
		<Scrap x={150} y={y} w={780} h={lines === 2 ? 190 : 120} rot={rot} seed={seed} color={d.paper} pad={22}>
			<Hand size={lines === 2 ? 46 : 50} color={d.pencil}>
				{children}
			</Hand>
		</Scrap>
	);
};

const render = (deck: ChapterDeck, s: S, i: number): React.FC => {
	const d = DECK[deck.season];
	const photos = PHOTOS[deck.season];
	const photo = photos[(deck.n * 2 + i) % photos.length];
	const sd = deck.n * 10 + i;
	const r = (a: number) => (((sd * 7919) % 100) / 100 - 0.5) * 2 * a; // gentle, repeatable tilt
	const tape = `Chapter ${deck.n} · ${deck.title}`;
	switch (s.k) {
		case 'cover':
			return () => (
				<Slide photo={photo}>
					<Scrap x={120} y={380} w={840} h={540} rot={r(2.2)} seed={sd} color={d.paper}>
						<Type size={fit(s.q, 64, 40)} color={d.ink} italic>
							{s.q}
						</Type>
					</Scrap>
					<Tape x={180} y={350} w={720} rot={r(3) + 1}>
						{tape}
					</Tape>
				</Slide>
			);
		case 'scrap':
			return () => (
				<Slide photo={photo}>
					<Scrap x={140} y={s.note ? 360 : 430} w={800} h={460} rot={r(2.2)} seed={sd} color={d.paper}>
						<Type size={fit(s.t, 58, 44)} color={d.ink} italic>
							{s.t}
						</Type>
					</Scrap>
					{s.note ? (
						<NoteStrip d={d} y={860} rot={-r(2) - 1} seed={sd + 3}>
							{s.note}
						</NoteStrip>
					) : null}
				</Slide>
			);
		case 'sticky':
			return () => (
				<Slide photo={photo}>
					<Sticky x={230} y={320} size={620} rot={r(3)} color={d.sticky}>
						<Type size={fit(s.t, 54, 40)} color={d.ink}>
							{s.t}
						</Type>
						{s.note ? (
							<Hand size={fit(s.note, 46, 40)} color={d.pencil} rot={-2} style={{marginTop: 36}}>
								{s.note}
							</Hand>
						) : null}
					</Sticky>
				</Slide>
			);
		case 'strike':
			return () => (
				<Slide photo={photo}>
					<Card x={130} y={340} w={820} h={600} rot={r(2)}>
						<Hand size={44} color={d.pencil} style={{height: 70}}>
							{s.label ?? 'instead of'}
						</Hand>
						<Type size={fit(s.from, 54, 26)} color={d.ink} italic style={{marginTop: 30}}>
							<Strike color={d.pencil}>{s.from}</Strike>
						</Type>
						<Hand size={fit(s.to, 60, 30)} color={d.pencil} rot={-1.5} style={{marginTop: 40}}>
							{s.to}
						</Hand>
					</Card>
				</Slide>
			);
		case 'list': {
			const n = s.items.length;
			const size = n > 4 ? 38 : 44;
			const h = 150 + n * 92 + (s.note ? 0 : 20);
			return () => (
				<Slide photo={photo}>
					<Card x={130} y={Math.max(220, 620 - h / 2 - (s.note ? 70 : 0))} w={820} h={h} rot={r(1.8)}>
						<Hand size={44} color={d.pencil} style={{height: 70}}>
							{s.label}
						</Hand>
						{s.items.map((it) => (
							<Type key={it} size={size} color={d.ink} lh={1} style={{marginTop: 92 - size, height: size, display: 'flex', alignItems: 'flex-end', gap: 18}}>
								<span style={{color: d.pencil, fontFamily: '"Caveat", cursive', fontWeight: 700}}>—</span>
								{it}
							</Type>
						))}
					</Card>
					{s.note ? (
						<NoteStrip d={d} y={Math.max(220, 620 - h / 2 - 70) + h + 40} rot={-r(2) + 1} seed={sd + 5}>
							{s.note}
						</NoteStrip>
					) : null}
				</Slide>
			);
		}
		case 'qa':
			return () => (
				<Slide photo={photo}>
					<Card x={120} y={620 - qaH(s) / 2} w={840} h={qaH(s)} rot={r(1.5)}>
						{s.rows.map(([q, a], j) => (
							<div key={q} style={{marginTop: j ? 44 : 0}}>
								<Type size={fit(q, 42, 40)} color={d.ink} lh={1.4}>
									{q}
								</Type>
								<Hand size={fit(a, 52, 36)} color={d.pencil}>
									{a}
								</Hand>
							</div>
						))}
						{s.end ? (
							<>
								<Type size={40} color={d.ink} italic style={{marginTop: 50}}>
									{s.end}
								</Type>
								<Underline color={d.pencil} w={480} />
							</>
						) : null}
					</Card>
				</Slide>
			);
		case 'challenge':
			return () => (
				<Slide photo={photo}>
					<Sticky x={210} y={320} size={660} rot={r(2.5)} color={YELLOW}>
						<Hand size={46} color={d.pencil} style={{marginBottom: 26}}>
							{s.when}
						</Hand>
						<Type size={fit(s.t, 50, 44)} color={d.ink}>
							{s.t}
						</Type>
						{s.note ? (
							<Hand size={fit(s.note, 40, 40)} color={d.pencil} rot={-1.5} style={{marginTop: 30}}>
								{s.note}
							</Hand>
						) : null}
					</Sticky>
				</Slide>
			);
	}
};

const D = (n: number, season: Season, title: string, ...slides: S[]): ChapterDeck => ({n, season, title, slides});

export const CHAPTER_DECKS: ChapterDeck[] = [
	D(2, 'winter', 'Your Vision for 2027',
		{k: 'cover', q: 'A vision board isn’t magic. And it isn’t a shopping list.'},
		{k: 'sticky', t: 'For me, it’s a mirror of who I want to become.'},
		{k: 'list', label: 'how I want to feel', items: ['Peaceful?', 'Brave?', 'Free?']},
		{k: 'list', label: 'who I’m becoming', items: ['Someone who rests.', 'Someone who speaks up.', 'Someone who creates.']},
		{k: 'scrap', t: 'Feelings and growth first. Things second.'},
		{k: 'qa', rows: [['Imagine it’s December 2027.', 'what’s the one word that describes how it felt?']], end: 'The first word that comes is usually the honest one.'},
		{k: 'challenge', when: 'this month', t: 'Make your vision board. Put your word in the center.', note: 'a reminder, not a rulebook.'},
	),
	D(3, 'winter', 'The Voice That Judges You',
		{k: 'cover', q: '“Who do you think you are?”'},
		{k: 'scrap', t: 'I would never talk to a friend the way that voice talked to me.'},
		{k: 'list', label: 'what I’ve learned', items: ['It’s usually trying to protect you.', 'It’s not evil. It’s just scared.', 'It often borrows other people’s words.']},
		{k: 'sticky', t: '“I’m not good enough.”', note: '— Professor Doubt'},
		{k: 'scrap', t: 'It’s a voice, not a fact.'},
		{k: 'challenge', when: 'these two weeks', t: 'Name your critic. Catch it three times.', note: 'each time, acknowledge it. then let it go.'},
	),
	D(4, 'winter', 'Becoming Your Own Best Friend',
		{k: 'cover', q: 'When was the last time I showed that kind of care to myself?'},
		{k: 'strike', label: 'kindness instead of judgment', from: '“You’re so stupid.”', to: 'that was hard. you’re learning.'},
		{k: 'strike', label: 'you’re not the only one', from: '“Only you.”', to: 'everyone, sometimes.'},
		{k: 'scrap', t: 'Self-compassion is not letting yourself off the hook.'},
		{k: 'sticky', t: 'It’s being the coach who believes in you,', note: 'not the one who yells.'},
		{k: 'challenge', when: 'this month', t: 'Write yourself the note you’d write a friend.', note: 'dear me, I’m proud of you.'},
	),
	D(5, 'spring', 'Why We Stay Quiet',
		{k: 'cover', q: 'How often do we swallow our words?'},
		{k: 'sticky', t: 'We nod along. We say “it’s fine” when it isn’t.'},
		{k: 'list', label: 'why we stay quiet', items: ['To be liked.', 'Afraid of conflict.', 'We learned it.'], note: '“who would want to hear what I think?”'},
		{k: 'scrap', t: 'Staying quiet isn’t always wrong.'},
		{k: 'scrap', t: 'Is silence a choice, or a habit you never chose?'},
		{k: 'challenge', when: 'these two weeks', t: 'Notice three moments you hold back.', note: 'write down what you didn’t say.'},
	),
	D(6, 'spring', 'Speaking Your Truth',
		{k: 'cover', q: 'Honest and kind can go together.'},
		{k: 'strike', label: 'start with “I”', from: '“You never listen.”', to: 'I feel unheard when I’m interrupted.'},
		{k: 'list', label: 'small is still brave', items: ['“I need a minute.”', '“No, thank you.”', '“Actually, I’d prefer…”']},
		{k: 'scrap', t: 'The goal is to be understood, not to win.'},
		{k: 'sticky', t: 'A shaky voice still counts.', note: 'you can’t control the reaction.'},
		{k: 'challenge', when: 'this month', t: 'Say one true thing out loud to another person.', note: 'start small, and safe.'},
	),
	D(7, 'spring', 'Running on Empty',
		{k: 'cover', q: 'The days get longer, and somehow so do our to-do lists.'},
		{k: 'scrap', t: 'Burnout builds slowly.'},
		{k: 'list', label: 'the signs are easy to miss', items: ['Tired even after sleep.', 'Losing what you loved.', 'Irritated by small things.', 'Nothing feels enough.']},
		{k: 'sticky', t: 'Where is your battery?', note: 'today: ___ %'},
		{k: 'scrap', t: 'Being exhausted isn’t proof that you matter.'},
		{k: 'challenge', when: 'these two weeks', t: 'Check your battery once a day.', note: 'the percentage, and one thing that drained or charged it.'},
	),
	D(8, 'spring', 'The Art of Rest',
		{k: 'cover', q: 'Sleep and rest are not the same thing.'},
		{k: 'strike', label: 'different kinds of rest', from: 'Scrolling. More noise.', to: 'a walk outside. ten quiet minutes.'},
		{k: 'scrap', t: 'Rest isn’t a reward. It’s a need.'},
		{k: 'sticky', t: 'Rest that’s planned actually happens.'},
		{k: 'challenge', when: 'this month', t: 'One phone-free hour outside.', note: 'notice what you see, hear and smell.'},
	),
	D(9, 'spring', 'Behind “I’m Fine”',
		{k: 'cover', q: 'Two words we say every single day, and often don’t mean.'},
		{k: 'strike', from: '“I’m fine.”', to: 'I’m a little sad today.'},
		{k: 'list', label: 'why we say it', items: ['To be polite.', 'Not to be a burden.', 'Not to look weak.', 'No words for it.']},
		{k: 'scrap', t: 'Feelings don’t disappear when we hide them.'},
		{k: 'sticky', t: 'Name it to tame it.', note: 'naming a feeling can make it easier to carry.'},
		{k: 'challenge', when: 'these two weeks', t: 'Once a day, replace “fine” with a real word.'},
	),
	D(10, 'spring', 'Brave Enough to Ask',
		{k: 'cover', q: 'We’ll drive a friend to the airport at 5 AM, but won’t ask anyone to listen for ten minutes.'},
		{k: 'scrap', t: 'Asking is a strength, not a weakness.'},
		{k: 'qa', rows: [['“I’m struggling”', 'is a beautiful start.'], ['Be specific:', '“could you call me tonight?”']]},
		{k: 'list', label: 'different needs, different people', items: ['Fun.', 'Practical help.', 'Listening.', 'Advice.', 'A counselor. A helpline.'], note: 'that’s not a last resort. that’s a smart choice.'},
		{k: 'challenge', when: 'this month', t: 'Tell one person how you’re really doing.', note: 'not “fine.” the real word.'},
	),
	D(11, 'summer', 'When Chapters Close',
		{k: 'cover', q: 'June is full of endings. Some we celebrate. Others we never asked for.'},
		{k: 'scrap', t: 'Even good endings can hurt.', note: 'two feelings can be true at once.'},
		{k: 'sticky', t: 'Grief comes in waves.'},
		{k: 'list', label: 'an ending', items: ['What ended.', 'What I’ll miss.', 'What I get to keep.']},
		{k: 'scrap', t: 'An ending doesn’t erase what something meant.'},
		{k: 'challenge', when: 'these two weeks', t: 'Give one ending a moment of respect.', note: 'say to yourself: “that mattered.”'},
	),
	D(12, 'summer', 'Beginning Again',
		{k: 'cover', q: 'You don’t start from zero. You start from experience.'},
		{k: 'list', label: 'beginning again', items: ['What I carry forward.', 'What I leave behind.', 'One small new thing.']},
		{k: 'sticky', t: 'New beginnings feel awkward.', note: 'it’s a sign you’re growing.'},
		{k: 'scrap', t: 'Saying goodbye properly makes it easier to say hello.'},
		{k: 'challenge', when: 'this month', t: 'Write a goodbye letter.', note: 'dear old me, thank you for what you gave me.'},
	),
	D(13, 'summer', 'The Comparison Trap',
		{k: 'cover', q: 'Everybody’s perfect summer, posted and filtered.'},
		{k: 'scrap', t: 'Comparing is very human.'},
		{k: 'sticky', t: 'We compare our inside to their outside.', note: 'it’s not a fair match.'},
		{k: 'strike', label: 'the only fair comparison', from: 'Me vs. them.', to: 'me, then and now.'},
		{k: 'scrap', t: 'Are you growing since January?'},
		{k: 'challenge', when: 'these two weeks', t: 'Catch yourself comparing.', note: 'then ask: “what do I actually want here?”'},
	),
	D(14, 'summer', 'Living Unfiltered',
		{k: 'cover', q: 'Letting the outside match the inside a little more.'},
		{k: 'scrap', t: 'Performing is tiring.'},
		{k: 'strike', label: 'unfiltered doesn’t mean', from: 'Sharing everything.', to: 'not pretending.'},
		{k: 'sticky', t: 'The best moments often don’t get posted.'},
		{k: 'list', label: 'halfway vision board check', items: ['What’s coming true?', 'What has changed?', 'What’s my focus now?']},
		{k: 'challenge', when: 'this month, choose', t: 'A 7-day social media break, or one honest post.', note: 'share only what feels safe.'},
	),
	D(15, 'summer', 'Lost in Overthinking',
		{k: 'cover', q: 'What if, what if, what if.'},
		{k: 'scrap', t: 'Overthinking feels productive. But it isn’t.'},
		{k: 'list', label: 'step out of the loop', items: ['Write it down.', 'Sort it.', 'Set a worry window.'], note: '“not now, I’ll see you at 6.”'},
		{k: 'qa', rows: [['Can I do something about this?', 'yes: one small action.'], ['And if not?', 'no: let it rest for now.']], end: 'Then three slow breaths.'},
		{k: 'challenge', when: 'these two weeks', t: 'When you catch a loop, write it down and sort it.', note: 'action, or rest.'},
	),
	D(16, 'summer', 'Listening Within',
		{k: 'cover', q: 'A quieter voice underneath all the noise.'},
		{k: 'scrap', t: 'Intuition needs space.'},
		{k: 'sticky', t: 'Fear pushes.', note: 'intuition nudges.'},
		{k: 'list', label: 'listen in', items: ['Imagine option A.', 'Imagine option B.', 'Notice your body.']},
		{k: 'scrap', t: 'Big decisions deserve your gut and your head.'},
		{k: 'challenge', when: 'this month', t: 'Notice one gut feeling a day.', note: 'write it down in a few words.'},
	),
	D(17, 'fall', 'Lonely in a Crowd',
		{k: 'cover', q: 'Lonely isn’t the same as alone.'},
		{k: 'scrap', t: 'You can be in a crowd and feel invisible.'},
		{k: 'strike', label: 'loneliness lies', from: '“Nobody wants to hear from you.”', to: 'it’s a feeling, not a fact.'},
		{k: 'list', label: 'small connection counts', items: ['A chat with a neighbor.', 'A message to an old friend.'], note: 'you are far from the only one.'},
		{k: 'challenge', when: 'these two weeks', t: 'Reach out to one person you’ve lost touch with.', note: '“I was thinking of you.”'},
	),
	D(18, 'fall', 'Building Your Circle',
		{k: 'cover', q: 'Quality over quantity.'},
		{k: 'scrap', t: 'A few people who truly see you.'},
		{k: 'list', label: 'draw three circles', items: ['Your 2 AM people.', 'Good friends.', 'Acquaintances.']},
		{k: 'sticky', t: 'Friendship takes time.', note: 'show up again and again.'},
		{k: 'scrap', t: 'It’s OK to outgrow people.'},
		{k: 'challenge', when: 'this month', t: 'Say yes to one invitation.', note: 'or be the one who invites.'},
	),
	D(19, 'fall', 'What Fear Is Telling You',
		{k: 'cover', q: 'We pay to be scared in a haunted house, but run from the fear that could help us grow.'},
		{k: 'strike', label: 'fear is', from: 'A boss.', to: 'a messenger.'},
		{k: 'sticky', t: 'Fear often shows up when we grow.'},
		{k: 'list', label: 'listen to it', items: ['What I’m afraid of.', 'What’s most likely.', 'How I’d cope.'], note: 'information, not a wall.'},
		{k: 'challenge', when: 'these two weeks', t: 'Build a fear ladder.', note: 'you don’t have to climb it yet.'},
	),
	D(20, 'fall', 'One Brave Step',
		{k: 'cover', q: 'Courage isn’t the absence of fear.'},
		{k: 'scrap', t: 'It’s doing something while you’re afraid.'},
		{k: 'list', label: 'plan your step', items: ['What exactly?', 'When?', 'Who can support me?', 'How will I celebrate?']},
		{k: 'sticky', t: 'Courage is a muscle.', note: '“I was scared, and I did it anyway.”'},
		{k: 'challenge', when: 'this month', t: 'Do one small brave thing.'},
	),
	D(21, 'fall', 'Running Low in a Season of Giving',
		{k: 'cover', q: 'You can’t pour from an empty cup.'},
		{k: 'scrap', t: 'A boundary isn’t a wall.'},
		{k: 'sticky', t: 'Saying “I can’t this time” is honest,', note: 'and honest is kind.'},
		{k: 'scrap', t: 'Letting others help you is part of a healthy give and take.'},
		{k: 'challenge', when: 'these two weeks', t: 'Set one small, kind boundary.', note: 'and refill your own cup.'},
	),
	D(22, 'fall', 'The Gift of Gratitude',
		{k: 'cover', q: 'Gratitude isn’t pretending everything is fine.'},
		{k: 'scrap', t: 'It sits next to hard feelings.'},
		{k: 'strike', label: 'specific beats general', from: '“I’m grateful for my family.”', to: 'my sister called me when I was sad on Tuesday.'},
		{k: 'list', label: 'this year, I’m grateful for', items: ['One thing I learned.', 'One person, and why.', 'Myself.']},
		{k: 'challenge', when: 'this month', t: 'Three good things a day.', note: 'and one kind act.'},
	),
	D(23, 'epilogue', 'The Holiday Overload',
		{k: 'cover', q: 'The pressure to be happy is heavy.'},
		{k: 'scrap', t: 'Mixed feelings are normal.'},
		{k: 'list', label: 'clear the way', items: ['Keep.', 'Simplify.', 'Let go.'], note: 'pick one thing to let go this week.'},
		{k: 'sticky', t: 'You can say no, even now.', note: 'simpler can be more meaningful.'},
		{k: 'challenge', when: 'these two weeks', t: 'Protect one quiet moment a day.', note: 'ten minutes, just yours.'},
	),
	D(24, 'epilogue', 'Make Room for 2028',
		{k: 'cover', q: 'A pause. The old year isn’t over, the new one hasn’t started yet.'},
		{k: 'list', label: 'let’s declutter', items: ['One drawer.', 'Old apps.', 'Guilt commitments.', 'The critic’s lines.'], note: 'room for what’s next.'},
		{k: 'list', label: 'your vision board, one last time', items: ['What came true?', 'What changed?', 'What am I proud of?', 'What do I carry into 2028?']},
		{k: 'challenge', when: 'this month', t: 'Declutter one space. Let go of one habit.', note: 'thank you for walking through it with me.'},
	),
];

export const CHAPTER_CAROUSELS: Record<string, {id: string; C: React.FC}[]> = Object.fromEntries(
	CHAPTER_DECKS.map((deck) => {
		const slides = deck.slides.map((s, i) => ({id: String(i + 1).padStart(2, '0'), C: render(deck, s, i)}));
		const last = String(slides.length + 1).padStart(2, '0');
		const photos = PHOTOS[deck.season];
		const signPhoto = photos[(deck.n * 2 + slides.length) % photos.length];
		slides.push({id: last, C: () => <SignOff deck={DECK[deck.season]} line={`Chapter ${deck.n} · ${deck.title}`} photo={`carousel/${signPhoto}.jpg`} />});
		return [`Chapter${deck.n}`, slides];
	}),
);
