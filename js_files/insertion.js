/**
 * Insertion sort: shifts larger elements right and drops the held key into
 * place. O(n^2) worst case, close to O(n) on nearly-sorted input.
 */

"use strict";

async function insertion() {
  const bars = document.querySelectorAll(".oneBar");
  bars[0].style.background = COLOR.sorted;

  for (let i = 1; i < bars.length; i += 1) {
    const key = barHeight(bars[i]);
    let j = i - 1;

    bars[i].style.background = COLOR.pivot;
    await waitforme(delay);

    while (j >= 0 && barHeight(bars[j]) > key) {
      bars[j].style.background = COLOR.comparing;
      bars[j + 1].style.height = bars[j].style.height;
      await waitforme(delay);
      bars[j].style.background = COLOR.sorted;
      j -= 1;
    }

    bars[j + 1].style.height = `${key}px`;
    bars[j + 1].style.background = COLOR.sorted;
    bars[i].style.background = COLOR.sorted;
  }
}

document
  .querySelector(".insertion")
  .addEventListener("click", () => runSort(insertion));
