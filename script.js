// 1. MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function() {
    navLinks.classList.remove("active");
  });
});


// 2. FAQ COLLAPSE
const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {
  question.addEventListener("click", function() {
    const answer = this.nextElementSibling;
    answer.classList.toggle("show");
  });
});


// 3. CONTENT CAROUSEL
const slides = [
  {
    icon: "🌿",
    title: "Bring a reusable bottle",
    text: "Reduce single-use plastic by bringing your own water bottle."
  },
  {
    icon: "🌸",
    title: "Grow more plants",
    text: "Plants help support biodiversity and make our surroundings greener."
  },
  {
    icon: "💧",
    title: "Save water",
    text: "Use water responsibly and avoid unnecessary waste."
  },
  {
    icon: "♻️",
    title: "Practice recycling",
    text: "Reuse materials and sort waste properly whenever possible."
  }
];

let currentSlide = 0;

function showSlide() {
  document.getElementById("slideIcon").textContent =
    slides[currentSlide].icon;

  document.getElementById("slideTitle").textContent =
    slides[currentSlide].title;

  document.getElementById("slideText").textContent =
    slides[currentSlide].text;

  document.getElementById("slideCount").textContent =
    (currentSlide + 1) + " / " + slides.length;
}

document.getElementById("next").addEventListener("click", function() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide();
});

document.getElementById("prev").addEventListener("click", function() {
  currentSlide =
    (currentSlide - 1 + slides.length) % slides.length;
  showSlide();
});


// 4. ENVIRONMENTAL PROGRESS TRACKER
const tasks = document.querySelectorAll(".task");

function updateProgress() {
  let completed = 0;

  tasks.forEach(task => {
    if (task.checked) {
      completed++;
    }
  });

  const percentage = (completed / tasks.length) * 100;

  document.getElementById("progressFill").style.width =
    percentage + "%";

  document.getElementById("progressLabel").textContent =
    completed + " of " + tasks.length + " completed";

  if (completed === tasks.length) {
    document.getElementById("progressMessage").textContent =
      "Amazing! You've completed every challenge!";
  } else if (completed === 0) {
    document.getElementById("progressMessage").textContent =
      "Every little action matters!";
  } else {
    document.getElementById("progressMessage").textContent =
      "Great progress! Keep making a difference.";
  }
}

tasks.forEach(task => {
  task.addEventListener("change", updateProgress);
});
