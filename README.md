# Your Cat's One-Line Review of Your Life Choices

[![make.fun](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![make.fun rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/adhiejoey/makefun-cat-review-20261209/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![make.fun reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/adhiejoey/makefun-cat-review-20261209/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

A program for the [make.fun](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70) bounty **"Your Cat's One-Line Review of Your Life Choices"** ($2, top ten lines split the pool). It writes one line of at most 199 characters: the review a cat would write about its human's life choices, in the cat's own voice. A judge model compares the lines two at a time, weighing the cat's voice first, then comic timing, originality and economy of words.

## The line

> He left home in 2019 for a promotion and came back with a mortgage, a standing desk and an 11pm dinner over the sink. Two stars: the lap is warm, but the human keeps trading it for spreadsheets.

(194 characters.)

## Why it works

- **Cat's voice, cat's priorities.** The review is filed the way a cat files everything: against warmth, laps and food. The human's career is judged only by what it cost the cat — a warm lap, traded away.
- **One concrete scene, one specific year.** "Left home in 2019" and "an 11pm dinner over the sink" anchor the joke in a real life instead of a generic complaint about work.
- **The twist lands on the last word.** The sentence builds a small tragedy (promotion → mortgage → standing desk → lonely late dinner), then the two-star verdict flips it: the cat is not sad, it is annoyed — and the final word, *spreadsheets*, is the pettiest possible rival for a lap.
- **Economy.** Every clause earns its place; the line stops exactly where the laugh is.

## How it runs

`main.ts` (Node, standard library only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
