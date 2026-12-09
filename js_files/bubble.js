/**
 * Bubble sort: O(n^2), with early exit when a pass makes no swaps (O(n) best
 * case). The largest remaining element settles at the end of each pass.
 */

"use strict";

async function bubble() {
  const bars = document.querySelectorAll(".oneBar");

  for (let i = 0; i < bars.length - 1; i += 1) {
    let swapped = false;

    for (let j = 0; j < bars.length - i - 1; j += 1) {
      bars[j].style.background = COLOR.comparing;
      bars[j + 1].style.background = COLOR.comparing;
      await waitforme(delay);

      if (barHeight(bars[j]) > barHeight(bars[j + 1])) {
        swap(bars[j], bars[j + 1]);
        swapped = true;
        await waitforme(delay);
      }

      bars[j].style.background = COLOR.default;
      bars[j + 1].style.background = COLOR.default;
    }

    bars[bars.length - 1 - i].style.background = COLOR.sorted;

    // No swaps in a full pass means the rest is already sorted.
    if (!swapped) {
      for (let k = 0; k < bars.length - i - 1; k += 1) {
        bars[k].style.background = COLOR.sorted;
      }
      return;
    }
  }

  bars[0].style.background = COLOR.sorted;
}

document
  .querySelector(".bubble")
  .addEventListener("click", () => runSort(bubble));
