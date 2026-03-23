function showImages(label) {
  const display = document.getElementById("imageDisplay");
  display.innerHTML = "";

  const totalImages = 3;

  for (let i = 1; i <= totalImages; i++) {
    const img = document.createElement("img");
    img.src = `images/${label}/${i}.jpg`;
    img.className = "gallery-img";
    display.appendChild(img);
  }
}
