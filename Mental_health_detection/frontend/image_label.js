const params = new URLSearchParams(window.location.search);
const label = params.get("label");

const title = document.getElementById("labelTitle");
const display = document.getElementById("imageDisplay");

title.innerText = label.replace(/_/g, " ").toUpperCase();

for (let i = 1; i <= 4; i++) {
  const img = document.createElement("img");
  img.src = `/images/${label}/${i}.jpg`;
  img.className = "gallery-img";
  display.appendChild(img);
}
