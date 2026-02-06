function yesClicked() {
  document.body.innerHTML = `
    <div style="text-align:center;">
      <h1>💖 YAY!!! 💖</h1>
      <h2>Best decision ever 😘</h2>
      <img src="images.jpg" width="300">
      <h3>I love you ❤️</h3>
    </div>
  `;
}

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 80 + "vw";
  noBtn.style.top = Math.random() * 80 + "vh";
});