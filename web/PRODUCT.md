# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Muhlenberg College students in CSI 240 (Computer Organization), mostly second-year CS majors meeting hardware for the first time. They work on the nand2tetris projects on laptops, in class and alone, writing HDL chips and later Hack assembly, VM code and Jack. Their job is to make a chip or program pass its test script, and to understand why a row fails when it does.

## Product Purpose
A Muhlenberg-branded fork of the official nand2tetris Web IDE (github.com/nand2tetris/web-ide), served at muhlenberg-cs.github.io/web-ide. It keeps every tool of the original: Hardware Simulator, CPU Emulator, Assembler, VM Emulator, Jack Compiler and Bitmap Editor. Success: students use one calm, legible tool for the whole course, and it feels like part of the same family as the course site and the CSI 240 schematic viewer.

## Positioning
The same simulator and test behaviour as the official IDE, so grading and the book stay authoritative, but presented in the course's own visual language and connected to the course's schematic viewer (muhlenberg-cs.github.io/csi240/schematic/), which draws a student's HDL as a circuit.

## Operating Context
Students move between the course site (Astro Starlight at muhlenberg-cs.github.io), the textbook, this IDE, and the schematic viewer. Files live in the browser (local storage or a picked folder). Sessions are long and focused; the screen is mostly code editor, pin tables and test output.

## Capabilities and Constraints
- All six upstream tools stay. No features are removed.
- Mostly a reskin: change stylesheets, theme tokens, header/branding and layout polish; avoid deep changes to page components so upstream fixes keep merging cleanly.
- The chip page gets an "Open in schematic viewer" action that sends the current HDL to the viewer. No embedded circuit panel.
- Simulator, test runner and file formats must behave exactly as upstream.
- Built with the upstream toolchain (React, Vite, Pico CSS, Monaco), Node 24, deployed to GitHub Pages under the /web-ide/ base path.
- Light and dark themes both exist upstream and must keep working.

## Brand Commitments
Credit to the nand2tetris project and the upstream authors stays visible (MIT licence). The course tools share one family look: the CSI 240 schematic viewer is the reference.

## Evidence on Hand
Upstream user guide and about pages (web/src/pages/USER_GUIDE.md, ABOUT.md, guides/). No testimonials or usage data; do not invent any.

## Product Principles
1. Behaviour is upstream's; only presentation is ours.
2. Legibility of code, pins and test results outranks decoration.
3. One family with the course site and schematic viewer.
4. Small, mergeable diffs over clever rewrites.

## Accessibility & Inclusion
Keep keyboard use and contrast at least as good as upstream; respect reduced motion; both colour schemes.
