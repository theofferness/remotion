import type {ChapterSpec} from './ChapterBook';

/*
 * The 2027 chapters as data. All copy comes from "Offervisions – 2027 Scripts" (each chapter's own script),
 * shortened only where a line has to fit a page. Visual moments are chosen per topic.
 */

export const CH4: ChapterSpec = {
	id: 'Chapter4',
	n: 4,
	season: 'winter',
	title: 'Becoming Your Own Best Friend',
	date: 'Monday, February 22',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'So much of February', size: 62}, {t: 'is about love for', size: 62}, {t: 'someone else.', size: 62, italic: true}]},
				{type: 'rule'},
				{type: 'label', text: 'BUT WHEN WAS THE LAST TIME'},
				{type: 'lines', lines: [{t: 'I showed that kind', size: 60}, {t: 'of care to myself?', size: 60, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'KINDNESS INSTEAD OF JUDGMENT'},
				{type: 'strike', line: {t: '“You’re so stupid.”', size: 56, italic: true, pencil: true}, correction: {t: '“That was hard.', size: 50, italic: true}},
				{type: 'lines', lines: [{t: 'You’re learning.”', size: 50, italic: true}]},
				{type: 'rule'},
				{type: 'label', text: 'YOU’RE NOT THE ONLY ONE'},
				{type: 'strike', line: {t: '“Only you.”', size: 56, italic: true, pencil: true}, correction: {t: '“Everyone, sometimes.”', size: 50, italic: true}},
			],
		},
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Self-compassion is not', size: 54}, {t: 'letting yourself off', size: 54}, {t: 'the hook.', size: 54, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'It’s being the coach', size: 56}, {t: 'who believes in you,', size: 56}, {t: 'not the one who yells.', size: 50, italic: true}], underline: true},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Write yourself the note', size: 50}, {t: 'you’d write a friend.', size: 50, italic: true}]},
			{type: 'letter', lines: [{t: 'Dear me,', size: 44, italic: true}, {t: 'I’m proud of you.', size: 40}, {t: 'It’s OK to still', size: 40}, {t: 'be learning.', size: 40, italic: true}]},
		],
	},
	cover: {type: 'card', strikeFirst: true, card: [{t: '“You’re so stupid.”', size: 60, italic: true}, {t: '“That was hard. You’re learning.”', size: 46, italic: true}], statement: ['Be on', 'your own side.']},
};



export const CH5: ChapterSpec = {
	id: 'Chapter5',
	n: 5,
	season: 'spring',
	title: 'Why We Stay Quiet',
	date: 'Monday, March 8',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'How often do we', size: 62}, {t: 'swallow our words?', size: 62, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'We nod along.', size: 58}, {t: 'We say “it’s fine”', size: 58}, {t: 'when it isn’t.', size: 58, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'WHY WE STAY QUIET'},
				{type: 'cards', cards: [['To be', 'liked.'], ['Afraid of', 'conflict.'], ['We', 'learned it.']]},
				{type: 'gap', h: 20},
				{type: 'lines', lines: [{t: '“Who would want to hear', size: 48, italic: true, pencil: true}, {t: 'what I think?”', size: 48, italic: true, pencil: true}]},
			],
		},
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Staying quiet', size: 60}, {t: 'isn’t always wrong.', size: 60, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Is silence a choice,', size: 58}, {t: 'or a habit', size: 58}, {t: 'you never chose?', size: 58, italic: true}], underline: true},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Notice three moments', size: 56}, {t: 'you hold back.', size: 56, italic: true}]},
			{type: 'tally', n: 3},
			{type: 'lines', lines: [{t: 'Write down what', size: 44, italic: true}, {t: 'you didn’t say.', size: 44, italic: true}]},
		],
	},
	cover: {type: 'card', card: [{t: '“It’s fine.”', size: 84, italic: true, pencil: true}], statement: ['Is silence', 'a choice?']},
};

