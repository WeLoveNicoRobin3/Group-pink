// FLORÉO LOADING SCREEN
const loader = document.getElementById("loader");

function hideLoader() {
  if (loader) {
    loader.classList.add("hide");
  }
}

// Hide after the page loads
window.addEventListener("load", hideLoader);

// Safety timer: hide after 2 seconds even if loading is delayed
setTimeout(hideLoader, 2000);



// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", function () {
  nav.classList.toggle("active");

  const isOpen = nav.classList.contains("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";
});


// CLOSE MOBILE MENU AFTER CLICKING A LINK
const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});


// ENVIRONMENTAL QUIZ
const quizOptions = document.querySelectorAll(".quiz-option");
const quizResult = document.getElementById("quiz-result");

quizOptions.forEach(function (option) {
  option.addEventListener("click", function () {
    const answer = option.dataset.answer;

    if (answer === "correct") {
      quizResult.textContent = "Correct! Reusable products help reduce plastic waste.";
      quizResult.style.color = "#547849";
    } else {
      quizResult.textContent = "Not quite! Try choosing a reusable alternative.";
      quizResult.style.color = "#e83c72";
    }

    // Prevent repeated answers after choosing
    quizOptions.forEach(function (button) {
      button.disabled = true;
    });
  });
});
