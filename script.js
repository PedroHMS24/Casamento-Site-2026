const totalFotos = 500;
const gallery = document.getElementById("gallery");

let fotoAtual = 0;
let slideAtual = 0;

const imagens = [];

/* GALERIA */
for(let i = 1; i <= totalFotos; i++){

    const nome = `foto${i}.jpg`;

    imagens.push(nome);

    const item = document.createElement("div");
    item.className = "gallery-item";

    item.style.animationDelay = `${i * 0.03}s`;

    item.innerHTML = `
        <img
            src="public/${nome}"
            alt="Foto ${i}"
            loading="lazy"
            onclick="abrirModal(${i - 1})"
        >

        <a href="public/${nome}" download>
            <button class="download-btn">
                Baixar
            </button>
        </a>
    `;

    gallery.appendChild(item);
}

/* MODAL */
function abrirModal(index){
    fotoAtual = index;

    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("imgModal");

    modal.style.display = "block";
    modalImg.src = `public/${imagens[fotoAtual]}`;
}

function fecharModal(){
    document.getElementById("modal").style.display = "none";
}

function proximaFoto(event){
    if(event) event.stopPropagation();

    fotoAtual++;

    if(fotoAtual >= imagens.length){
        fotoAtual = 0;
    }

    atualizarModal();
}

function fotoAnterior(event){
    if(event) event.stopPropagation();

    fotoAtual--;

    if(fotoAtual < 0){
        fotoAtual = imagens.length - 1;
    }

    atualizarModal();
}

function atualizarModal(){
    document.getElementById("imgModal").src =
        `public/${imagens[fotoAtual]}`;
}

/* FECHAR CLICANDO FORA */
window.onclick = function(event){
    const modal = document.getElementById("modal");

    if(event.target === modal){
        fecharModal();
    }
};

/* TECLADO */
document.addEventListener("keydown", function(event){

    const modal = document.getElementById("modal");

    if(modal.style.display === "block"){

        if(event.key === "ArrowRight"){
            proximaFoto();
        }

        if(event.key === "ArrowLeft"){
            fotoAnterior();
        }

        if(event.key === "Escape"){
            fecharModal();
        }
    }
});

/* SLIDESHOW */
setInterval(() => {

    slideAtual++;

    if(slideAtual >= imagens.length){
        slideAtual = 0;
    }

    document.getElementById("slideshow-image").src =
        `public/${imagens[slideAtual]}`;

}, 3500);

/* CONTADOR */
function atualizarContador(){

    const dataEvento = new Date("2026-04-30T00:00:00");
    const agora = new Date();

    const diferenca = dataEvento - agora;

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    document.getElementById("countdown").innerText =
        `${dias} dias para o grande dia`;
}

setInterval(atualizarContador, 1000);
atualizarContador();

/* BAIXAR TODAS */
function baixarTudo(){
    window.location.href = "public/fotos.rar";
}

/* VOLTAR TOPO */
function voltarTopo(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}