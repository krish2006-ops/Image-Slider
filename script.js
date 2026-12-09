
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const playBtn = document.getElementById("playBtn");
const dotsContainer = document.getElementById("dots");
const slideCounter = document.getElementById("slideCounter");
const slider = document.getElementById("slider");

let currentIndex = 0;
let isPlaying = true;
let slideInterval;

const totalSlides = slides.length;

// Create navigation dots
slides.forEach((slide, index) => {
  const dot = document.createElement("button");

  dot.classList.add("dot");
  dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

  dot.addEventListener("click", () => {
    showSlide(index);
    restartSlideshow();
  });

  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Display selected slide
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  currentIndex = index;

  const slideNumber = String(currentIndex + 1).padStart(2, "0");
  const totalNumber = String(totalSlides).padStart(2, "0");

  slideCounter.textContent = `${slideNumber} / ${totalNumber}`;
}

// Next slide
function nextSlide() {
  const nextIndex = (currentIndex + 1) % totalSlides;
  showSlide(nextIndex);
}

// Previous slide
function prevSlide() {
  const previousIndex =
    (currentIndex - 1 + totalSlides) % totalSlides;

  showSlide(previousIndex);
}

// Start automatic slideshow
function startSlideshow() {
  clearInterval(slideInterval);

  slideInterval = setInterval(() => {
    if (isPlaying) {
      nextSlide();
    }
  }, 3000);
}

// Restart slideshow timer
function restartSlideshow() {
  if (isPlaying) {
    startSlideshow();
  }
}

// Pause or play slideshow
function toggleSlideshow() {
  isPlaying = !isPlaying;

  if (isPlaying) {
    playBtn.textContent = "Ⅱ";
    playBtn.setAttribute("aria-label", "Pause slideshow");
    startSlideshow();
  } else {
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "Play slideshow");
    clearInterval(slideInterval);
  }
}

// Button events
nextBtn.addEventListener("click", () => {
  nextSlide();
  restartSlideshow();
});

prevBtn.addEventListener("click", () => {
  prevSlide();
  restartSlideshow();
});

playBtn.addEventListener("click", toggleSlideshow);

// Pause while mouse is over slider
slider.addEventListener("mouseenter", () => {
  if (isPlaying) {
    clearInterval(slideInterval);
  }
});

slider.addEventListener("mouseleave", () => {
  if (isPlaying) {
    startSlideshow();
  }
});

// Keyboard navigation
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    nextSlide();
    restartSlideshow();
  }

  if (event.key === "ArrowLeft") {
    prevSlide();
    restartSlideshow();
  }
});

// Initialize slider
showSlide(0);
startSlideshow();
