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
const QY = 944;
const QS = 48;
const QL = 1.25;
const CY = 1274;
const QUOTE = '"Liberation Serif", "Times New Roman", Times, serif';


export const IntroBookPhotoSlide: React.FC = () => (
	<AbsoluteFill style={{background: '#181818'}}>
		{/* the original slide's own background (stars and glow), with the line drawing removed and the book photo in its place */}
		<Img src={staticFile('carousel/intro-02-bg.png')} style={{position: 'absolute', inset: 0, width: W, height: H}} />
		{/* printed on the pages */}
		<Img src={staticFile('brand/offervisions-logo-black.png')} style={{position: 'absolute', left: 540 - 108, top: 342, width: 216, opacity: 0.92, mixBlendMode: 'multiply'}} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 552, textAlign: 'center', fontFamily: SANS, fontSize: 30, lineHeight: 1, fontWeight: 400, letterSpacing: '0.3em', paddingLeft: '0.3em', color: '#1d1b18', opacity: 0.9, mixBlendMode: 'multiply'}}>
			OFFERVISIONS
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: 607, textAlign: 'center', fontFamily: SANS, fontSize: 17.5, lineHeight: 1, fontWeight: 500, letterSpacing: '0.3em', paddingLeft: '0.3em', color: '#2b2824', opacity: 0.88, mixBlendMode: 'multiply'}}>
			A SELF-DEVELOPMENT PODCAST
		</div>
		{/* the connecting horizon line: same height and colour as slides 03 and 04 */}
		<div style={{position: 'absolute', left: 0, right: 0, top: 859, height: 2, background: 'rgb(213,208,202)'}} />
		<div style={{position: 'absolute', left: 0, right: 0, top: QY, textAlign: 'center', fontFamily: QUOTE, fontStyle: 'italic', fontSize: QS, lineHeight: QL, color: '#e8e2d7'}}>
			Opening up to yourself, to others,
			<br />
			and to everything life has to offer.
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: CY, textAlign: 'center', fontFamily: SANS, fontSize: 20, lineHeight: 1, letterSpacing: '0.2em', paddingLeft: '0.2em', color: '#8a8780'}}>
			02&nbsp;&nbsp;/&nbsp;&nbsp;12
		</div>
	</AbsoluteFill>
);
