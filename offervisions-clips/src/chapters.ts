// One entry per chapter, straight from "OFFERVISIONS: Speech Clips Plan 2027".
// hook, commentary and keyword are DRAFTS for Lucie to rewrite in her own voice.
// clipStart / clipEnd are seconds inside the uploaded speech file: set them when cutting.
// sample: stand-in caption text, used for previews until a real transcript exists.

export type Look = "A" | "B" | "C" | "D" | "E" | "F";

export type Chapter = {
  id: string; // also the file name: public/speeches/<id>.mp4, public/captions/<id>.json
  chapter: number; // 0 = Intro
  title: string;
  airDate: string; // YYYY-MM-DD, Monday
  speaker: string;
  event: string; // shown as "Speaker, Event Year"
  year: number;
  channel: string; // original channel, credited in the post caption (confirm before posting)
  moment: string;
  look: Look;
  sensitive: boolean;
  hook: string;
  commentary: string;
  keyword: string; // word that gets the Part color when it is spoken
  clipStart: number;
  clipEnd: number;
  // Punch-ins on wide shots: zoom into the live footage (lips stay in sync).
  // at = seconds into the clip; x, y = the point to zoom on (0-1 of the frame).
  // Start and end them on the camera's own cuts.
  zooms?: {
    at: number;
    duration: number;
    scale: number;
    x: number;
    y: number;
  }[];
  // Slides with no speaker on camera: a frozen frame (mouth closed) with a slow
  // push-in. from = seconds in the speech file; run npm run stills to extract it.
  stills?: { at: number; duration: number; from: number; x: number }[];
  // Where the speaker usually stands, 0 = left edge, 1 = right edge.
  focus?: number;
  // Stand-alone reels (not a chapter): series name shown instead of "Chapter N",
  // and their own accent color instead of the Part color.
  series?: string;
  accent?: string;
  // For a stand-alone reel: the chapter whose topic it belongs to (shown on the end card).
  relatedChapter?: number;
  // Reuse another clip's speech file and transcript (id of that clip).
  source?: string;
  // Stock footage under the voice (look F): at = seconds into the clip, file in
  // public/broll/, from = seconds into that file. The voice keeps playing.
  broll?: { at: number; duration: number; file: string; from?: number }[];
  // Source picture shape; most talks are 16:9, older ones 4:3.
  aspect?: number;
  // Stretches (seconds into the clip) where the footage already shows the words,
  // e.g. a slide with the quote: our captions stay off there.
  hideCaptions?: { at: number; duration: number }[];
  sample: string;
};

