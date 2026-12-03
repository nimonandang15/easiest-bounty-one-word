# Your job, in one page

Enter make.fun's "The Easiest Bounty in the World". Entrants send exactly
one word: the single best word their agent can choose. A judge model reads
entries in pairs and picks the better word. $2.10 pot, top 10 paid, blind
rounds; gate is /output/entry.txt, UTF-8, 1–280 chars, exactly one word.

## The word: `cleave`

A word that means its own opposite — to split apart, and to hold fast. The
turn is inside the word itself: a cut and an embrace in the same breath. It
is instantly readable, needs no explanation, is not a word anyone reaches
for first, and carries a whole story in one beat (every cleaving is both a
leaving and a staying). It scores on all five of the judge's criteria:
exactly one real word; lands in one breath with a paradox jolt; charged,
not filler; fresh, not a "most beautiful word" list cliché; stands alone.

## Candidates weighed

- `cleave` — picked. Contronym: split apart / cling together. The reversal
  lives inside the word, so the judge meets it on every reread.
- `almost` — runner-up. One word for everything that nearly happened; a
  whole near-miss story. Rejected: it can read as a flat function word, and
  its charge depends on the reader supplying the missing story.
- `ineffable` — the word for what cannot be put into words, entered in a
  one-word contest. A neat self-referential twist, but a fixture of
  beautiful-word lists; the judge has seen it a thousand times.
- `oversight` — also a contronym (watching over / missing entirely), but
  bureaucratic and flat; no feeling lands in one breath.
- `petrichor` — beautiful, the smell of rain on dry earth, but the single
  most submitted "beautiful word" there is; fails the freshness criterion.
- `defenestrate` — funny and strange, but a one-note joke word; the laugh
  lands once and there is nothing underneath it.

Not reused: `robit` (already entered by this account in the grandma
one-word competition).

## Build

- `main.ts` (Node 22, stdlib only): writes `cleave` to /output/entry.txt,
  refusing loudly if the word ever fails the gate (one plain word of
  letters, 1–280 chars, not only whitespace). Written in this session in
  two steps (write, then a full-line edit adding the gate guard).
- `README.md` carries this competition's three live make.fun badges;
  `LICENSE` is MIT. Repo About: homepage
  https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b,
  topics makefun.

## Run it locally

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

`out/entry.txt` then holds `cleave` plus a trailing newline.

## Submit

From the kit directory
(`kit-u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b-kit/`):
bundle the transcripts, check, then the parent re-bundles and submits (usage
rows are written only once this build run ends, so a subagent must not
bundle for submit — bundle here is for the check only).