export const CH6: ChapterSpec = {
	id: 'Chapter6',
	n: 6,
	season: 'spring',
	title: 'Speaking Your Truth',
	date: 'Monday, March 22',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Honest and kind', size: 66}, {t: 'can go together.', size: 66, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'The goal is', size: 52}, {t: 'to be understood,', size: 52}, {t: 'not to win.', size: 52, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'START WITH “I”'},
				{type: 'strike', line: {t: '“You never listen.”', size: 54, italic: true, pencil: true}, correction: {t: '“I feel unheard when', size: 50, italic: true}},
				{type: 'lines', lines: [{t: 'I’m interrupted.”', size: 50, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'A shaky voice', size: 60}, {t: 'still counts.', size: 60, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'SMALL IS STILL BRAVE'},
				{type: 'checks', items: ['“I need a minute.”', '“No, thank you.”', '“Actually, I’d prefer…”'], size: 46},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'You can’t control', size: 50}, {t: 'the reaction.', size: 50, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Say one true thing', size: 60}, {t: 'out loud', size: 60}, {t: 'to another person.', size: 56, italic: true}], underline: true},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Start small, and safe.', size: 42, italic: true}]},
		],
	},
	cover: {type: 'card', strikeFirst: true, card: [{t: '“You never listen.”', size: 60, italic: true}, {t: '“I feel unheard when I’m interrupted.”', size: 42, italic: true}], statement: ['Small is', 'still brave.']},
};

export const CH7: ChapterSpec = {
	id: 'Chapter7',
	n: 7,
	season: 'spring',
	title: 'Running on Empty',
	date: 'Monday, April 12',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'The days get longer,', size: 58}, {t: 'and somehow so do', size: 58}, {t: 'our to-do lists.', size: 58, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Burnout builds', size: 62}, {t: 'slowly.', size: 62, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'THE SIGNS ARE EASY TO MISS'},
				{type: 'checks', items: ['Tired even after sleep.', 'Losing what you loved.', 'Irritated by small things.', 'Nothing feels enough.'], size: 40},
			],
		},
		{
			blocks: [
				{type: 'battery', label: 'WHERE IS YOUR BATTERY?'},
				{type: 'gap', h: 10},
				{type: 'lines', lines: [{t: 'Being exhausted', size: 56}, {t: 'isn’t proof', size: 56}, {t: 'that you matter.', size: 56, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Check your battery', size: 58}, {t: 'once a day.', size: 58, italic: true}]},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Write the percentage,', size: 42, italic: true}, {t: 'and one thing that', size: 42, italic: true}, {t: 'drained or charged it.', size: 42, italic: true}]},
		],
	},
	cover: {type: 'statement', prop: 'battery', lines: ['Being exhausted', 'isn’t proof', 'that you matter.']},
};

export const CH8: ChapterSpec = {
	id: 'Chapter8',
	n: 8,
	season: 'spring',
	title: 'The Art of Rest',
	date: 'Monday, April 26',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Sleep and rest are', size: 58}, {t: 'not the same thing.', size: 58, italic: true}]},
				{type: 'rule'},
				{type: 'label', text: 'DIFFERENT KINDS OF REST'},
				{type: 'cards', cards: [['Physical.'], ['Mental.'], ['Sensory.'], ['Social.'], ['Creative.']]},
			],
		},
		{
			blocks: [
				{type: 'versus', leftLabel: 'FEELS LIKE REST', rightLabel: 'IS REST', left: ['Scrolling.', 'More noise.'], right: ['A walk outside.', 'Ten quiet minutes.']},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Rest isn’t a reward.', size: 58}, {t: 'It’s a need.', size: 58, italic: true}], underline: true},
			],
		},
		{
			blocks: [
				{type: 'calm', label: 'WHEN WE FINALLY SLOW DOWN'},
				{type: 'gap', h: 20},
				{type: 'lines', lines: [{t: 'Rest that’s planned', size: 60}, {t: 'actually happens.', size: 60, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'One phone-free', size: 64}, {t: 'hour outside.', size: 64, italic: true}], underline: true},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Notice what you see,', size: 42, italic: true}, {t: 'hear and smell.', size: 42, italic: true}]},
		],
	},
	cover: {type: 'statement', prop: 'calm', lines: ['Rest isn’t', 'a reward.']},
};

