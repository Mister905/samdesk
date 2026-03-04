# Advent of Code 2024 – Day 2: Red-Nosed Reports

A TypeScript solution for [Advent of Code 2024, Day 2](https://adventofcode.com/2024/day/2).

## Project Overview

The challenge is to determine which reports are **safe**. A report is a sequence of numbers (space-separated) that satisfies:

1. **Monotonic direction** – The sequence must be strictly increasing or strictly decreasing (no flat segments).
2. **Adjacent difference** – Each pair of adjacent numbers must differ by exactly 1, 2, or 3.

Reports that violate either rule are unsafe.

## Project Structure

```
├── src/
│   └── day2.ts      # Main solution logic
├── input.txt        # Puzzle input (one report per line)
└── README.md
```

## How to Run

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- [ts-node](https://www.npmjs.com/package/ts-node): `npm install -g ts-node`

### Run with default example

```bash
ts-node src/samdesk.ts
```

### Run with custom input

```bash
ts-node src/samdesk.ts input.txt
```

Or pipe input:

```bash
cat input.txt | ts-node src/samdesk.ts
```

## Example Usage

**Input:**

```
7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9
```

**Output:**

```
Safe reports: 2
```

**Explanation:** Only `7 6 4 2 1` (strictly decreasing, diffs 1–3) and `1 3 6 7 9` (strictly increasing, diffs 1–3) are safe. The others violate monotonicity or the adjacent-difference rule.

## Notes

- **TypeScript** – Typed interfaces and clear function signatures for maintainability.
- **Readability** – Straightforward logic with descriptive variable names and comments.
- **Extensibility** – Easy to add Part 2 logic (e.g., “dampener” rule) or support different input formats.
