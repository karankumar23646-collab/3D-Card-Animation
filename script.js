const card = document.querySelector(".card");
const btn = document.querySelector(".btn");

card.addEventListener("mousemove", (e) => {
  const rect = card.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = -(y - centerY) / 10;
  const rotateY = (x - centerX) / 10;

  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const percentX = (x / rect.width) * 100;
  const percentY = (y / rect.height) * 100;

  card.style.setProperty("--x", percentX + "%");
  card.style.setProperty("--y", percentY + "%");


  const btnRect = btn.getBoundingClientRect();
  const btnCenterX = btnRect.left + btnRect.width / 2;
  const btnCenterY = btnRect.top + btnRect.height / 2;

  const dx = e.clientX - btnCenterX;
  const dy = e.clientY - btnCenterY;

  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < 100) {
    btn.style.transform = `translate(${dx * 0.2}px, ${dy * 0.2}px)`;
  } else {
    btn.style.transform = `translate(0,0)`;
  }
});

card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateX(0) rotateY(0)";
  btn.style.transform = "translate(0,0)";
});