export const CH9: ChapterSpec = {
	id: 'Chapter9',
	n: 9,
	season: 'spring',
	title: 'Behind “I’m Fine”',
	date: 'Monday, May 10',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Two words we say', size: 56}, {t: 'every single day,', size: 56}, {t: 'and often don’t mean:', size: 56, italic: true}]},
				{type: 'gap', h: 20},
				{type: 'reveal', cover: {t: '“I’m fine.”', size: 72, italic: true}, under: {t: '“I’m a little sad today.”', size: 52, italic: true}},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'WHY WE SAY IT'},
				{type: 'steps', items: ['To be polite.', 'Not to be a burden.', 'Not to look weak.', 'No words for it.']},
				{type: 'gap', h: 10},
				{type: 'lines', lines: [{t: 'Feelings don’t disappear', size: 44}, {t: 'when we hide them.', size: 44, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'NAME IT TO TAME IT'},
				{type: 'cards', cards: [['Tired?'], ['Restless?'], ['Hopeful?'], ['Worried?'], ['Lonely?'], ['Calm?']]},
				{type: 'gap', h: 10},
				{type: 'lines', lines: [{t: 'Naming a feeling can', size: 46}, {t: 'make it easier to carry.', size: 46, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Once a day,', size: 60}, {t: 'replace “fine”', size: 60}, {t: 'with a real word.', size: 60, italic: true}], underline: true},
		],
	},
	cover: {type: 'statement', prop: 'mask', lines: ['Name it', 'to tame it.']},
};

export const CH10: ChapterSpec = {
	id: 'Chapter10',
	n: 10,
	season: 'spring',
	title: 'Brave Enough to Ask',
	date: 'Monday, May 24',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'We’ll drive a friend', size: 52}, {t: 'to the airport at 5 AM,', size: 52}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'but won’t ask anyone', size: 52}, {t: 'to listen for', size: 52}, {t: 'ten minutes.', size: 52, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Asking is a strength,', size: 56}, {t: 'not a weakness.', size: 56, italic: true}]},
				{type: 'rule'},
				{type: 'label', text: 'BE SPECIFIC'},
				{type: 'lines', lines: [{t: '“I’m struggling”', size: 48, italic: true, pencil: true}, {t: 'is a beautiful start.', size: 42}]},
				{type: 'lines', lines: [{t: '“Could you call me', size: 54, italic: true}, {t: 'tonight?”', size: 54, italic: true}], underline: true},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'DIFFERENT NEEDS, DIFFERENT PEOPLE'},
				{type: 'cards', cards: [['Fun.'], ['Practical', 'help.'], ['Listening.'], ['Advice.'], ['A counselor.'], ['A helpline.']]},
				{type: 'gap', h: 10},
				{type: 'lines', lines: [{t: 'That’s not a last resort.', size: 44}, {t: 'That’s a smart choice.', size: 44, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Tell one person', size: 60}, {t: 'how you’re', size: 60}, {t: 'really doing.', size: 60, italic: true}], underline: true},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Not “fine.” The real word.', size: 40, italic: true}]},
		],
	},
	cover: {type: 'cards', cards: [['Fun.'], ['Practical', 'help.'], ['Listening.'], ['Advice.'], ['A counselor.'], ['A helpline.'], ['Someone', 'you trust.'], ['A friend.']], center: ['Pick', 'one name.']},
};



export const CH11: ChapterSpec = {
	id: 'Chapter11',
	n: 11,
	season: 'summer',
	title: 'When Chapters Close',
	date: 'Monday, June 14',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'June is full', size: 66}, {t: 'of endings.', size: 66, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Some we celebrate.', size: 54}, {t: 'Others we', size: 54}, {t: 'never asked for.', size: 54, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Even good endings', size: 56}, {t: 'can hurt.', size: 56, italic: true}]},
				{type: 'lines', lines: [{t: 'Two feelings can be', size: 44}, {t: 'true at once.', size: 44, italic: true}]},
				{type: 'rule'},
				{type: 'calm', label: 'GRIEF COMES IN WAVES'},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'AN ENDING'},
				{type: 'steps', items: ['What ended.', 'What I’ll miss.', 'What I get to keep.']},
				{type: 'gap', h: 10},
				{type: 'lines', lines: [{t: 'An ending doesn’t erase', size: 46}, {t: 'what something meant.', size: 46, italic: true}], underline: true},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Give one ending', size: 58}, {t: 'a moment of respect.', size: 52, italic: true}]},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Say to yourself:', size: 42, italic: true}, {t: '“That mattered.”', size: 56, italic: true}]},
		],
	},
	cover: {type: 'statement', prop: 'calm', lines: ['Two feelings', 'can be true', 'at once.']},
};

