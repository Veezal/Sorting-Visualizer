# Sorting Visualizer

An interactive, colour-coded visualisation of five classic sorting algorithms,
written in plain HTML, CSS and JavaScript with no framework and no build step.

![Quick sort in progress](docs/screenshot.png)

*Quick sort mid-run: green bars are in their final position, the purple bar
is the current pivot.*

## Algorithms

| Algorithm | Best | Average | Worst | Extra space | Stable |
|---|---|---|---|---|---|
| Bubble sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick sort (Lomuto) | O(n log n) | O(n log n) | O(n²) | O(log n) | No |

Things worth trying:

- **Selection vs. bubble sort.** Both make O(n²) comparisons, but selection
  sort moves at most one bar per pass, while bubble sort swaps constantly.
- **Insertion sort on nearly-sorted data.** The inner loop barely runs.
- **Quick sort on an already-sorted array.** With the last element as pivot,
  every partition is maximally unbalanced and the O(n²) worst case shows up.
- **Merge sort** takes about the same time whatever the input order.

## Colours

| Colour | Meaning |
|---|---|
| Cyan | Not yet sorted |
| Orange | Being compared or moved |
| Purple | Pivot (quick sort) or current minimum (selection sort) |
| Light green | Merged, sort still in progress (merge sort) |
| Green | In final sorted position |

## Controls

- **Create New Array**: random heights
- **Size**: 5 to 150 bars
- **Speed**: animation delay

The controls are locked while a sort is running.

## Run it

```bash
git clone https://github.com/Veezal/Sorting-Visualizer.git
cd Sorting-Visualizer
open index.html        # or serve the folder: python3 -m http.server
```

## Tests

```bash
node tests/sort.test.js
```

Each algorithm runs against a minimal fake DOM on random, sorted, reversed,
duplicate-heavy, one-element and two-element arrays. The tests check that the
output is sorted, that no values are lost or invented, and that every bar ends
marked as sorted.

## Structure

```text
index.html          Layout, controls, colour legend
style.css           Styles and responsive layout
js_files/index.js   Shared state: colours, delay, bar generation, control locking
js_files/*.js       One file per algorithm
tests/              Headless correctness tests
```
