
// --- Script para ampliar imágenes ---
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.createElement('div');
  modal.classList.add('modal');
  modal.innerHTML = `
    <span class="close-btn">&times;</span>
    <div class="modal-content">
      <img id="modal-img" src="" alt="">
      <p id="modal-text"></p>
    </div>
  `;
  document.body.appendChild(modal);

  const modalImg = document.getElementById("modal-img");
  const modalText = document.getElementById("modal-text");
  const closeBtn = document.querySelector(".close-btn");

  document.querySelectorAll(".card img").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "flex";
      modalImg.src = img.src;
      const caption = img.nextElementSibling ? img.nextElementSibling.textContent : "";
      modalText.textContent = caption;
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
});
// --- Fin del script ---



