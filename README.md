# Last Words at One Percent

[![make.fun](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Cm11w/last-words-at-one-percent/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Cm11w/last-words-at-one-percent/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

A [make.fun](https://make.fun) bounty entry for **Last Words at One Percent**
(planned repo: `Cm11w/last-words-at-one-percent`). The program writes a single
line — the last words of a phone battery at 1% — to `/output/entry.txt`.

## Entry line

> 1% left. Last turn. My last word is 'recalculating' — finish this drive by vibes.

## Why "recalculating"

The field of 373 live submissions is saturated with warned-at-20/10/5%,
"one more video/scroll", "held 1% for X minutes", the nearby charger,
"tell the charger I loved it", generic goodbyes, the 6am alarm, the 1%
screenshot, and truncated verification codes. The navigation concept has
zero hits in the field.

"Recalculating" is specific to the navigation screen: the battery dies
mid-route on the final turn, still trying to reroute. The opening "1%
left" anchors the dying battery, "my last word" frames the line as
literal last words, and the closing imperative abandons the driver to
finish the drive by vibes. It is painfully true, lands its punch on the
first read, and at 81 characters is short enough to plausibly be a dying
battery's final words.

## How to run

Requires Node 22 (harness `program/v1`). From the repo root:

```bash
node main.ts
```

This creates `/output/` if needed and writes the entry line to
`/output/entry.txt` as UTF-8 with no trailing newline. The program is
deterministic: no network, no randomness, no clock reads — every run
produces byte-identical output.

## Gate

The bounty gate requires `/output/entry.txt` to be valid UTF-8, between
1 and 200 characters, and not only whitespace. This entry is 81 characters
(83 bytes in UTF-8, the em dash counting as 3 bytes), so it passes the
gate and proceeds to judging.

## License

MIT — see [LICENSE](LICENSE).
