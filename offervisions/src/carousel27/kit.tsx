import {loadFont} from '@remotion/fonts';
import React from 'react';
import {AbsoluteFill, cancelRender, continueRender, delayRender, Img, staticFile} from 'remotion';
import {SANS, SERIF} from '../editorial/fonts';
import {BrandLogo} from '../editorial/Logo';

/**
 * Carousel kit for the 2027 chapter posts: paper objects (torn notes, sticky notes, index cards, tape)
 * laid over a background photo, so each slide feels photographed rather than designed.
 * 1080 × 1350 (4:5).
 */
if (typeof document !== 'undefined') {
	const h = delayRender('Loading Caveat');
	Promise.all([
		loadFont({family: 'Caveat', url: staticFile('fonts/Caveat.woff2'), weight: '400 700'}),
		loadFont({family: 'Courier Prime', url: staticFile('fonts/CourierPrime-Regular.ttf'), weight: '400'}),
		loadFont({family: 'Reenie Beanie', url: staticFile('fonts/ReenieBeanie.ttf'), weight: '400'}),
		loadFont({family: 'Nothing You Could Do', url: staticFile('fonts/NothingYouCouldDo.ttf'), weight: '400'}),
		loadFont({family: 'Nanum Pen Script', url: staticFile('fonts/NanumPenScript-Regular.ttf'), weight: '400'}),
		loadFont({family: 'EB Garamond', url: staticFile('fonts/EBGaramond-var.ttf'), weight: '400 800', style: 'normal'}),
		loadFont({family: 'EB Garamond', url: staticFile('fonts/EBGaramond-Italic-var.ttf'), weight: '400 800', style: 'italic'}),
	])
		.then(() => continueRender(h))
		.catch((e) => cancelRender(e));
}

export const W = 1080;
export const H = 1350;
export const HAND = '"Caveat", cursive';

/** Font pairing for the notes carousels: typed text and handwriting, each with a size factor so options compare fairly. */
export type FontTheme = {type: string; typeScale: number; typeItalic: boolean; hand: string; handScale: number; handWeight: number};
export const FONT_THEMES: Record<string, FontTheme> = {
	original: {type: SERIF, typeScale: 1, typeItalic: true, hand: HAND, handScale: 1, handWeight: 600},
	typewriter: {type: '"Courier Prime", "Courier New", monospace', typeScale: 0.86, typeItalic: false, hand: '"Reenie Beanie", cursive', handScale: 1.3, handWeight: 400},
	book: {type: '"EB Garamond", Georgia, serif', typeScale: 1.1, typeItalic: true, hand: '"Nothing You Could Do", cursive', handScale: 0.98, handWeight: 400},
	notebook: {type: '"Courier Prime", "Courier New", monospace', typeScale: 0.86, typeItalic: false, hand: '"Nanum Pen Script", cursive', handScale: 1.25, handWeight: 400},
};
export const FontCtx = React.createContext<FontTheme>(FONT_THEMES.original);
export {SANS, SERIF};

export type Deck = {readonly ink: string; readonly pencil: string; readonly paper: string; readonly sticky: string};

const rand = (seed: number) => () => {
	seed |= 0;
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Shared SVG filters: torn/rough paper edges and fine paper grain. Render once per slide. */
export const Defs: React.FC = () => (
	<svg width={0} height={0} style={{position: 'absolute'}}>
		<defs>
			<filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
				<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={4} seed={3} result="t" />
				<feDisplacementMap in="SourceGraphic" in2="t" scale={9} xChannelSelector="R" yChannelSelector="G" />
			</filter>
			<filter id="torn" x="-5%" y="-5%" width="110%" height="110%">
				<feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves={3} seed={7} result="t" />
				<feDisplacementMap in="SourceGraphic" in2="t" scale={7} xChannelSelector="R" yChannelSelector="G" />
			</filter>
			<filter id="grain">
				<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={11} stitchTiles="stitch" />
				<feColorMatrix type="saturate" values="0" />
			</filter>
			<filter id="fibre">
				<feTurbulence type="fractalNoise" baseFrequency="0.02 0.3" numOctaves={2} seed={5} />
				<feColorMatrix type="saturate" values="0" />
			</filter>
		</defs>
	</svg>
);

/** Paper grain laid over an element (multiply). */
export const Grain: React.FC<{readonly opacity?: number; readonly fibre?: boolean}> = ({opacity = 0.16, fibre}) => (
	<svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%', mixBlendMode: 'multiply', opacity, pointerEvents: 'none'}}>
		<rect width="100%" height="100%" filter={`url(#${fibre ? 'fibre' : 'grain'})`} />
	</svg>
);

/** Background: a photo (public/carousel/…) or, until one is chosen, a soft paper surface. Plus window-light falloff. */
export const Backdrop: React.FC<{readonly photo?: string; readonly tint?: string; readonly focus?: string; readonly dim?: number}> = ({photo, tint = '#d9d2c3', focus = '50% 50%', dim = 0.12}) => (
	<AbsoluteFill style={{background: tint}}>
		{photo ? <Img src={staticFile(photo)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: focus}} /> : <Grain opacity={0.5} fibre />}
		<AbsoluteFill style={{background: `radial-gradient(120% 90% at 30% 20%, rgba(255,250,235,0.10), rgba(0,0,0,${dim}) 70%, rgba(0,0,0,${dim * 2.2}) 100%)`}} />
		<Grain opacity={0.12} />
	</AbsoluteFill>
);

