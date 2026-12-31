/* ========= EDIT SETTINGS HERE ========= */
// Social links: paste full URL between quotes. Empty = icon hidden.
// WhatsApp example: https://wa.me/ then country code + number, digits only
const CONFIG = {
  brandName: "AM TOP FASHION",
  launchDate: "2027-03-01T00:00:00+06:00", // YYYY-MM-DDTHH:MM:SS+06:00 (Bangladesh time)
  facebook: "",
  instagram: "",
  linkedin: "",
  youtube: "",
  whatsapp: "",
  alwaysAnimateIcons: true, // false = icons stay still when device has animation off
  developerName: "Wahid",
  developerUrl: "https://wahidit.top"
};
/* ====================================== */

const $ = (id) => document.getElementById(id);

// Apply settings to page
$("brand").textContent = CONFIG.brandName;
document.title = `${CONFIG.brandName} | Coming Soon`;
// Show only links that hold a real web address
document.querySelectorAll("[data-social]").forEach((link) => {
  const url = (CONFIG[link.dataset.social] || "").trim();
  if (/^https?:\/\/\S+$/i.test(url)) {
    link.href = url;
    link.parentElement.hidden = false;
  }
});
$("developer").textContent = CONFIG.developerName;
$("developer").href = CONFIG.developerUrl;

// Countdown
const target = new Date(CONFIG.launchDate).getTime();
let timer;

function update() {
  const left = target - Date.now();

  if (left <= 0) {
    clearInterval(timer);
    $("countdown").classList.add("hidden");
    $("heading").classList.add("hidden");
    $("live").classList.remove("hidden");
    return;
  }

  const total = Math.floor(left / 1000);
  const values = {
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60
  };
  for (const [id, value] of Object.entries(values)) {
    $(id).textContent = String(value).padStart(2, "0");
  }
}

if (Number.isNaN(target)) {
  console.error("Invalid launchDate in CONFIG");
} else {
  timer = setInterval(update, 1000);
  update();
}

/* Floating clothing icons (loop forever) */
const SHIRT = "M8 3 4 5 2 18l3 .5 2-9V21h10V9.5l2 9 3-.5L20 5l-4-2-4 3zM12 6v15";
const CLOTHES = [
  SHIRT,
  // joggers
  "M7 3h10l1 4-1.5 11h-3.5L12 9l-1 9H7.5L6 7zM6.5 6h11M7.5 18v3H11v-3M13 18v3h3.5v-3M11 6l-.5 3M13 6l.5 3",
  // jean pant
  "M6 3h12l1.5 18h-5L12 9 9.500 21h-5zM6 6h12M12 6v3M6 6c0 2 1 3 3 3M18 6c0 2-1 3-3 3",
  // denim shirt (two flap pockets)
  SHIRT + "M8 10h3v3l-1.5 1L8 13zM13 10h3v3l-1.5 1-1.5-1z",
  // polo t-shirt
  "M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3M8 3l1.5 4L12 5l2.500 2L16 3zM12 5v7"
];

let layer = document.getElementById("clothing");
if (!layer) {
  // Create the layer if index.html does not have it
  layer = document.createElement("div");
  layer.id = "clothing";
  layer.setAttribute("aria-hidden", "true");
  document.body.prepend(layer);
}
{
  layer.classList.toggle("motion", CONFIG.alwaysAnimateIcons);
  const count = window.innerWidth < 640 ? 10 : 20;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "float-icon";
    el.style.left = `${i * (94 / count) + Math.random() * 3}%`;
    el.style.setProperty("--y", `${8 + ((i * 37) % 80)}%`); // position when motion is off
    el.style.width = `${30 + Math.random() * 32}px`;
    el.style.animationDuration = `${18 + Math.random() * 16}s`;
    el.style.animationDelay = `${-Math.random() * 34}s`;
    el.innerHTML = `<svg viewBox="0 0 24 24"><path d="${CLOTHES[i % CLOTHES.length]}"/></svg>`;
    layer.appendChild(el);
  }
}
