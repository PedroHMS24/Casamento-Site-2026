const totalFotos = 500;

const gallery = document.getElementById("gallery");
const carouselTrack = document.getElementById("carouselTrack");

const imagens = [];

let fotoAtual = 0;

/* gerar imagens */
for(let i = 1; i <= totalFotos; i++){

    const nome = `foto${i}.jpg`;

    imagens.push(nome);

    /* carrossel */
    const carouselImg = document.createElement("img");
    carouselImg.src = `public/${nome}`;

    carouselImg.onclick = () => abrirModal(i - 1);

    carouselTrack.appendChild(carouselImg);

    /* galeria */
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

/* duplicação do carrossel */
for(let i = 1; i <= totalFotos; i++){

    const img = document.createElement("img");
    img.src = `public/foto${i}.jpg`;

    img.onclick = () => abrirModal(i - 1);

    carouselTrack.appendChild(img);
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

/* música */
const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

music.volume = 0.25;

function toggleMusic(){

    if(music.paused){

        music.play();
        musicButton.classList.add("playing");

    }else{

        music.pause();
        musicButton.classList.remove("playing");
    }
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