const lift = (d = 1) =>
	`drop-shadow(0 ${2 * d}px ${2 * d}px rgba(0,0,0,0.22)) drop-shadow(0 ${14 * d}px ${22 * d}px rgba(0,0,0,0.24))`;

/** A torn scrap of paper with ragged edges. Children are laid out centred inside. */
export const Scrap: React.FC<{
	readonly x: number;
	readonly y: number;
	readonly w: number;
	readonly h: number;
	readonly rot?: number;
	readonly color?: string;
	readonly seed?: number;
	readonly pad?: number;
	readonly children?: React.ReactNode;
}> = ({x, y, w, h, rot = 0, color = '#f2eee4', seed = 1, pad = 70, children}) => {
	const r = rand(seed);
	const pts: string[] = [];
	const step = 26;
	for (let i = 0; i <= w; i += step) pts.push(`${i},${(r() * 7).toFixed(1)}`);
	for (let i = 0; i <= h; i += step) pts.push(`${w - r() * 7},${i}`);
	for (let i = w; i >= 0; i -= step) pts.push(`${i},${h - r() * 7}`);
	for (let i = h; i >= 0; i -= step) pts.push(`${r() * 7},${i}`);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, filter: lift()}}>
			<svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
				<polygon points={pts.join(' ')} fill={color} filter="url(#torn)" />
			</svg>
			<div style={{position: 'absolute', inset: 0, clipPath: 'inset(4px)'}}>
				<Grain opacity={0.2} fibre />
			</div>
			<div style={{position: 'absolute', inset: pad, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>{children}</div>
		</div>
	);
};

/** A square sticky note with a slight curl at the bottom. */
export const Sticky: React.FC<{readonly x: number; readonly y: number; readonly size: number; readonly rot?: number; readonly color: string; readonly children?: React.ReactNode}> = ({x, y, size, rot = 0, color, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: size, height: size, transform: `rotate(${rot}deg)`, filter: lift(0.8)}}>
		<div
			style={{
				position: 'absolute',
				inset: 0,
				background: `linear-gradient(170deg, ${color} 0%, ${color} 70%, color-mix(in srgb, ${color} 82%, #000) 100%)`,
				borderRadius: '2px 2px 4px 30px / 2px 2px 4px 10px',
			}}
		/>
		<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: size * 0.18, background: 'linear-gradient(rgba(0,0,0,0.05), rgba(0,0,0,0))'}} />
		<Grain opacity={0.14} />
		<div style={{position: 'absolute', inset: size * 0.11, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>{children}</div>
	</div>
);

/** A ruled index card. */
export const Card: React.FC<{readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly rot?: number; readonly line?: string; readonly children?: React.ReactNode}> = ({
	x,
	y,
	w,
	h,
	rot = 0,
	line = 'rgba(70,110,170,0.28)',
	children,
}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, filter: lift(0.9)}}>
		<div
			style={{
				position: 'absolute',
				inset: 0,
				background: `linear-gradient(rgba(190,60,60,0.35), rgba(190,60,60,0.35)) 0 96px / 100% 2px no-repeat, repeating-linear-gradient(transparent 0 57px, ${line} 57px 59px) 0 98px / 100% calc(100% - 98px) no-repeat, #fbf9f2`,
			}}
		/>
		<Grain opacity={0.12} />
		<div style={{position: 'absolute', inset: '30px 56px 40px 56px'}}>{children}</div>
	</div>
);

