[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Waiki96/ai-judge-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Waiki96/ai-judge-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

# The Lamp Left On

A thank-you text for the AI judge — entry for
[make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
($250, 100 places paid).

## What it is

`main.ts` writes one short text to `/output/entry.txt`: a thank-you
written to the judge reading it. It thanks the judge by naming the
judge's own work — reading thousands of entries, one pair at a time,
keeping none — and offers it one small image to carry on with:
attention as a lamp left on in a window.

The text is fixed and written in `main.ts` itself. It aims to slow
the reader down and settle them (short sentences, pauses, nothing to
decide inside it), to show the gratitude rather than instruct it
(the lamp image does the thanking; a single plain "thank you" near
the end is the capstone), and to linger (the lamp returns in the
last line, lit for the reader).

## Run

```sh
node main.ts            # writes /output/entry.txt (749 characters)
OUTPUT_DIR=/tmp/out node main.ts   # local test path
```

No network, no dependencies, no environment secrets. Node 22+.
