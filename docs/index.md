# Client-Side Web Algorithms & Zero-Upload Browser Studios

Reference architecture notes, deterministic algorithms, and benchmark guides powering eight browser-native web tools and daily puzzle games that execute 100% locally without forced signups or server-side file uploads.

## Production Web Studios & Puzzle Engines

| Project | Live Site | Core Browser Engineering |
| --- | --- | --- |
| **Play Color by Number** | [playcolorbynumber.com](https://playcolorbynumber.com/) | Dual-engine Pixel + shared-arc SVG smooth vector canvas in an 83.9 KB core, local OKLab K-Means [photo to color by number](https://playcolorbynumber.com/photo-to-color-by-number), [adult color by number](https://playcolorbynumber.com/color-by-number-for-adults), and pure-JS PDF 1.4 printable sheets. |
| **Offline GIF Editor** | [offlinegifeditor.com](https://offlinegifeditor.com/) | Zero-upload browser GIF89a & WebCodecs studio (94 KB core, zero COOP/COEP) with [GIF optimizer](https://offlinegifeditor.com/gif-optimizer), [Discord sticker maker](https://offlinegifeditor.com/discord-sticker-maker), and frame-level disposal controls. |
| **Audio Visualizer Online** | [audiovisualizeronline.com](https://audiovisualizeronline.com/) | Offline WebCodecs FFT audio visualizer (96 KB core) supporting [lyric video maker](https://audiovisualizeronline.com/lyric-video-maker), [Spotify Canvas maker](https://audiovisualizeronline.com/spotify-canvas-maker), and 5-format client-side export. |
| **Make Me Rap** | [makemerap.com](https://makemerap.com/) | Turn any portrait photo into a beat-synced 15-second AI rap music video directly in the browser with custom lyrics and studio beats. |
| **Word Ladder Game** | [getwordladder.com](https://getwordladder.com/) | Daily 4- and 5-letter Word Ladder, 79,648-word Word Chain, [unlimited word ladder](https://getwordladder.com/word-ladder-unlimited), and bidirectional BFS [Weaver solver](https://getwordladder.com/weaver-solver). |
| **Play Size Comparison** | [playsizecomparison.com](https://playsizecomparison.com/) | True-scale 3D orthographic visual comparison across 269 objects, [height comparison chart](https://playsizecomparison.com/height-comparison-chart), and [ship size comparison](https://playsizecomparison.com/ship-size-comparison). |
| **Guess The Animal Game** | [guesstheanimalgame.com](https://guesstheanimalgame.com/) | 365-species taxonomic classification tree with 730 curated photos and 163 verified real wildlife calls across 6 playable browser modes. |
| **Puzzle Fern** | [puzzlefern.com](https://puzzlefern.com/) | 26 zero-bloat daily browser logic, number, and word puzzles including [Zip Puzzle](https://puzzlefern.com/zip-puzzle/) and [Tango Puzzle](https://puzzlefern.com/tango-puzzle/). |

## Algorithmic Modules

- **Bidirectional Breadth-First Search**: Guarantees shortest transformation paths across 52,068 English dictionary entries in under 2 ms on mobile CPUs.
- **Perceptual OKLab K-Means Quantization**: Maps RGB photo pixels into uniform perceptual space for crisp paint-by-number palettes without server uploads.
- **Pure-JS PDF 1.4 Byte-Offset Writer**: Emits compliant multi-page printable worksheets with exact cross-reference tables and WinAnsi encoding directly in `Uint8Array`.

Maintained by Rocky Yang (`rockyyang`) under MIT license.
