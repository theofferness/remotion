import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';

/**
 * The supplied OFFERVISIONS logo, never redrawn: the white or black file, chosen by background.
 * `reveal` 0–1 wipes it in left → right (the direction of the wave). Proportions are locked.
 */
export const RATIO = 388 / 543;

export const BrandLogo: React.FC<{readonly variant: 'white' | 'black'; readonly width: number; readonly reveal?: number; readonly opacity?: number; readonly style?: React.CSSProperties}> = ({
	variant,
	width,
	reveal = 1,
	opacity = 1,
	style,
}) => (
	<div style={{width, height: width * RATIO, position: 'relative', opacity, clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)`, ...style}}>
		<Img src={staticFile(`brand/offervisions-logo-${variant}.png`)} style={{width: '100%', height: '100%', display: 'block'}} />
	</div>
);

/**
 * The logo's own story, as in the opening: the hand rises, offering, and the O lifts out of it into its place.
 * Uses the supplied artwork split along its own gap (public/brand/parts). No glow. `at` = start frame.
 */
export const OfferingLogo: React.FC<{readonly variant: 'white' | 'black'; readonly width: number; readonly at: number}> = ({variant, width, at}) => {
	const f = useCurrentFrame();
	const k = width / 190; // motion was designed at 190 px wide
	const hand = interpolate(f, [at, at + 44], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});
	const handIn = interpolate(f, [at, at + 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.25, 1, 0.5, 1)});
	const o = interpolate(f, [at + 20, at + 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.35, 1)});
	const oIn = interpolate(f, [at + 20, at + 46], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.25, 1, 0.5, 1)});
	return (
		<div style={{width, height: width * RATIO, position: 'relative'}}>
			<Img
				src={staticFile(`brand/parts/logo-${variant}-hand.png`)}
				style={{position: 'absolute', inset: 0, width: '100%', opacity: handIn, transformOrigin: '8% 90%', transform: `translateY(${(1 - hand) * 46 * k}px) rotate(${(1 - hand) * -6}deg)`, filter: `blur(${(1 - handIn) * 3 * k}px)`}}
			/>
			<Img
				src={staticFile(`brand/parts/logo-${variant}-o.png`)}
				style={{position: 'absolute', inset: 0, width: '100%', opacity: oIn, transformOrigin: '58.9% 40%', transform: `translate(${(1 - o) * -4 * k}px, ${(1 - o) * 30 * k}px) scale(${0.74 + 0.26 * o})`, filter: `blur(${(1 - oIn) * 4 * k}px)`}}
			/>
		</div>
	);
};
