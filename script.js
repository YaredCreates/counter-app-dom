// Select elements
const countDisplay = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

// Initial value
let count = 0;

// Function to update display
function updateDisplay() {
  countDisplay.textContent = count;
}

// Increment button
incrementBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

// Decrement button
decrementBtn.addEventListener("click", () => {
  if (count > 0) {   // Ensure it doesn’t go below 0
    count--;
    updateDisplay();
  } else {
    alert("Counter cannot go below 0 🚫");
  }
});

// Reset button
resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
