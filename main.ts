import { readdirSync, readFileSync, writeFileSync } from "fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
// Every line ends with LF, so the piece after the last LF is not a
// line; an empty line before it is a real line whose answer is 0.
const lines = text === "" ? [] : text.split("\n").slice(0, text.endsWith("\n") ? -1 : undefined);

// Manacher's algorithm: longest palindromic substring length in O(n).
function longestPalindrome(s) {
  const n = s.length;
  if (n < 2) return n;
  let best = 1;
  // Odd-length palindromes.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
    if (2 * d1[i] - 1 > best) best = 2 * d1[i] - 1;
  }
  // Even-length palindromes.
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) {
      l = i - k - 1;
      r = i + k;
    }
    if (2 * d2[i] > best) best = 2 * d2[i];
  }
  return best;
}

const answers = lines.map((line) => longestPalindrome(line));
writeFileSync("/output/" + name.slice(0, -2) + "out", answers.join("\n") + "\n");
