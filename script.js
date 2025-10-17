// Сообщение в консоль для проверки
console.log("Сайт загружен успешно!");

// ====== ЭФФЕКТ ПЕЧАТАНИЯ ТЕКСТА ======
const typingElement = document.querySelector(".typing");
const phrases = [
  "Веб-разработчик 💻",
  "Создатель современных сайтов 🚀",
  "Изучаю HTML, CSS, JS и Python 🧠"
];
let phraseIndex = 0;
let charIndex = 0;
let typingSpeed = 80;
let deletingSpeed = 50;
let delayBetween = 1500;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];
  if (charIndex < currentPhrase.length) {
    typingElement.textContent += currentPhrase.charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, typingSpeed);
  } else {
    setTimeout(deleteEffect, delayBetween);
  }
}

function deleteEffect() {
  const currentPhrase = phrases[phraseIndex];
  if (charIndex > 0) {
    typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    setTimeout(deleteEffect, deletingSpeed);
  } else {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeEffect, 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
});

// ====== ТЁМНАЯ / СВЕТЛАЯ ТЕМА ======
const toggleButton = document.getElementById("theme-toggle");

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("light-theme")) {
    toggleButton.textContent = "☀️";
    localStorage.setItem("theme", "light");
  } else {
    toggleButton.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  }
});

// ====== СОХРАНЕНИЕ ВЫБОРА ПОЛЬЗОВАТЕЛЯ ======
window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    toggleButton.textContent = "☀️";
  }
});

// ====== АНИМАЦИИ ПРИ ПРОКРУТКЕ (С ЗАДЕРЖКОЙ) ======
const revealElements = document.querySelectorAll(".section, .project-card, .skill");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  revealElements.forEach((el, index) => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100 && !el.classList.contains("visible")) {
      el.classList.add("visible");
      // добавляем небольшую задержку в зависимости от позиции
      el.style.transitionDelay = `${index * 0.1}s`;
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
