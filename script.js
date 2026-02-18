// Manual Dark Toggle
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("manual-dark");
  if (document.body.classList.contains("manual-dark")) {
    document.body.style.background = "#202124";
    document.body.style.color = "#e8eaed";
    toggle.textContent = "☀️";
  } else {
    document.body.style.background = "";
    document.body.style.color = "";
    toggle.textContent = "🌙";
  }
});

// Ripple Effect
const buttons = document.querySelectorAll(".ripple");

buttons.forEach(btn => {
  btn.addEventListener("click", function (e) {
    const circle = document.createElement("span");
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - btn.offsetLeft - diameter / 2}px`;
    circle.style.top = `${e.clientY - btn.offsetTop - diameter / 2}px`;
    btn.appendChild(circle);

    setTimeout(() => circle.remove(), 600);
  });
});
