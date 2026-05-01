```javascript id="f8m2ka"
const totalFotos = 400;
const pastaFotos = "./public/";
const loteInicial = 40;

const gallery = document.getElementById("gallery");
const carouselTrack = document.getElementById("carouselTrack");
const music = document.getElementById("bgMusic");
const modal = document.getElementById("modal");
const modalImage = document.getElementById("imgModal");
const downloadCurrent = document.getElementById("downloadCurrent");
const contadorModal = document.getElementById("contadorModal");

const imagens = [];

let fotoAtual = 0;
let musicaIniciada = false;
let carregadas = 0;

/* ==========================
MÚSICA
========================== */
async function tocarMusica() {
    if (musicaIniciada) return;

    try {
        music.volume = 0.35;
        await music.play();
        musicaIniciada = true;
    } catch (error) {}
}

window.addEventListener("load", tocarMusica);
document.addEventListener("touchstart", tocarMusica, { once: true });
document.addEventListener("click", tocarMusica, { once: true });

/* ==========================
CRIAR ARRAY DE IMAGENS
========================== */
function iniciarLista() {
    for (let i = 1; i <= totalFotos; i++) {
        imagens.push(`foto${i}.jpg`);
    }
}

/* ==========================
CRIAR CARD
========================== */
function criarCard(index) {
    const nome = imagens[index];

    const item = document.createElement("div");
    item.className = "gallery-item";

    item.innerHTML = `
        <img
            src="${pastaFotos}${nome}"
            loading="lazy"
            alt="Foto ${index + 1}"
            onclick="abrirModal(${index})"
            onerror="this.style.display='none'"
        />

        <a
            href="${pastaFotos}${nome}"
            download
            class="photo-download"
        >
            Baixar
        </a>
    `;

    gallery.appendChild(item);
}

/* ==========================
CARREGAR MAIS FOTOS
========================== */
function carregarMaisFotos() {
    const limite =
        Math.min(
            carregadas + loteInicial,
            totalFotos
        );

    for (
        let i = carregadas;
        i < limite;
        i++
    ) {
        criarCard(i);
    }

    carregadas = limite;
}

/* ==========================
INFINITE SCROLL
========================== */
window.addEventListener("scroll", () => {
    if (
        window.innerHeight +
        window.scrollY >=
        document.body.offsetHeight - 500
    ) {
        if (carregadas < totalFotos) {
            carregarMaisFotos();
        }
    }
});

/* ==========================
CARROSSEL
========================== */
function criarCarrossel() {
    const fragment =
        document.createDocumentFragment();

    for (let i = 0; i < 40; i++) {
        const img =
            document.createElement("img");

        img.src =
            `${pastaFotos}${imagens[i]}`;

        img.loading = "lazy";

        img.onclick = () =>
            abrirModal(i);

        fragment.appendChild(img);
    }

    carouselTrack.appendChild(fragment);
}

/* ==========================
MODAL
========================== */
function abrirModal(index) {
    fotoAtual = index;

    modal.style.display = "block";
    document.body.style.overflow = "hidden";

    atualizarModal();
}

function atualizarModal() {
    const src =
        `${pastaFotos}${imagens[fotoAtual]}`;

    modalImage.src = src;
    downloadCurrent.href = src;

    contadorModal.innerText =
        `${fotoAtual + 1} / ${totalFotos}`;

    preloadAdjacentes();
}

function fecharModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

function proximaFoto(e) {
    if (e) e.stopPropagation();

    fotoAtual++;

    if (fotoAtual >= imagens.length) {
        fotoAtual = 0;
    }

    atualizarModal();
}

function fotoAnterior(e) {
    if (e) e.stopPropagation();

    fotoAtual--;

    if (fotoAtual < 0) {
        fotoAtual =
            imagens.length - 1;
    }

    atualizarModal();
}

/* ==========================
PRELOAD
========================== */
function preloadAdjacentes() {
    const prox = new Image();
    const ant = new Image();

    prox.src =
        `${pastaFotos}${
            imagens[
                (fotoAtual + 1) %
                imagens.length
            ]
        }`;

    ant.src =
        `${pastaFotos}${
            imagens[
                (
                    fotoAtual - 1 +
                    imagens.length
                ) %
                imagens.length
            ]
        }`;
}

/* ==========================
TECLADO
========================== */
document.addEventListener(
    "keydown",
    (e) => {
        if (
            modal.style.display !== "block"
        ) return;

        if (e.key === "ArrowRight") {
            proximaFoto();
        }

        if (e.key === "ArrowLeft") {
            fotoAnterior();
        }

        if (e.key === "Escape") {
            fecharModal();
        }
    }
);

/* ==========================
SWIPE MOBILE
========================== */
let touchStartX = 0;
let touchEndX = 0;

modal.addEventListener(
    "touchstart",
    (e) => {
        touchStartX =
            e.changedTouches[0].screenX;
    }
);

modal.addEventListener(
    "touchend",
    (e) => {
        touchEndX =
            e.changedTouches[0].screenX;

        if (
            touchEndX <
            touchStartX - 50
        ) {
            proximaFoto();
        }

        if (
            touchEndX >
            touchStartX + 50
        ) {
            fotoAnterior();
        }
    }
);

/* ==========================
FECHAR FORA
========================== */
modal.addEventListener(
    "click",
    (e) => {
        if (e.target === modal) {
            fecharModal();
        }
    }
);

/* ==========================
DOWNLOAD ÁLBUM
========================== */
function baixarTudo() {
    window.location.href =
        `${pastaFotos}fotos.rar`;
}

/* ==========================
BOTÃO TOPO
========================== */
function voltarTopo() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* ==========================
INICIAR
========================== */
iniciarLista();
carregarMaisFotos();
criarCarrossel();
```
