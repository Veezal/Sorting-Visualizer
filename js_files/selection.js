/**
 * Selection sort: O(n^2) comparisons but at most n-1 swaps. The running
 * minimum is highlighted in purple.
 */

"use strict";

async function selection() {
  const bars = document.querySelectorAll(".oneBar");

  for (let i = 0; i < bars.length - 1; i += 1) {
    let minIndex = i;
    bars[minIndex].style.background = COLOR.pivot;

    for (let j = i + 1; j < bars.length; j += 1) {
      bars[j].style.background = COLOR.comparing;
      await waitforme(delay);

      if (barHeight(bars[j]) < barHeight(bars[minIndex])) {
        // Release the previous minimum unless it is the anchor position.
        if (minIndex !== i) bars[minIndex].style.background = COLOR.default;
        minIndex = j;
        bars[minIndex].style.background = COLOR.pivot;
      } else {
        bars[j].style.background = COLOR.default;
      }
    }

    if (minIndex !== i) {
      swap(bars[i], bars[minIndex]);
      await waitforme(delay);
    }

    bars[minIndex].style.background = COLOR.default;
    bars[i].style.background = COLOR.sorted;
  }

  bars[bars.length - 1].style.background = COLOR.sorted;
}

document
  .querySelector(".selection")
  .addEventListener("click", () => runSort(selection));
