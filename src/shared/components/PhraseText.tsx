import { Fragment } from 'react';

/**
 * Renders text so lines wrap ONLY at the spaces between phrases.
 * Thai is written without spaces between words, and the browser's Thai dictionary splits
 * borrowed words in odd places ("มาส|คอต", "โปรเจ|กต์"). Each space-separated phrase becomes
 * an unbreakable span, so a phrase always stays whole. Works for English too (word = phrase).
 */
export const PhraseText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\s+)/).map((part, i) =>
      /^\s+$/.test(part) ? (
        <Fragment key={i}> </Fragment>
      ) : (
        <span key={i} className="phrase">{part}</span>
      ),
    )}
  </>
);
