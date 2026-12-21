import React from 'react';
import {CAROUSELS} from './decks';
import {FONT_THEMES, FontCtx} from './kit';

/** One carousel slide rendered with a chosen font pairing (for comparing options). */
export const FontPreview: React.FC<{theme: string; deck: string; id: string}> = ({theme, deck, id}) => {
	const slide = CAROUSELS[deck].find((s) => s.id === id)!;
	const C = slide.C;
	return (
		<FontCtx.Provider value={FONT_THEMES[theme]}>
			<C />
		</FontCtx.Provider>
	);
};
