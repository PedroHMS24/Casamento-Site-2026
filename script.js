const totalFotos = 500; // altere para quantas fotos tiver
const gallery = document.getElementById("gallery");

/* cria as imagens automaticamente */
for (let i = 1; i <= totalFotos; i++) {
  const nome = `foto${i}.jpg`;

  const item = document.createElement("div");
  item.className = "gallery-item";

  item.innerHTML = `
    <img 
      src="public/${nome}" 
      alt="Foto ${i}" 
      loading="lazy"
      onclick="abrirModal(this)"
    >

    <a href="public/${nome}" download>
      <button class="download-btn">Baixar</button>
    </a>
  `;

  gallery.appendChild(item);
}

/* abre modal */
function abrirModal(imagem) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("imgModal");

  modal.style.display = "block";
  modalImg.src = imagem.src;
}

/* fecha modal */
function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

/* fecha clicando fora */
window.onclick = function (event) {
  const modal = document.getElementById("modal");

  if (event.target === modal) {
    fecharModal();
  }
};

/* baixar tudo */
function baixarTudo() {
  window.location.href = "public/fotos.rar";
}