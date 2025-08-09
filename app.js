// ========= DOM ELEMENTS =========
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const carousel = document.querySelector(".carousel");
const list = document.querySelector(".list");
const runningTime = document.querySelector(".timeRunning");

// ========= TIMINGS =========
const timeRunning = 3000; // Time to remove animation class
const timeAutoNext = 7000; // Time between automatic transitions

let runTimeOut;
let runNextAuto;

// ========= BUTTON HANDLERS =========
nextBtn.onclick = () => slide("next");
prevBtn.onclick = () => slide("prev");

// ========= SLIDE FUNCTION =========
function slide(direction) {
  const items = list.querySelectorAll(".item");

  // Move slide in the DOM
  if (direction === "next") {
    list.appendChild(items[0]); // Move first to end
    carousel.classList.add("next");
  } else {
    list.prepend(items[items.length - 1]); // Move last to start
    carousel.classList.add("prev");
  }

  // Clean up animation classes
  clearTimeout(runTimeOut);
  runTimeOut = setTimeout(() => {
    carousel.classList.remove("next", "prev");
  }, timeRunning);

  // Re-assign active class
  updateActiveSlide();

  // Restart auto advance
  clearTimeout(runNextAuto);
  runNextAuto = setTimeout(() => nextBtn.click(), timeAutoNext);

  // Restart progress animation
  resetTimeAnimation();
}

// ========= ASSIGN ACTIVE CLASS =========
function updateActiveSlide() {
  const items = list.querySelectorAll(".item");

  // Remove all active classes
  items.forEach((item) => item.classList.remove("active"));

  // Add active to second visible slide
  if (items.length > 1) {
    items[1].classList.add("active");
  }
}

// ========= PROGRESS BAR =========
function resetTimeAnimation() {
  runningTime.style.animation = "none";
  runningTime.offsetHeight; // force reflow
  runningTime.style.animation = "runningTime 7s linear 1 forwards";
}

// ========= INIT =========
function initSlider() {
  updateActiveSlide(); // Initial active setup
  resetTimeAnimation(); // Start progress bar
  runNextAuto = setTimeout(() => nextBtn.click(), timeAutoNext); // Auto slide
}

initSlider();
