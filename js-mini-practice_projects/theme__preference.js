function setLightOrDark() {
  // Step 1: Check if user has a saved theme
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    document.body.classList.add(savedTheme);
    return; // stop here if theme is already saved
  }

  // Step 2: If not saved, detect OS theme
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.add("light");
  }
}

// Step 3: Initialize theme on load
setLightOrDark();

// Step 4: Listen to OS theme change
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
  localStorage.removeItem("theme"); // clear user preference if OS theme changes
  setLightOrDark();
});

// Step 5: Handle toggle button click
let btn = document.querySelector("#toggleTheme");
btn.addEventListener("click", function () {
  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
    localStorage.setItem("theme", "light"); // save user's choice
  } else {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark"); // save user's choice
  }
});