export const CH12: ChapterSpec = {
	id: 'Chapter12',
	n: 12,
	season: 'summer',
	title: 'Beginning Again',
	date: 'Monday, June 28',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'You don’t start', size: 66}, {t: 'from zero.', size: 66, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'You start from', size: 60}, {t: 'experience.', size: 60, italic: true}], underline: true},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'BEGINNING AGAIN'},
				{type: 'steps', items: ['What I carry forward.', 'What I leave behind.', 'One small new thing.']},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'New beginnings', size: 52}, {t: 'feel awkward.', size: 52, italic: true}, {t: 'It’s a sign you’re growing.', size: 40, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Saying goodbye', size: 62}, {t: 'properly makes it', size: 62}, {t: 'easier to say hello.', size: 56, italic: true}], underline: true},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Write a', size: 60}, {t: 'goodbye letter.', size: 60, italic: true}]},
			{type: 'letter', lines: [{t: 'Dear old me,', size: 44, italic: true}, {t: 'Thank you for', size: 40}, {t: 'what you gave me.', size: 40, italic: true}], sign: 'Goodbye.'},
		],
	},
	cover: {type: 'statement', prop: 'envelope', lines: ['You don’t start', 'from zero.']},
};

export const CH13: ChapterSpec = {
	id: 'Chapter13',
	n: 13,
	season: 'summer',
	title: 'The Comparison Trap',
	date: 'Monday, July 12',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Everybody’s perfect', size: 58}, {t: 'summer,', size: 58}, {t: 'posted and filtered.', size: 54, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Comparing is', size: 52}, {t: 'very human.', size: 52, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'WE COMPARE'},
				{type: 'lines', lines: [{t: 'our inside', size: 66}, {t: 'to their outside.', size: 62, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'It’s not a fair match.', size: 50}], underline: true},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'THE ONLY FAIR COMPARISON'},
				{type: 'strike', line: {t: 'Me vs. them.', size: 60, italic: true, pencil: true}, correction: {t: 'Me, then and now.', size: 60, italic: true}},
				{type: 'gap', h: 20},
				{type: 'lines', lines: [{t: 'Are you growing', size: 48}, {t: 'since January?', size: 48, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Catch yourself', size: 60}, {t: 'comparing.', size: 60, italic: true}]},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Then ask:', size: 42, italic: true}, {t: '“What do I actually', size: 48, italic: true}, {t: 'want here?”', size: 48, italic: true}]},
		],
	},
	cover: {type: 'card', strikeFirst: true, card: [{t: 'Me vs. them.', size: 64, italic: true}, {t: 'Me, then and now.', size: 58, italic: true}], statement: ['It’s not', 'a fair match.']},
};

export const CH14: ChapterSpec = {
	id: 'Chapter14',
	n: 14,
	season: 'summer',
	title: 'Living Unfiltered',
	date: 'Monday, July 26',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Letting the outside', size: 58}, {t: 'match the inside', size: 58}, {t: 'a little more.', size: 58, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Performing is tiring.', size: 50}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'UNFILTERED DOESN’T MEAN'},
				{type: 'strike', line: {t: 'Sharing everything.', size: 54, italic: true, pencil: true}, correction: {t: 'Not pretending.', size: 60, italic: true}},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'The best moments', size: 50}, {t: 'often don’t get posted.', size: 50, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'HALFWAY VISION BOARD CHECK'},
				{type: 'checks', items: ['What’s coming true?', 'What has changed?', 'What’s my focus now?'], size: 46},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month, choose:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'A 7-day', size: 58}, {t: 'social media break,', size: 54}]},
			{type: 'lines', lines: [{t: 'or', size: 44, italic: true}]},
			{type: 'lines', lines: [{t: 'one honest post.', size: 58, italic: true}], underline: true},
			{type: 'gap', h: 20},
			{type: 'lines', lines: [{t: 'Share only what feels safe.', size: 38, italic: true}]},
		],
	},
	cover: {type: 'card', strikeFirst: true, card: [{t: 'Sharing everything.', size: 60, italic: true}, {t: 'Not pretending.', size: 62, italic: true}], statement: ['Let the outside', 'match the inside.']},
};

