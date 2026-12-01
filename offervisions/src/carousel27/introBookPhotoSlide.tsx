import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SANS} from '../editorial/fonts';

/**
 * Intro carousel, slide 02, photo version: Lucia's AI-generated open book (logo/text removed from its pages,
 * watermark removed, upscaled) with the real logo and crisp type printed back on, over a clean dark field.
 * Layout follows her image (921×1152) scaled to 1080×1350.
 */

const W = 1080;
const H = 1350;
const K = 1080 / 921;
const QUOTE = '"Liberation Serif", "Times New Roman", Times, serif';

const STARS = Array.from({length: 40}, (_, i) => {
	const r = (k: number) => {
		const x = Math.sin(i * 91.7 + k * 271.3) * 43758.5453;
		return x - Math.floor(x);
	};
	return {x: r(1) * W, y: r(2) * H, s: 1 + r(3) * 1.6, o: 0.1 + r(4) * 0.25};
});

export const IntroBookPhotoSlide: React.FC = () => (
	<AbsoluteFill style={{background: 'radial-gradient(85% 65% at 50% 32%, #1e1e1e 0%, #191919 55%, #141414 100%)'}}>
		{STARS.filter((s) => !(s.y > 160 && s.y < 790 && s.x > 60 && s.x < 1020)).map((s, i) => (
			<div key={i} style={{position: 'absolute', left: s.x, top: s.y, width: s.s, height: s.s, borderRadius: '50%', background: '#fff', opacity: s.o}} />
		))}
		<Img src={staticFile('carousel/intro-book-photo.png')} style={{position: 'absolute', left: 56 * K, top: 146 * K, width: 810 * K, height: 518 * K}} />
		{/* printed on the pages */}
		<Img src={staticFile('brand/offervisions-logo-black.png')} style={{position: 'absolute', left: 540 - 108, top: 342, width: 216, opacity: 0.92, mixBlendMode: 'multiply'}} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 552, textAlign: 'center', fontFamily: SANS, fontSize: 30, lineHeight: 1, fontWeight: 400, letterSpacing: '0.3em', paddingLeft: '0.3em', color: '#1d1b18', opacity: 0.9, mixBlendMode: 'multiply'}}>
			OFFERVISIONS
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: 607, textAlign: 'center', fontFamily: SANS, fontSize: 17.5, lineHeight: 1, fontWeight: 500, letterSpacing: '0.3em', paddingLeft: '0.3em', color: '#2b2824', opacity: 0.88, mixBlendMode: 'multiply'}}>
			A SELF-DEVELOPMENT PODCAST
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: 858, height: 2, background: '#cfcac0', opacity: 0.8}} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 946, textAlign: 'center', fontFamily: QUOTE, fontStyle: 'italic', fontSize: 47, lineHeight: 1.28, color: '#e6e0d4'}}>
			Opening up to yourself, to others,
			<br />
			and to everything life has to offer.
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: 1270, textAlign: 'center', fontFamily: SANS, fontSize: 20, letterSpacing: '0.3em', color: '#86837c'}}>
			02&nbsp;&nbsp;/&nbsp;&nbsp;12
		</div>
	</AbsoluteFill>
);
