```javascript
const totalFotos = 400;
const pastaFotos = "public/";

const gallery =
document.getElementById("gallery");

const carouselTrack =
document.getElementById("carouselTrack");

const music =
document.getElementById("bgMusic");

const modal =
document.getElementById("modal");

const modalImage =
document.getElementById("imgModal");

const downloadCurrent =
document.getElementById("downloadCurrent");

const contadorModal =
document.getElementById("contadorModal");

const imagens = [];

let fotoAtual = 0;
let musicaIniciada = false;

/* música */
async function tocarMusica(){

if(musicaIniciada) return;

try{
music.volume=.35;
await music.play();
musicaIniciada=true;
}catch(error){}

}

window.addEventListener(
"load",
tocarMusica
);

document.addEventListener(
"click",
tocarMusica,
{once:true}
);

/* iniciar imagens */
function iniciarImagens(){

for(let i=1;i<=totalFotos;i++){
imagens.push(`foto${i}.jpg`);
}

}

/* galeria */
function criarGaleria(){

const fragment =
document.createDocumentFragment();

for(let i=0;i<imagens.length;i++){

const nome=imagens[i];

const item=
document.createElement("div");

item.className=
"gallery-item";

item.innerHTML=`
<img
src="${pastaFotos}${nome}"
loading="lazy"
alt="Foto ${i+1}"
onclick="abrirModal(${i})">

<a
href="${pastaFotos}${nome}"
download
class="photo-download">
Baixar
</a>
`;

fragment.appendChild(item);

}

gallery.appendChild(fragment);

}

/* carrossel */
function criarCarrossel(){

const fragment =
document.createDocumentFragment();

for(let i=0;i<imagens.length;i++){

const img=
document.createElement("img");

img.src=
`${pastaFotos}${imagens[i]}`;

img.loading="lazy";

img.onclick=()=>{
abrirModal(i);
};

fragment.appendChild(img);

}

carouselTrack.appendChild(fragment);

}

/* modal */
function abrirModal(index){

fotoAtual=index;

modal.style.display=
"block";

document.body.style.overflow=
"hidden";

atualizarModal();

}

function atualizarModal(){

const src=
`${pastaFotos}${imagens[fotoAtual]}`;

modalImage.src=src;

downloadCurrent.href=src;

if(contadorModal){
contadorModal.innerText=
`${fotoAtual+1} / ${totalFotos}`;
}

}

function fecharModal(){

modal.style.display=
"none";

document.body.style.overflow=
"auto";

}

function proximaFoto(e){

if(e) e.stopPropagation();

fotoAtual++;

if(
fotoAtual>=imagens.length
){
fotoAtual=0;
}

atualizarModal();

}

function fotoAnterior(e){

if(e) e.stopPropagation();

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
(e)=>{

if(
modal.style.display!=="block"
)return;

if(e.key==="ArrowRight"){
proximaFoto();
}

if(e.key==="ArrowLeft"){
fotoAnterior();
}

if(e.key==="Escape"){
fecharModal();
}

}
);

/* baixar tudo */
function baixarTudo(){

window.location.href=
`${pastaFotos}fotos.rar`;

}

/* topo */
function voltarTopo(){

window.scrollTo({
top:0,
behavior:"smooth"
});

}

/* fechar clicando fora */
modal.addEventListener(
"click",
(e)=>{

if(e.target===modal){
fecharModal();
}

}
);

/* iniciar */
iniciarImagens();
criarGaleria();
criarCarrossel();
```