export const CH15: ChapterSpec = {
	id: 'Chapter15',
	n: 15,
	season: 'summer',
	title: 'Lost in Overthinking',
	date: 'Monday, August 9',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'What if,', size: 66, italic: true, pencil: true}, {t: 'what if,', size: 66, italic: true, pencil: true}, {t: 'what if.', size: 66, italic: true, pencil: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Overthinking feels', size: 52}, {t: 'productive.', size: 52}, {t: 'But it isn’t.', size: 52, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'STEP OUT OF THE LOOP'},
				{type: 'steps', items: ['Write it down.', 'Sort it.', 'Set a worry window.']},
				{type: 'gap', h: 10},
				{type: 'lines', lines: [{t: '“Not now,', size: 46, italic: true}, {t: 'I’ll see you at 6.”', size: 46, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'SORT IT'},
				{type: 'lines', lines: [{t: 'Can I do something', size: 52}, {t: 'about this?', size: 52, italic: true}]},
				{type: 'checks', items: ['Yes: one small action.', 'No: let it rest for now.'], size: 42},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Then three slow breaths.', size: 42, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'When you catch', size: 56}, {t: 'a loop, write it down', size: 52}, {t: 'and sort it.', size: 56, italic: true}]},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Action, or rest.', size: 54, italic: true}], underline: true},
		],
	},
	cover: {type: 'statement', prop: 'checks', lines: ['Action,', 'or rest.']},
};

export const CH16: ChapterSpec = {
	id: 'Chapter16',
	n: 16,
	season: 'summer',
	title: 'Listening Within',
	date: 'Monday, August 23',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'A quieter voice', size: 62}, {t: 'underneath', size: 62}, {t: 'all the noise.', size: 62, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Intuition needs space.', size: 48, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'INTUITION OR FEAR?'},
				{type: 'versus', noStrike: true, leftLabel: 'FEAR', rightLabel: 'INTUITION', left: ['Loud.', 'Urgent.', 'What ifs.'], right: ['Calm.', 'Quiet.', 'Clear.']},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Fear pushes.', size: 56}, {t: 'Intuition nudges.', size: 56, italic: true}], underline: true},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'LISTEN IN'},
				{type: 'steps', items: ['Imagine option A.', 'Imagine option B.', 'Notice your body.']},
				{type: 'gap', h: 10},
				{type: 'lines', lines: [{t: 'Big decisions deserve', size: 44}, {t: 'your gut and your head.', size: 44, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Notice one', size: 60}, {t: 'gut feeling a day.', size: 58, italic: true}], underline: true},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Write it down', size: 42, italic: true}, {t: 'in a few words.', size: 42, italic: true}]},
		],
	},
	cover: {type: 'statement', prop: 'circle', lines: ['Fear pushes.', 'Intuition nudges.']},
};



export const CH17: ChapterSpec = {
	id: 'Chapter17',
	n: 17,
	season: 'fall',
	title: 'Lonely in a Crowd',
	date: 'Monday, September 13',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Lonely isn’t', size: 64}, {t: 'the same as alone.', size: 60, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'You can be in a crowd', size: 50}, {t: 'and feel invisible.', size: 50, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'LONELINESS LIES'},
				{type: 'lines', lines: [{t: '“Nobody wants to', size: 54, italic: true, pencil: true}, {t: 'hear from you.”', size: 54, italic: true, pencil: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'It’s a feeling,', size: 62}, {t: 'not a fact.', size: 62, italic: true}], underline: true},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'SMALL CONNECTION COUNTS'},
				{type: 'cards', cards: [['A chat with', 'a neighbor.'], ['A smile.'], ['A message to', 'an old friend.']]},
				{type: 'gap', h: 20},
				{type: 'lines', lines: [{t: 'You are far from', size: 50}, {t: 'the only one.', size: 50, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Reach out to one', size: 54}, {t: 'person you’ve', size: 54}, {t: 'lost touch with.', size: 54, italic: true}]},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: '“I was thinking', size: 54, italic: true}, {t: 'of you.”', size: 54, italic: true}], underline: true},
		],
	},
	cover: {type: 'card', card: [{t: '“I was thinking of you.”', size: 58, italic: true}], statement: ['Lonely isn’t', 'the same as alone.']},
};

export const CH18: ChapterSpec = {
	id: 'Chapter18',
	n: 18,
	season: 'fall',
	title: 'Building Your Circle',
	date: 'Monday, September 27',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Quality', size: 70}, {t: 'over quantity.', size: 70, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'A few people who', size: 54}, {t: 'truly see you.', size: 54, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'DRAW THREE CIRCLES'},
				{type: 'rings', labels: ['2 AM', 'GOOD FRIENDS', 'ACQUAINTANCES']},
			],
		},
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Friendship takes time.', size: 50}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Show up again', size: 64}, {t: 'and again.', size: 64, italic: true}], underline: true},
				{type: 'gap', h: 30},
				{type: 'lines', lines: [{t: 'It’s OK to outgrow people.', size: 42, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Say yes to', size: 62}, {t: 'one invitation.', size: 62, italic: true}], underline: true},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Or be the one', size: 46, italic: true}, {t: 'who invites.', size: 46, italic: true}]},
		],
	},
	cover: {type: 'statement', prop: 'rings', lines: ['Quality', 'over quantity.']},
};

