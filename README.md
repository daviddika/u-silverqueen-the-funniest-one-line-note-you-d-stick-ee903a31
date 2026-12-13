# u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31

[![u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![Rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/daviddika/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![Reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/daviddika/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

An entry for [The Funniest One-Line Note You'd Stick on a Bathroom Mirror](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31) on make.fun: one sticky note, found before coffee. The drafts that lost were all compliments in search of a person. The winner names the crimes first — blanket theft, an inside-out shirt the mirror itself can verify, snoring — and then, deadpan, renews the contract anyway. Warmth lands harder when it has clearly survived the night.

## The note

> Morning, blanket thief — your shirt's inside out, coffee's ready, and yes, I'd still pick you, snoring and all.

(111 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the note from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. Before writing, the program validates the gate: non-blank, exactly one line, at most 140 characters.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
