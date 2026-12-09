/**
 * Shared state and helpers: colours, animation delay, bar generation,
 * control locking and the runSort wrapper used by every algorithm.
 */

"use strict";

// Colours are defined once so every algorithm agrees on their meaning.
const COLOR = {
  default: "cyan",
  comparing: "#DC7138",
  swapping: "#DC7138",
  sorted: "green",
  pivot: "#B931FC",
};

const MIN_BAR_HEIGHT = 1;
const MAX_BAR_HEIGHT = 500;

// Explicit element references rather than relying on implicit globals.
const barContainer = document.getElementById("barId");
const sizeSlider = document.getElementById("arraySize");
const speedSlider = document.getElementById("speedSorting");
const newArrayButton = document.getElementById("newArray");

const SORT_BUTTON_SELECTORS = [
  ".bubble",
  ".selection",
  ".insertion",
  ".merge",
  ".quick",
];

// Animation delay in milliseconds, updated by the speed slider.
let delay = 260;

/** Resolves after `ms` milliseconds, so sorts can await each animation step. */
function waitforme(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomHeight() {
  return (
    Math.floor(Math.random() * (MAX_BAR_HEIGHT - MIN_BAR_HEIGHT + 1)) +
    MIN_BAR_HEIGHT
  );
}

/**
 * Renders `noOfBars` bars of random height.
 * The count now governs both generation and rendering.
 */
function creatingBars(noOfBars = Number(sizeSlider.value)) {
  const count = Math.max(1, Number(noOfBars) || 1);
  barContainer.replaceChildren();

  // One fragment, one reflow, instead of appending to the live DOM in a loop.
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const bar = document.createElement("div");
    bar.style.height = `${randomHeight()}px`;
    bar.style.background = COLOR.default;
    bar.classList.add("oneBar");
    fragment.appendChild(bar);
  }
  barContainer.appendChild(fragment);
}

/** Swaps the rendered heights of two bars. */
function swap(element1, element2) {
  const temp = element1.style.height;
  element1.style.height = element2.style.height;
  element2.style.height = temp;
}

/** Reads a bar's height as a number. */
function barHeight(element) {
  return parseInt(element.style.height, 10);
}

function setSortButtonsDisabled(disabled) {
  SORT_BUTTON_SELECTORS.forEach((selector) => {
    const button = document.querySelector(selector);
    if (button) button.disabled = disabled;
  });
}

/**
 * Locks the controls that must not change mid-sort. Resizing or regenerating
 * the array during a sort would leave the algorithm holding stale elements.
 */
function disableControls() {
  setSortButtonsDisabled(true);
  sizeSlider.disabled = true;
  if (newArrayButton) {
    newArrayButton.querySelector("button").disabled = true;
  }
}

function enableControls() {
  setSortButtonsDisabled(false);
  sizeSlider.disabled = false;
  if (newArrayButton) {
    newArrayButton.querySelector("button").disabled = false;
  }
}

/** Runs a sort with the controls locked, re-enabling them even on error. */
async function runSort(sortFunction) {
  disableControls();
  try {
    await sortFunction();
  } catch (error) {
    console.error("Sort failed", error);
  } finally {
    enableControls();
  }
}

// --- Event wiring ----------------------------------------------------------

if (newArrayButton) {
  newArrayButton.addEventListener("click", () => {
    enableControls();
    creatingBars(Number(sizeSlider.value));
  });
}

// Bound to the slider itself, not the <span> that wraps it.
sizeSlider.addEventListener("input", () => {
  creatingBars(Number(sizeSlider.value));
});

speedSlider.addEventListener("input", () => {
  // Slider runs 20..300; invert it so moving right is faster.
  delay = 320 - Number(speedSlider.value);
});

// Initial render, after the listeners exist.
creatingBars(Number(sizeSlider.value));