export const CH19: ChapterSpec = {
	id: 'Chapter19',
	n: 19,
	season: 'fall',
	title: 'What Fear Is Telling You',
	date: 'Monday, October 11',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'We pay to be scared', size: 54}, {t: 'in a haunted house,', size: 54}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'but run from the fear', size: 52}, {t: 'that could help', size: 52, italic: true}, {t: 'us grow.', size: 52, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'FEAR IS'},
				{type: 'strike', line: {t: 'A boss.', size: 66, italic: true, pencil: true}, correction: {t: 'A messenger.', size: 66, italic: true}},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Fear often shows up', size: 52}, {t: 'when we grow.', size: 52, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'LISTEN TO IT'},
				{type: 'steps', items: ['What I’m afraid of.', 'What’s most likely.', 'How I’d cope.']},
				{type: 'gap', h: 10},
				{type: 'lines', lines: [{t: 'Information,', size: 54}, {t: 'not a wall.', size: 54, italic: true}], underline: true},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Build a', size: 58}, {t: 'fear ladder.', size: 58, italic: true}]},
			{type: 'ladder', bottom: 'easiest', top: 'hardest'},
			{type: 'lines', lines: [{t: 'You don’t have to climb it yet.', size: 36, italic: true}]},
		],
	},
	cover: {type: 'card', strikeFirst: true, card: [{t: 'A boss.', size: 64, italic: true}, {t: 'A messenger.', size: 64, italic: true}], statement: ['It shows up', 'when we grow.']},
};

export const CH20: ChapterSpec = {
	id: 'Chapter20',
	n: 20,
	season: 'fall',
	title: 'One Brave Step',
	date: 'Monday, October 25',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Courage isn’t the', size: 58}, {t: 'absence of fear.', size: 58, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'It’s doing something', size: 52}, {t: 'while you’re afraid.', size: 52, italic: true}], underline: true},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'PLAN YOUR STEP'},
				{type: 'checks', items: ['What exactly?', 'When?', 'Who can support me?', 'How will I celebrate?'], size: 44},
			],
		},
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Courage is', size: 66}, {t: 'a muscle.', size: 66, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: '“I was scared,', size: 50, italic: true}, {t: 'and I did it anyway.”', size: 50, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Do one small', size: 60}, {t: 'brave thing.', size: 60, italic: true}], underline: true},
			{type: 'ladder', bottom: 'first step', top: '', litFirst: true},
		],
	},
	cover: {type: 'statement', prop: 'steps', lines: ['One', 'brave step.']},
};

