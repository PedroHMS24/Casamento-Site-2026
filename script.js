const totalFotos = 500;
const gallery = document.getElementById("gallery");

let fotoAtual = 0;
let slideAtual = 0;

const imagens = [];

/* cria galeria */
for(let i = 1; i <= totalFotos; i++){

    const nome = `foto${i}.jpg`;

    imagens.push(nome);

    const item = document.createElement("div");
    item.className = "gallery-item";

    item.style.animationDelay = `${i * 0.02}s`;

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

/* modal */
function abrirModal(index){
    fotoAtual = index;

    document.getElementById("modal").style.display = "block";

    atualizarModal();
}

function atualizarModal(){
    document.getElementById("imgModal").src =
        `public/${imagens[fotoAtual]}`;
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

/* teclado */
document.addEventListener("keydown", function(event){

    if(event.key === "ArrowRight"){
        proximaFoto();
    }

    if(event.key === "ArrowLeft"){
        fotoAnterior();
    }

    if(event.key === "Escape"){
        fecharModal();
    }
});

/* clicar fora fecha */
window.onclick = function(event){

    const modal = document.getElementById("modal");

    if(event.target === modal){
        fecharModal();
    }
};

/* slideshow rápido */
setInterval(() => {

    slideAtual++;

    if(slideAtual >= imagens.length){
        slideAtual = 0;
    }

    document.getElementById("slideshow-image").src =
        `public/${imagens[slideAtual]}`;

}, 1800);

/* baixar tudo */
function baixarTudo(){
    window.location.href = "public/fotos.rar";
}

/* topo */
function voltarTopo(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}