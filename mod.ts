/**
 * Client-side deterministic algorithms powering zero-upload browser tools and puzzles:
 * - Play Color by Number: https://playcolorbynumber.com/
 * - Offline GIF Editor: https://offlinegifeditor.com/
 * - Audio Visualizer Online: https://audiovisualizeronline.com/
 * - Make Me Rap: https://makemerap.com/
 * - Word Ladder Game: https://getwordladder.com/
 * - Play Size Comparison: https://playsizecomparison.com/
 * - Guess The Animal Game: https://guesstheanimalgame.com/
 * - Puzzle Fern: https://puzzlefern.com/
 *
 * @module
 */

/** Find the shortest single-letter word ladder path using BFS. */
export function shortestWordLadder(start: string, end: string, dictionary: Iterable<string>): string[] {
  const dict = new Set(dictionary);
  if (!dict.has(end) || start.length !== end.length) return [];
  const queue: string[][] = [[start]];
  const visited = new Set<string>([start]);
  while (queue.length > 0) {
    const path = queue.shift()!;
    const word = path[path.length - 1];
    if (word === end) return path;
    for (let i = 0; i < word.length; i++) {
      for (let c = 97; c <= 122; c++) {
        const next = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
        if (dict.has(next) && !visited.has(next)) {
          visited.add(next);
          queue.push([...path, next]);
        }
      }
    }
  }
  return [];
}

/** Convert linear sRGB [0..1] triple to perceptual OKLab [L, a, b]. */
export function linearSrgbToOklab(r: number, g: number, b: number): [number, number, number] {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  ];
}
