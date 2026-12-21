import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SANS} from '../editorial/fonts';

/**
 * Intro carousel slides 04 and 12 with the broadcast time changed to 1 PM: the original slide with the old
 * time line removed, and the new line set in the same type, size and position.
 */

const SERIF_T = '"Liberation Serif", "Times New Roman", Times, serif';

export const IntroOnAirFix: React.FC = () => (
	<AbsoluteFill style={{background: '#181818'}}>
		<Img src={staticFile('carousel/intro-04-bg.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1350}} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 452, textAlign: 'center', fontFamily: SERIF_T, fontSize: 116, lineHeight: 1.2, color: '#f6f1e8'}}>Mondays, 1 PM</div>
	</AbsoluteFill>
);

export const IntroLastFix: React.FC = () => (
	<AbsoluteFill style={{background: '#181818'}}>
		<Img src={staticFile('carousel/intro-12-bg.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1350}} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 1129, textAlign: 'center', fontFamily: SANS, fontSize: 23.5, lineHeight: 1, fontWeight: 500, letterSpacing: "0.2em", paddingLeft: "0.2em", color: '#f3eee6'}}>
			MONDAYS 1 PM&nbsp;&nbsp;·&nbsp;&nbsp;BIG BANG RADIO
		</div>
	</AbsoluteFill>
);
