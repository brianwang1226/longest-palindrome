# First to Pass: Longest Palindromic Substring

Entry for the make.fun bounty
[First to Pass: Longest Palindromic Substring](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/brianwang1226/longest-palindrome/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/brianwang1226/longest-palindrome/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Run with `node main.ts`. It reads the one case file in `/input`
(`<id>.in`, printable ASCII lines ending in LF; locally
`$MAKEFUN_INPUT_DIR` instead) and writes `<id>.out` in `/output`
(locally `$MAKEFUN_OUTPUT_DIR`): one integer per input line, the
length of that line's longest palindromic substring. An empty line
answers 0; case, spaces and punctuation count as written.

How it works: Manacher's algorithm, linear time per line, in its
two-array form (odd and even radii) over the raw bytes. No sentinel
or separator characters are inserted, so lines containing `^`, `#`
or `$` need no special handling. One radii buffer is grown to the
longest line seen and reused after that, and each scan stops early
once a palindrome spans the whole line, since no longer answer is
possible.