export const CHAPTERS: Chapter[] = [
  {
    id: "00-intro",
    chapter: 0,
    title: "Welcome to Offervisions",
    airDate: "2027-01-11",
    speaker: "Steve Jobs",
    event: "Stanford",
    year: 2005,
    channel: "Stanford",
    moment: "Connecting the dots: you only see them looking back",
    look: "A",
    sensitive: false,
    hook: "When nothing makes sense yet",
    commentary: "This year, we stop forcing the dots. We start trusting them.",
    keyword: "dots",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "You can't connect the dots looking forward; you can only connect them looking backwards. So you have to trust that the dots will somehow connect in your future.",
  },
  {
    id: "01-letting-go-of-resolutions",
    chapter: 1,
    title: "Letting Go of Resolutions",
    airDate: "2027-01-18",
    speaker: "Adm. William McRaven",
    event: "UT Austin",
    year: 2014,
    channel: "The University of Texas at Austin",
    moment: "Make your bed: one small task starts the day",
    look: "C",
    sensitive: false,
    hook: "Already quit your resolutions?",
    commentary: "Forget the big list. Start with one small thing done well.",
    keyword: "bed",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "If you want to change the world, start off by making your bed. If you make your bed every morning, you will have accomplished the first task of the day.",
  },
  {
    id: "02-your-vision-for-2027",
    chapter: 2,
    title: "Your Vision for 2027",
    airDate: "2027-01-25",
    speaker: "Denzel Washington",
    event: "Dillard University",
    year: 2015,
    channel: "Dillard University",
    moment: "Dreams without goals are just dreams",
    look: "B",
    sensitive: false,
    hook: "A dream is not a plan",
    commentary: "Give your 2027 vision a first step you can take this week.",
    keyword: "goals",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "Dreams without goals are just dreams, and ultimately they fuel disappointment. Goals on the road to achievement cannot be achieved without discipline and consistency.",
  },
  {
    id: "03-the-voice-that-judges-you",
    chapter: 3,
    title: "The Voice That Judges You",
    airDate: "2027-02-08",
    speaker: "Brené Brown",
    event: "TEDxHouston",
    year: 2010,
    channel: "TEDx Talks",
    moment: "Shame and the fear of not being enough",
    look: "A",
    sensitive: false,
    hook: "That voice saying you're not enough",
    commentary: "The voice that judges you is loud. It is not always right.",
    keyword: "enough",
    // Source: official TED download, 720p excerpt starting at 3:42.117 of the talk
    // (ted.com/talks/brene_brown_the_power_of_vulnerability). Times below are in the excerpt.
    clipStart: 65.25,
    clipEnd: 84.25,
    focus: 0.4,
    // The talk shows a slide here: a still of the speaker (mouth closed) instead.
    stills: [{ at: 0, duration: 6.49, from: 33.56, x: 0.31 }],
    sample: "[sample captions] Shame and the fear of not being enough.",
  },
  {
    id: "04-becoming-your-own-best-friend",
    chapter: 4,
    title: "Becoming Your Own Best Friend",
    airDate: "2027-02-22",
    speaker: "Kristin Neff",
    event: "TEDxCentennialParkWomen",
    year: 2013,
    channel: "TEDx Talks",
    moment: "Self-compassion vs self-esteem",
    look: "E",
    sensitive: false,
    hook: "you'd never talk to a friend like that",
    commentary: "talk to yourself the way you'd talk to someone you love.",
    keyword: "compassion",
    clipStart: 0,
    clipEnd: 22,
    sample: "[sample captions] Self-compassion versus self-esteem.",
  },
  {
    id: "05-why-we-stay-quiet",
    chapter: 5,
    title: "Why We Stay Quiet",
    airDate: "2027-03-08",
    speaker: "Emma Watson",
    event: "UN HeForShe",
    year: 2014,
    channel: "United Nations",
    moment: 'Nervous on stage, then "if not me, who?"',
    look: "D",
    sensitive: false,
    hook: "Staying quiet so you don't get it wrong?",
    commentary: "Your voice shakes. Use it anyway.",
    keyword: "who",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "In my nervousness for this speech and in my moments of doubt, I've told myself firmly: if not me, who? If not now, when?",
  },
  {
    id: "06-speaking-your-truth",
    chapter: 6,
    title: "Speaking Your Truth",
    airDate: "2027-03-22",
    speaker: "Oprah Winfrey",
    event: "Golden Globes",
    year: 2018,
    channel: "NBC",
    moment: "Speaking your truth as your most powerful tool",
    look: "C",
    sensitive: false,
    hook: "Still swallowing what you really think?",
    commentary: "Your truth is not too much. Say it.",
    keyword: "truth",
    clipStart: 0,
    clipEnd: 22,
    sample: "Speaking your truth is the most powerful tool we all have.",
  },
  {
    id: "07-running-on-empty",
    chapter: 7,
    title: "Running on Empty",
    airDate: "2027-04-12",
    speaker: "Arianna Huffington",
    event: "TEDWomen",
    year: 2010,
    channel: "TED",
    moment: "Sleep your way to the top",
    look: "D",
    sensitive: false,
    hook: "Proud of how little you sleep?",
    commentary: "Rest is not the reward for the work. It is part of it.",
    keyword: "sleep",
    // Source: official TED stream, npm run fetch-ted -- 07-running-on-empty https://www.ted.com/talks/arianna_huffington_how_to_succeed_get_more_sleep
    clipStart: 56.5,
    clipEnd: 82.5,
    focus: 0.5,
    // Punch-ins on wide shots, timed to the camera cuts (live footage, in sync).
    zooms: [
      { at: 10.07, duration: 11.88, scale: 1.5, x: 0.5, y: 0.35 },
      { at: 21.95, duration: 4.1, scale: 1.25, x: 0.48, y: 0.35 },
    ],
    sample: "[sample captions] Sleep your way to the top.",
  },
  {
    id: "08-the-art-of-rest",
    chapter: 8,
    title: "The Art of Rest",
    airDate: "2027-04-26",
    speaker: "Pico Iyer",
    event: "TEDGlobal",
    year: 2014,
    channel: "TED",
    moment: "The art of stillness: going nowhere",
    look: "E",
    sensitive: false,
    hook: "when did you last do nothing at all",
    commentary: "going nowhere might be the trip you need most.",
    keyword: "still",
    // Source: official TED stream, npm run fetch-ted -- 08-the-art-of-rest https://www.ted.com/talks/pico_iyer_the_art_of_stillness
    clipStart: 881.9,
    clipEnd: 900.45,
    focus: 0.45,
    // Whisper heard a stray "a wonderful" over the last syllable.
    hideCaptions: [{ at: 18.05, duration: 1 }],
    // Punch-ins on wide shots, timed to the camera cuts (live footage, in sync).
    zooms: [{ at: 13.33, duration: 5.3, scale: 2.0, x: 0.25, y: 0.45 }],
    sample: "[sample captions] The art of stillness, going nowhere.",
  },
  {
    id: "09-behind-im-fine",
    chapter: 9,
    title: "Behind “I'm Fine”",
    airDate: "2027-05-10",
    speaker: "Kevin Breel",
    event: "TEDxKids@Ambleside",
    year: 2013,
    channel: "TEDx Talks",
    moment: "Smiling outside, struggling inside",
    look: "A",
    sensitive: true,
    hook: "“I'm fine”",
    commentary: "You don't have to be fine to be worth talking to.",
    keyword: "depression",
    // Source: official TED stream, npm run fetch-ted -- 09-behind-im-fine https://www.ted.com/talks/kevin_breel_confessions_of_a_depressed_comic
    clipStart: 46.0,
    clipEnd: 67.3,
    focus: 0.5,
    sample: "[sample captions] Smiling on the outside, struggling inside.",
  },
  {
    id: "10-brave-enough-to-ask",
    chapter: 10,
    title: "Brave Enough to Ask",
    airDate: "2027-05-24",
    speaker: "Amanda Palmer",
    event: "TED",
    year: 2013,
    channel: "TED",
    moment: "The art of asking",
    look: "B",
    sensitive: true,
    hook: "Why is asking for help so hard?",
    commentary: "Asking is not weakness. It is trust.",
    keyword: "ask",
    // Source: official TED stream, npm run fetch-ted -- 10-brave-enough-to-ask https://www.ted.com/talks/amanda_palmer_the_art_of_asking
    clipStart: 556.3,
    clipEnd: 585.55,
    focus: 0.6,
    // Punch-ins on wide shots, timed to the camera cuts (live footage, in sync).
    zooms: [
      { at: 14.6, duration: 4.13, scale: 2.4, x: 0.61, y: 0.6 },
      { at: 24.41, duration: 4.9, scale: 2.0, x: 0.6, y: 0.5 },
    ],
    sample: "[sample captions] The art of asking.",
  },
  {
    id: "11-when-chapters-close",
    chapter: 11,
    title: "When Chapters Close",
    airDate: "2027-06-14",
    speaker: "Randy Pausch",
    event: "Carnegie Mellon",
    year: 2007,
    channel: "Carnegie Mellon University",
    moment: "Brick walls show how badly you want it",
    look: "A",
    sensitive: false,
    hook: "When a door closes for good",
    commentary: "Some walls are not a stop sign. They are a question.",
    keyword: "walls",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "The brick walls are there for a reason. The brick walls are not there to keep us out. The brick walls are there to give us a chance to show how badly we want something.",
  },
  {
    id: "12-beginning-again",
    chapter: 12,
    title: "Beginning Again",
    airDate: "2027-06-28",
    speaker: "J.K. Rowling",
    event: "Harvard",
    year: 2008,
    channel: "Harvard University",
    moment: "Rock bottom became a foundation",
    look: "D",
    sensitive: false,
    hook: "Starting over from zero?",
    commentary: "The floor you hit can be the ground you build on.",
    keyword: "foundation",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "And so rock bottom became the solid foundation on which I rebuilt my life.",
  },
  {
    id: "13-the-comparison-trap",
    chapter: 13,
    title: "The Comparison Trap",
    airDate: "2027-07-12",
    speaker: "Simon Sinek",
    event: "Inside Quest",
    year: 2016,
    channel: "Inside Quest",
    moment: "Phones, likes and the dopamine of social media",
    look: "C",
    sensitive: false,
    hook: "Scrolling and feeling worse?",
    commentary: "Their highlight reel is not your behind the scenes.",
    keyword: "dopamine",
    clipStart: 0,
    clipEnd: 22,
    sample: "[sample captions] Phones, likes and the dopamine of social media.",
  },
  {
    id: "14-living-unfiltered",
    chapter: 14,
    title: "Living Unfiltered",
    airDate: "2027-07-26",
    speaker: "Chadwick Boseman",
    event: "Howard University",
    year: 2018,
    channel: "Howard University",
    moment: "Purpose over the path others expect",
    look: "B",
    sensitive: false,
    hook: "Living the life they picked for you?",
    commentary: "Your path doesn't need anyone's approval to be real.",
    keyword: "purpose",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "Purpose crosses disciplines. Purpose is an essential element of you.",
  },
  {
    id: "15-lost-in-overthinking",
    chapter: 15,
    title: "Lost in Overthinking",
    airDate: "2027-08-09",
    speaker: "Tim Urban",
    event: "TED",
    year: 2016,
    channel: "TED",
    moment: "The panic monster and the instant gratification monkey",
    look: "B",
    sensitive: false,
    hook: "Thinking about it instead of doing it?",
    commentary: "You don't need the whole plan. You need the next move.",
    keyword: "procrastinating",
    // Source: official TED stream, npm run fetch-ted -- 15-lost-in-overthinking https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator
    clipStart: 773.25,
    clipEnd: 799.45,
    focus: 0.5,
    // Punch-ins on wide shots, timed to the camera cuts (live footage, in sync).
    zooms: [
      { at: 7.86, duration: 5.05, scale: 2.4, x: 0.36, y: 0.62 },
      { at: 18.33, duration: 7.9, scale: 2.0, x: 0.77, y: 0.55 },
    ],
    sample:
      "[sample captions] The panic monster and the instant gratification monkey.",
  },
  {
    id: "16-listening-within",
    chapter: 16,
    title: "Listening Within",
    airDate: "2027-08-23",
    speaker: "Oprah Winfrey",
    event: "Stanford",
    year: 2008,
    channel: "Stanford",
    moment: "Feelings as your inner GPS",
    look: "E",
    sensitive: false,
    hook: "you already know. you're just not listening.",
    commentary: "your feelings are not noise. they're directions.",
    keyword: "gps",
    clipStart: 0,
    clipEnd: 22,
    sample: "[sample captions] Feelings as your inner GPS.",
  },
  {
    id: "17-lonely-in-a-crowd",
    chapter: 17,
    title: "Lonely in a Crowd",
    airDate: "2027-09-13",
    speaker: "Robert Waldinger",
    event: "TEDxBeaconStreet",
    year: 2015,
    channel: "TEDx Talks",
    moment: "Good relationships keep us happier",
    look: "D",
    sensitive: true,
    hook: "Surrounded by people and still alone?",
    commentary: "One real connection is worth a hundred followers.",
    keyword: "lonely",
    // Source: official TED stream, npm run fetch-ted -- 17-lonely-in-a-crowd https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness
    clipStart: 417.0,
    clipEnd: 445.95,
    focus: 0.5,
    // Punch-ins on wide shots, timed to the camera cuts (live footage, in sync).
    zooms: [{ at: 24.69, duration: 4.3, scale: 2.0, x: 0.2, y: 0.6 }],
    sample: "Good relationships keep us happier and healthier.",
  },
  {
    id: "18-building-your-circle",
    chapter: 18,
    title: "Building Your Circle",
    airDate: "2027-09-27",
    speaker: "Adm. William McRaven",
    event: "UT Austin",
    year: 2014,
    channel: "The University of Texas at Austin",
    moment: "Find someone to help you paddle",
    look: "C",
    sensitive: false,
    hook: "Trying to do it all alone?",
    commentary: "Find the people who paddle with you.",
    keyword: "paddle",
    clipStart: 0,
    clipEnd: 22,
    sample: "If you want to change the world, find someone to help you paddle.",
  },
  {
    id: "19-what-fear-is-telling-you",
    chapter: 19,
    title: "What Fear Is Telling You",
    airDate: "2027-10-11",
    speaker: "Jim Carrey",
    event: "Maharishi University",
    year: 2014,
    channel: "Maharishi International University",
    moment: "His father's safe choice still failed",
    look: "A",
    sensitive: true,
    hook: "Playing it safe to avoid failing?",
    commentary: "Safe can fail too. So choose what you love.",
    keyword: "love",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "You can fail at what you don't want, so you might as well take a chance on doing what you love.",
  },
  {
    id: "20-one-brave-step",
    chapter: 20,
    title: "One Brave Step",
    airDate: "2027-10-25",
    speaker: "Denzel Washington",
    event: "UPenn",
    year: 2011,
    channel: "University of Pennsylvania",
    moment: "Fall forward",
    look: "B",
    sensitive: false,
    hook: "Scared to fall?",
    commentary: "If you're going to fall, fall forward.",
    keyword: "forward",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "Fall forward. Every failed experiment is one step closer to success.",
  },
  {
    id: "21-running-low-in-a-season-of-giving",
    chapter: 21,
    title: "Running Low in a Season of Giving",
    airDate: "2027-11-08",
    speaker: "Shonda Rhimes",
    event: "TED",
    year: 2016,
    channel: "TED",
    moment: "Saying yes to play when work takes everything",
    look: "D",
    sensitive: true,
    hook: "Giving everyone everything but you?",
    commentary: "Saying yes to play is saying yes to yourself.",
    keyword: "play",
    // Source: official TED stream, npm run fetch-ted -- 21-running-low-in-a-season-of-giving https://www.ted.com/talks/shonda_rhimes_my_year_of_saying_yes_to_everything
    clipStart: 640.0,
    clipEnd: 663.0,
    focus: 0.45,
    // Punch-ins on wide shots, timed to the camera cuts (live footage, in sync).
    zooms: [{ at: 8.06, duration: 10.31, scale: 2.2, x: 0.58, y: 0.5 }],
    sample: "[sample captions] Saying yes to play when work takes everything.",
  },
  {
    id: "22-the-gift-of-gratitude",
    chapter: 22,
    title: "The Gift of Gratitude",
    airDate: "2027-11-22",
    speaker: "Brother David Steindl-Rast",
    event: "TEDGlobal",
    year: 2013,
    channel: "TED",
    moment: "Grateful people are happy, not the other way round",
    look: "E",
    sensitive: false,
    hook: "waiting to be happy before you feel grateful?",
    commentary: "gratitude first. the happiness follows.",
    keyword: "grateful",
    // Source: official TED stream, npm run fetch-ted -- 22-the-gift-of-gratitude https://www.ted.com/talks/david_steindl_rast_want_to_be_happy_be_grateful
    clipStart: 98.35,
    clipEnd: 125.95,
    focus: 0.5,
    // Punch-ins on wide shots, timed to the camera cuts (live footage, in sync).
    zooms: [
      { at: 0, duration: 3.41, scale: 1.8, x: 0.6, y: 0.5 },
      // Re-aim the crop per camera shot: close-ups, then the medium shot.
      { at: 11.33, duration: 9.48, scale: 1, x: 0.55, y: 0.5 },
      { at: 20.81, duration: 7, scale: 1, x: 0.33, y: 0.5 },
    ],
    sample:
      "It is not happiness that makes us grateful. It is gratefulness that makes us happy.",
  },
  {
    id: "23-the-holiday-overload",
    chapter: 23,
    title: "The Holiday Overload",
    airDate: "2027-12-13",
    speaker: "Greg McKeown",
    event: "Talks at Google",
    year: 2014,
    channel: "Talks at Google",
    moment: "Essentialism: less, but better",
    look: "D",
    sensitive: false,
    hook: "Saying yes to everything this December?",
    commentary: "Do less this season. Do it with your whole heart.",
    keyword: "better",
    clipStart: 0,
    clipEnd: 22,
    sample: "[sample captions] Essentialism. Less, but better.",
  },
  {
    id: "24-make-room-for-2028",
    chapter: 24,
    title: "Make Room for 2028",
    airDate: "2027-12-27",
    speaker: "Matthew McConaughey",
    event: "Oscars",
    year: 2014,
    channel: "Academy Awards (confirm clip rights)",
    moment: "His hero is himself 10 years from now",
    look: "C",
    sensitive: false,
    hook: "Who are you chasing?",
    commentary: "Make room for who you're becoming.",
    keyword: "hero",
    clipStart: 0,
    clipEnd: 22,
    sample:
      "My hero is always ten years away. I'm never going to be my hero, but that's fine with me because that keeps me with somebody to keep on chasing.",
  },
];

export const credit = (c: Chapter) => `${c.speaker}, ${c.event} ${c.year}`;