export const CH21: ChapterSpec = {
	id: 'Chapter21',
	n: 21,
	season: 'fall',
	title: 'Running Low in a Season of Giving',
	date: 'Monday, November 8',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'You can’t pour', size: 62}, {t: 'from an empty cup.', size: 58, italic: true}]},
				{type: 'cup'},
			],
		},
		{
			blocks: [
				{type: 'lines', lines: [{t: 'A boundary', size: 64}, {t: 'isn’t a wall.', size: 64, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Saying “I can’t this time”', size: 44}, {t: 'is honest,', size: 44}, {t: 'and honest is kind.', size: 44, italic: true}], underline: true},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'RECEIVING MATTERS TOO'},
				{type: 'lines', lines: [{t: 'Letting others help you', size: 50}, {t: 'is part of a healthy', size: 50}, {t: 'give and take.', size: 50, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Set one small,', size: 60}, {t: 'kind boundary.', size: 60, italic: true}]},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'And refill', size: 52, italic: true}, {t: 'your own cup.', size: 52, italic: true}], underline: true},
		],
	},
	cover: {type: 'statement', prop: 'cup', lines: ['You can’t pour', 'from an empty cup.']},
};

export const CH22: ChapterSpec = {
	id: 'Chapter22',
	n: 22,
	season: 'fall',
	title: 'The Gift of Gratitude',
	date: 'Monday, November 22',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'Gratitude isn’t', size: 60}, {t: 'pretending everything', size: 54}, {t: 'is fine.', size: 60, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'It sits next to', size: 48}, {t: 'hard feelings.', size: 48, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'SPECIFIC BEATS GENERAL'},
				{type: 'strike', line: {t: '“I’m grateful for my family.”', size: 40, italic: true, pencil: true}, correction: {t: '“My sister called me', size: 50, italic: true}},
				{type: 'lines', lines: [{t: 'when I was sad', size: 50, italic: true}, {t: 'on Tuesday.”', size: 50, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'THIS YEAR, I’M GRATEFUL FOR'},
				{type: 'steps', items: ['One thing I learned.', 'One person, and why.', 'Myself.']},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Three good things', size: 58}, {t: 'a day.', size: 58, italic: true}]},
			{type: 'tally', n: 3},
			{type: 'lines', lines: [{t: 'And one kind act.', size: 54, italic: true}], underline: true},
		],
	},
	cover: {type: 'card', card: [{t: 'Three good things.', size: 58, italic: true}, {t: 'One kind act.', size: 58, italic: true}], statement: ['Specific beats', 'general.']},
};

export const CH23: ChapterSpec = {
	id: 'Chapter23',
	n: 23,
	season: 'epilogue',
	title: 'The Holiday Overload',
	date: 'Monday, December 13',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'The pressure to be', size: 58}, {t: 'happy is heavy.', size: 58, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Mixed feelings', size: 56}, {t: 'are normal.', size: 56, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'CLEAR THE WAY'},
				{type: 'cards', cards: [['Keep.'], ['Simplify.'], ['Let go.']]},
				{type: 'gap', h: 20},
				{type: 'lines', lines: [{t: 'Pick one thing to', size: 52}, {t: 'let go this week.', size: 52, italic: true}], underline: true},
			],
		},
		{
			blocks: [
				{type: 'lines', lines: [{t: 'You can say no,', size: 62}, {t: 'even now.', size: 62, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'Simpler can be', size: 54}, {t: 'more meaningful.', size: 54, italic: true}]},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'These two weeks:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Protect one quiet', size: 58}, {t: 'moment a day.', size: 58, italic: true}], underline: true},
			{type: 'gap', h: 30},
			{type: 'lines', lines: [{t: 'Ten minutes,', size: 46, italic: true}, {t: 'just yours.', size: 46, italic: true}]},
		],
	},
	cover: {type: 'card', card: [{t: 'Keep.', size: 56}, {t: 'Simplify.', size: 56}, {t: 'Let go.', size: 56, italic: true}], statement: ['Simpler can be', 'more meaningful.']},
};

export const CH24: ChapterSpec = {
	id: 'Chapter24',
	n: 24,
	season: 'epilogue',
	title: 'Make Room for 2028',
	date: 'Monday, December 27',
	pages: [
		{
			blocks: [
				{type: 'lines', lines: [{t: 'A pause.', size: 66, italic: true}]},
				{type: 'rule'},
				{type: 'lines', lines: [{t: 'The old year isn’t over,', size: 46}, {t: 'the new one', size: 46}, {t: 'hasn’t started yet.', size: 46, italic: true}]},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'LET’S DECLUTTER'},
				{type: 'declutter', items: ['One drawer.', 'Old apps.', 'Guilt commitments.', 'The critic’s lines.'], keep: 'Room for what’s next.'},
			],
		},
		{
			blocks: [
				{type: 'label', text: 'YOUR VISION BOARD, ONE LAST TIME'},
				{type: 'checks', items: ['What came true?', 'What changed?', 'What am I proud of?', 'What do I carry into 2028?'], size: 40},
			],
		},
	],
	challenge: {
		blocks: [
			{type: 'lines', lines: [{t: 'This month:', size: 46, italic: true}]},
			{type: 'lines', lines: [{t: 'Declutter one space.', size: 52}, {t: 'Let go of one habit.', size: 52, italic: true}], underline: true},
			{type: 'gap', h: 40},
			{type: 'lines', lines: [{t: 'Thank you for walking', size: 42, italic: true}, {t: 'through it with me.', size: 42, italic: true}]},
		],
	},
	cover: {type: 'statement', prop: 'box', lines: ['Make room', 'for 2028.']},
};

export const CHAPTERS: ChapterSpec[] = [CH4, CH5, CH6, CH7, CH8, CH9, CH10, CH11, CH12, CH13, CH14, CH15, CH16, CH17, CH18, CH19, CH20, CH21, CH22, CH23, CH24];
