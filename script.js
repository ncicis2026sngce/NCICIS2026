// Conference start date (YYYY-MM-DDTHH:MM:SS). Leave as "" to hide the countdown.
const CONFERENCE_DATE = "2027-03-04T09:00:00";

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

// Countdown
const box = document.getElementById("countdown");
const target = CONFERENCE_DATE ? new Date(CONFERENCE_DATE).getTime() : NaN;
if (!isNaN(target) && target > Date.now()) {
  box.hidden = false;
  const tick = () => {
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    box.innerHTML = `<div><b>${d}</b><span>days</span></div><div><b>${h}</b><span>hours</span></div><div><b>${m}</b><span>minutes</span></div>`;
  };
  tick();
  setInterval(tick, 30000);
}