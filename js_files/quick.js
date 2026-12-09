/**
 * Quick sort with Lomuto partitioning (last element as pivot).
 * O(n log n) on average, O(n^2) on already-sorted input.
 * Finalised pivot positions are tracked in a Set so they stay green.
 */

"use strict";

async function partitionLomuto(bars, low, high, placed) {
  let i = low - 1;
  bars[high].style.background = COLOR.pivot;

  for (let j = low; j <= high - 1; j += 1) {
    bars[j].style.background = "yellow";
    await waitforme(delay);

    if (barHeight(bars[j]) < barHeight(bars[high])) {
      i += 1;
      swap(bars[i], bars[j]);
      bars[i].style.background = COLOR.comparing;
      if (i !== j) bars[j].style.background = COLOR.comparing;
      await waitforme(delay);
    } else {
      bars[j].style.background = "pink";
    }
  }

  i += 1;
  await waitforme(delay);
  swap(bars[i], bars[high]);

  // The pivot is now in its final sorted position.
  placed.add(i);
  bars[high].style.background = "pink";
  bars[i].style.background = COLOR.sorted;
  await waitforme(delay);

  // Reset working colours, preserving bars known to be finally placed.
  for (let k = 0; k < bars.length; k += 1) {
    if (!placed.has(k)) bars[k].style.background = COLOR.default;
  }

  return i;
}

async function quickSort(bars, low, high, placed) {
  if (low < high) {
    const pivotIndex = await partitionLomuto(bars, low, high, placed);
    await quickSort(bars, low, pivotIndex - 1, placed);
    await quickSort(bars, pivotIndex + 1, high, placed);
  } else if (low === high) {
    // A single-element range is sorted by definition.
    placed.add(low);
    bars[low].style.background = COLOR.sorted;
  }
}

document.querySelector(".quick").addEventListener("click", () =>
  runSort(async () => {
    const bars = document.querySelectorAll(".oneBar");
    const placed = new Set();
    await quickSort(bars, 0, bars.length - 1, placed);
    bars.forEach((bar) => {
      bar.style.background = COLOR.sorted;
    });
  })
);