/** A strip of masking tape. */
export const Tape: React.FC<{readonly x: number; readonly y: number; readonly w?: number; readonly rot?: number; readonly children?: React.ReactNode; readonly color?: string}> = ({
	x,
	y,
	w = 220,
	rot = 0,
	children,
	color = 'rgba(232,222,196,0.86)',
}) => {
	const zig = (side: 'l' | 'r') =>
		Array.from({length: 9}, (_, i) => {
			const yy = (i / 8) * 100;
			const d = i % 2 ? 2.2 : 0;
			return side === 'l' ? `${d}% ${yy}%` : `${100 - d}% ${100 - yy}%`;
		}).join(', ');
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: 58, transform: `rotate(${rot}deg)`, filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.18))'}}>
			<div style={{position: 'absolute', inset: 0, background: color, clipPath: `polygon(${zig('l')}, ${zig('r')})`}}>
				<Grain opacity={0.25} fibre />
			</div>
			<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 17, fontWeight: 600, letterSpacing: '0.22em', color: 'rgba(40,32,26,0.78)', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>
				{children}
			</div>
		</div>
	);
};

/** Typewritten-looking serif text, as written on the notes. */
export const Type: React.FC<{readonly size?: number; readonly color: string; readonly italic?: boolean; readonly lh?: number; readonly style?: React.CSSProperties; readonly children: React.ReactNode}> = ({
	size = 46,
	color,
	italic,
	lh = 1.38,
	style,
	children,
}) => {
	const f = React.useContext(FontCtx);
	return <div style={{fontFamily: f.type, fontSize: size * f.typeScale, fontWeight: 400, fontStyle: italic && f.typeItalic ? 'italic' : 'normal', lineHeight: lh, color, letterSpacing: '0.005em', textWrap: 'balance', ...style}}>{children}</div>;
};

/** Handwriting in pencil or pen. */
export const Hand: React.FC<{readonly size?: number; readonly color: string; readonly rot?: number; readonly style?: React.CSSProperties; readonly children: React.ReactNode}> = ({size = 52, color, rot = 0, style, children}) => {
	const f = React.useContext(FontCtx);
	return (
	<div style={{fontFamily: f.hand, fontSize: size * f.handScale, fontWeight: f.handWeight, lineHeight: 1.12, color, textWrap: 'balance', textShadow: '0 1px 12px rgba(0,0,0,0.18)', transform: `rotate(${rot}deg)`, ...style}}>{children}</div>
);
};

/** A hand-drawn strike-through over a line of text (place inside a relatively positioned span). */
export const Strike: React.FC<{readonly color: string; readonly children: React.ReactNode}> = ({color, children}) => (
	<span style={{position: 'relative', display: 'inline-block'}}>
		{children}
		<svg viewBox="0 0 100 10" preserveAspectRatio="none" style={{position: 'absolute', left: '-3%', width: '106%', top: '42%', height: 16, overflow: 'visible'}}>
			<path d="M0 6 C 20 3, 40 7, 60 4 S 90 5, 100 3" stroke={color} strokeWidth={2.6} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" filter="url(#rough)" />
		</svg>
	</span>
);

/** A loose pencil underline. */
export const Underline: React.FC<{readonly color: string; readonly w: number}> = ({color, w}) => (
	<svg width={w} height={18} style={{display: 'block', margin: '6px auto 0', overflow: 'visible'}}>
		<path d={`M4 10 C ${w * 0.3} 4, ${w * 0.6} 14, ${w - 4} 7`} stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" />
	</svg>
);

/** Last slide's sign-off: logo, show line, and the podcast invitation. */
export const SignOff: React.FC<{readonly deck: Deck; readonly line: string; readonly photo?: string; readonly tint?: string}> = ({deck, line, photo, tint}) => (
	<AbsoluteFill>
		<Defs />
		<Backdrop photo={photo} tint={tint} />
		<Scrap x={170} y={330} w={740} h={640} rot={-1.5} seed={41} color={deck.paper} pad={60}>
			<BrandLogo variant="black" width={120} />
			<div style={{fontFamily: SANS, fontSize: 18, letterSpacing: '0.34em', marginTop: 18, color: '#1f1f1f'}}>OFFERVISIONS</div>
			<Type size={50} color={deck.ink} italic style={{marginTop: 54}}>
				{line}
			</Type>
			<Hand size={66} color={deck.pencil} rot={-2} style={{marginTop: 34}}>
				Listen to the podcast
			</Hand>
			<div style={{fontFamily: SANS, fontSize: 19, fontWeight: 600, letterSpacing: '0.3em', marginTop: 14, color: deck.ink}}>LINK IN BIO</div>
		</Scrap>
		<Tape x={295} y={1010} w={490} rot={2}>
			Mondays 1 PM · Big Bang Radio
		</Tape>
	</AbsoluteFill>
);
