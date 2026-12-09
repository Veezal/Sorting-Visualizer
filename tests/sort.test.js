/**
 * Headless correctness tests for the five algorithms. Each source file is
 * evaluated against a minimal fake DOM, so the shipped code is what's tested.
 *
 * Run with: node tests/sort.test.js
 */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const JS_DIR = path.join(__dirname, "..", "js_files");

/** A stand-in for a rendered bar div. */
function makeBar(height) {
  return { style: { height: `${height}px`, background: "cyan" } };
}

/** Builds the globals that index.js would normally provide. */
function makeEnvironment(heights) {
  const bars = heights.map(makeBar);
  // NodeList-like: indexable, has length, and forEach.
  bars.forEach = Array.prototype.forEach.bind(bars);

  const clickHandlers = {};

  const sandbox = {
    console: { log() {}, error: console.error, warn() {} },
    // Colours as the real index.js defines them.
    COLOR: {
      default: "cyan",
      comparing: "#DC7138",
      swapping: "#DC7138",
      sorted: "green",
      pivot: "#B931FC",
    },
    delay: 0,
    waitforme: () => Promise.resolve(),
    swap(a, b) {
      const temp = a.style.height;
      a.style.height = b.style.height;
      b.style.height = temp;
    },
    barHeight: (el) => parseInt(el.style.height, 10),
    runSort: async (fn) => fn(),
    document: {
      querySelectorAll: () => bars,
      querySelector: (selector) => ({
        addEventListener: (_event, handler) => {
          clickHandlers[selector] = handler;
        },
      }),
    },
    setTimeout,
  };
  sandbox.globalThis = sandbox;

  return { sandbox, bars, clickHandlers };
}

function loadAlgorithm(name, sandbox) {
  const source = fs.readFileSync(path.join(JS_DIR, `${name}.js`), "utf8");
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox, { filename: `${name}.js` });
}

const heightsOf = (bars) => bars.map((b) => parseInt(b.style.height, 10));

let failures = 0;
function check(label, condition, detail = "") {
  if (condition) {
    console.log(`  PASS  ${label}`);
  } else {
    console.log(`  FAIL  ${label} ${detail}`);
    failures += 1;
  }
}

const INPUTS = {
  random: [120, 45, 300, 7, 210, 88, 150, 19, 260, 95],
  sorted: [10, 20, 30, 40, 50, 60],
  reversed: [60, 50, 40, 30, 20, 10],
  duplicates: [40, 10, 40, 10, 25, 25, 40],
  single: [42],
  two: [99, 11],
};

const ALGORITHMS = ["bubble", "selection", "insertion", "merge", "quick"];

(async () => {
  for (const algorithm of ALGORITHMS) {
    console.log(`\n${algorithm} sort`);

    for (const [caseName, heights] of Object.entries(INPUTS)) {
      const { sandbox, bars, clickHandlers } = makeEnvironment(heights);
      loadAlgorithm(algorithm, sandbox);

      const handler = Object.values(clickHandlers)[0];
      await handler();

      const result = heightsOf(bars);
      const expected = [...heights].sort((a, b) => a - b);

      check(
        `${caseName}: sorts correctly`,
        JSON.stringify(result) === JSON.stringify(expected),
        `got ${JSON.stringify(result)} want ${JSON.stringify(expected)}`
      );

      // Sorting must permute, never invent or lose values.
      check(
        `${caseName}: preserves multiset`,
        JSON.stringify([...result].sort((a, b) => a - b)) ===
          JSON.stringify(expected)
      );

      // Every bar must end marked as sorted.
      const allGreen = bars.every((b) => b.style.background === "green");
      check(`${caseName}: all bars marked sorted`, allGreen);
    }
  }

  console.log(
    failures === 0
      ? `\nAll checks passed (${ALGORITHMS.length} algorithms x ${
          Object.keys(INPUTS).length
        } cases x 3 assertions)`
      : `\n${failures} check(s) failed`
  );
  process.exit(failures === 0 ? 0 : 1);
})();
