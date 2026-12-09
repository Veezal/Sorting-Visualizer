/**
 * Merge sort: O(n log n) in every case, O(n) extra space, stable.
 * Left run orange, right run yellow, merged output light green.
 */

"use strict";

async function merge(bars, low, mid, high) {
  const leftSize = mid - low + 1;
  const rightSize = high - mid;

  const left = new Array(leftSize);
  const right = new Array(rightSize);

  for (let i = 0; i < leftSize; i += 1) {
    await waitforme(delay);
    bars[low + i].style.background = COLOR.comparing;
    left[i] = bars[low + i].style.height;
  }

  for (let i = 0; i < rightSize; i += 1) {
    await waitforme(delay);
    bars[mid + 1 + i].style.background = "yellow";
    right[i] = bars[mid + 1 + i].style.height;
  }

  // True only for the merge that spans the entire array.
  const isFinalMerge = low === 0 && high === bars.length - 1;
  const mergedColor = isFinalMerge ? COLOR.sorted : "lightgreen";

  let i = 0;
  let j = 0;
  let k = low;

  while (i < leftSize && j < rightSize) {
    await waitforme(delay);
    bars[k].style.background = mergedColor;
    // <= keeps equal elements in their original relative order, which is what
    // makes merge sort a stable sort.
    if (parseInt(left[i], 10) <= parseInt(right[j], 10)) {
      bars[k].style.height = left[i];
      i += 1;
    } else {
      bars[k].style.height = right[j];
      j += 1;
    }
    k += 1;
  }

  while (i < leftSize) {
    await waitforme(delay);
    bars[k].style.background = mergedColor;
    bars[k].style.height = left[i];
    i += 1;
    k += 1;
  }

  while (j < rightSize) {
    await waitforme(delay);
    bars[k].style.background = mergedColor;
    bars[k].style.height = right[j];
    j += 1;
    k += 1;
  }
}

async function mergeSort(bars, left, right) {
  if (left >= right) return;
  // Written as left + (right - left) / 2 rather than (left + right) / 2; the
  // latter can overflow in fixed-width integer languages.
  const mid = left + Math.floor((right - left) / 2);
  await mergeSort(bars, left, mid);
  await mergeSort(bars, mid + 1, right);
  await merge(bars, left, mid, right);
}

document.querySelector(".merge").addEventListener("click", () =>
  runSort(async () => {
    const bars = document.querySelectorAll(".oneBar");
    await mergeSort(bars, 0, bars.length - 1);
    bars.forEach((bar) => {
      bar.style.background = COLOR.sorted;
    });
  })
);
