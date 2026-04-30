const totalFotos = 500;

const gallery =
document.getElementById("gallery");

const carouselTrack =
document.getElementById("carouselTrack");

const music =
document.getElementById("bgMusic");

const imagens = [];

let fotoAtual = 0;

/* música */
window.addEventListener(
    "DOMContentLoaded",
    async ()=>{

        try{
            music.currentTime=0;
            music.volume=.25;
            await music.play();
        }catch(error){}
    }
);

document.addEventListener(
    "pointerdown",
    async ()=>{

        if(music.paused){

            try{
                await music.play();
            }catch(error){}
        }

    },
    { once:true }
);

/* gerar imagens */
for(let i=1;i<=totalFotos;i++){

    const nome=`foto${i}.jpg`;

    imagens.push(nome);

    /* carrossel */
    const img=
    document.createElement("img");

    img.src=`./public/${nome}`;

    img.onclick=
    ()=>abrirModal(i-1);

    carouselTrack.appendChild(img);

    /* galeria */
    const item=
    document.createElement("div");

    item.className=
    "gallery-item";

    item.innerHTML=`
        <img
            src="./public/${nome}"
            loading="lazy"
            onclick="abrirModal(${i-1})"
        >

        <a
            href="./public/${nome}"
            download
            class="photo-download"
        >
            Baixar
        </a>
    `;

    gallery.appendChild(item);
}

/* duplicação carrossel */
for(let i=1;i<=totalFotos;i++){

    const img=
    document.createElement("img");

    img.src=`./public/foto${i}.jpg`;

    carouselTrack.appendChild(img);
}

/* modal */
function abrirModal(index){

    fotoAtual=index;

    document.getElementById(
        "modal"
    ).style.display="block";

    atualizarModal();
}

function atualizarModal(){

    const src=
    `./public/${imagens[fotoAtual]}`;

    document.getElementById(
        "imgModal"
    ).src=src;

    document.getElementById(
        "downloadCurrent"
    ).href=src;
}

function fecharModal(){

    document.getElementById(
        "modal"
    ).style.display="none";
}

function proximaFoto(e){

    e.stopPropagation();

    fotoAtual++;

    if(
        fotoAtual>=imagens.length
    ){
        fotoAtual=0;
    }

    atualizarModal();
}

function fotoAnterior(e){

    e.stopPropagation();

    fotoAtual--;

    if(
        fotoAtual<0
    ){
        fotoAtual=
        imagens.length-1;
    }

    atualizarModal();
}

/* teclado */
document.addEventListener(
    "keydown",
    function(e){

        if(
            e.key==="ArrowRight"
        ){
            proximaFoto(e);
        }

        if(
            e.key==="ArrowLeft"
        ){
            fotoAnterior(e);
        }

        if(
            e.key==="Escape"
        ){
            fecharModal();
        }

    }
);

function baixarTudo(){

    window.location.href=
    "./public/fotos.rar";
}

function voltarTopo(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}