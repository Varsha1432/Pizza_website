let ingredientsVisible = false;
let stepIndex = 0;
let steps, progress;
let timerInterval, time = 0;

// Run only after page is loaded
window.onload = function () {
  steps = document.querySelectorAll("#cooking-steps li");
  progress = document.getElementById("progress");
};

function toggleIngredients() {
  const list = document.getElementById("ingredients");
  list.classList.toggle("hidden");
  ingredientsVisible = !ingredientsVisible;
  document.querySelector(".toggle-btn").innerText =
    ingredientsVisible ? "Hide Ingredients" : "Show Ingredients";
}

function startCooking() {
  stepIndex = 0;
  steps.forEach((s) => (s.style.color = "black")); // reset colors
  highlightStep();
  startTimer();
}

function highlightStep() {
  if (stepIndex < steps.length) {
    steps[stepIndex].style.color = "#e63946"; // highlight in red
    progress.style.width = ((stepIndex + 1) / steps.length) * 100 + "%";
    stepIndex++;
    setTimeout(highlightStep, 2000); // move to next step every 2 sec
  }
}

function startTimer() {
  time = 0;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    time++;
    document.getElementById("timer").innerText = "Timer: " + time + "s";
  }, 1000);
}

function printRecipe() {
  window.print();
}