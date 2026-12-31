import type { ReactNode } from "react";

const HANGUL = /([\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]+)/g;
const HAS_HANGUL = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/;

// Marks the Korean in a mixed string with lang="ko". Without it a screen reader
// reads Hangul with English rules (or skips it); with it, it switches to a
// Korean voice for just those characters.
export function withKo(text: string): ReactNode {
  if (!HAS_HANGUL.test(text)) return text;
  return text.split(HANGUL).map((part, i) =>
    HAS_HANGUL.test(part) ? (
      <span key={i} lang="ko">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
