@ -17,11 +17,8 @@ let fotoAtual = 0;
async function tocarMusica(){

try{

music.volume=.25;

await music.play();

}catch(error){}

}
@ -43,7 +40,7 @@ tocarMusica,
{ once:true }
);

/* gerar fotos */
/* fotos */
for(let i=1;i<=totalFotos;i++){

const nome=`foto${i}.jpg`;
@ -51,7 +48,7 @@ const nome=`foto${i}.jpg`;
imagens.push(nome);

/* carrossel */
const carouselImg =
const carouselImg=
document.createElement("img");

carouselImg.src=
@ -65,7 +62,7 @@ carouselImg
);

/* galeria */
const item =
const item=
document.createElement("div");

item.className=
@ -89,10 +86,10 @@ gallery.appendChild(item);

}

/* duplicação para loop */
/* duplicação loop */
for(let i=1;i<=totalFotos;i++){

const clone =
const clone=
document.createElement("img");

clone.src=
