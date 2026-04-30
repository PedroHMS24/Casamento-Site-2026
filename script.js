const totalFotos = 500;

const gallery = document.getElementById("gallery");
const carouselTrack = document.getElementById("carouselTrack");

const imagens = [];

let fotoAtual = 0;

/* gerar imagens */
for(let i = 1; i <= totalFotos; i++){

    const nome = `foto${i}.jpg`;

    imagens.push(nome);

    const carouselImg = document.createElement("img");
    carouselImg.src = `public/${nome}`;
    carouselImg.onclick = () => abrirModal(i - 1);

    carouselTrack.appendChild(carouselImg);

    const item = document.createElement("div");
    item.className = "gallery-item";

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

/* duplicar carrossel */
for(let i = 1; i <= totalFotos; i++){

    const img = document.createElement("img");
    img.src = `public/foto${i}.jpg`;

    img.onclick = () => abrirModal(i - 1);

    carouselTrack.appendChild(img);
}

/* música */
const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

music.volume = 0.18;

/* toca imediatamente quando intro acabar */
setTimeout(async () => {
    try{
        await music.play();
        musicButton.classList.add("playing");
    }catch(error){
        console.log("Autoplay bloqueado.");
    }
}, 1900);

/* botão música */
function toggleMusic(){

    if(music.paused){

        music.play();
        musicButton.classList.add("playing");

    }else{

        music.pause();
        musicButton.classList.remove("playing");
    }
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

/* fechar clicando fora */
window.onclick = function(event){

    const modal = document.getElementById("modal");

    if(event.target === modal){
        fecharModal();
    }
};

/* download geral */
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