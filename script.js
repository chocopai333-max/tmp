const themeToggleButton = document.querySelector(".theme-toggle");
const currentYear = document.querySelector("#year");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const storageKey = "studio-nova-theme";

const applyTheme = (theme) => {
  if (theme === "dark") {
    document.body.setAttribute("data-theme", "dark");
    return;
  }

  document.body.removeAttribute("data-theme");
};

const getInitialTheme = () => {
  const savedTheme = window.localStorage.getItem(storageKey);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const toggleTheme = () => {
  const nextTheme = document.body.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  window.localStorage.setItem(storageKey, nextTheme);
};

if (themeToggleButton) {
  applyTheme(getInitialTheme());
  themeToggleButton.addEventListener("click", toggleTheme);
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (formFeedback) {
      formFeedback.textContent =
        "데모 폼입니다. 실제 제출 기능은 이메일 서비스나 백엔드 API와 연결해 주세요.";
    }
  });
}
