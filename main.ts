// First to Pass: Longest Palindromic Substring (make.fun entry)
//
// Reads the one case file in /input (<id>.in; locally $MAKEFUN_INPUT_DIR)
// and writes one integer per input line to /output/<id>.out (locally
// $MAKEFUN_OUTPUT_DIR): the length of the longest palindromic substring
// in that line. Input is printable ASCII, every line ends with LF
// (the last one too), an empty line answers 0, and nothing after the
// final LF is a line. Case, spaces and punctuation all count as written.
//
// Algorithm: Manacher's algorithm, O(n) per line, in its two-array form
// (odd radii d1, even radii d2) over the raw bytes. No sentinel or
// separator characters are inserted, so lines containing ^, # or $
// are handled like any other characters.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inName = readdirSync(inputDir).find((f) => f.endsWith(".in")) as string;
const data = readFileSync(join(inputDir, inName));

// One radii buffer, grown to the longest line seen and reused for every
// line after that, so a 20,000-line case allocates it only a few times.
let radii = new Int32Array(0);
function radiiFor(n: number): Int32Array {
  if (radii.length < n) radii = new Int32Array(n);
  return radii;
}

// Longest palindromic substring length of data[start .. start+n).
// d1[i] = radius count of odd palindromes centred at i (length 2*d1[i]-1)
// d2[i] = radius count of even palindromes centred between i-1 and i
//         (length 2*d2[i])
function longest(data: Buffer, start: number, n: number, d: Int32Array): number {
  if (n === 0) return 0;
  let best = 1;

  // Odd lengths.
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      data[start + i - k] === data[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    const len = 2 * k - 1;
    if (len > best) {
      best = len;
      if (best === n) return best;
    }
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // Even lengths.
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      data[start + i - k - 1] === data[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    const len = 2 * k;
    if (len > best) {
      best = len;
      if (best === n) return best;
    }
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

// Split into lines at LF. A trailing LF ends the last line; the empty
// piece after it is not a line. An empty file holds no lines.
const answers: string[] = [];
let lineStart = 0;
function answerLine(start: number, n: number): void {
  answers.push(String(longest(data, start, n, radiiFor(n))));
}
for (let i = 0; i <= data.length; i++) {
  if (i === data.length) {
    if (lineStart < data.length) {
      // Final line without a trailing LF (not expected per the rules,
      // but answer it rather than dropping it).
      answerLine(lineStart, data.length - lineStart);
    }
    break;
  }
  if (data[i] === 10) {
    answerLine(lineStart, i - lineStart);
    lineStart = i + 1;
  }
}

mkdirSync(outputDir, { recursive: true });
const outName = inName.slice(0, -3) + ".out";
writeFileSync(
  join(outputDir, outName),
  answers.length === 0 ? "" : answers.join("\n") + "\n",
);
