const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

music.volume = 0.25;

function toggleMusic(){

    if(music.paused){

        music.play();

        musicButton.textContent = "❚❚ Pausar Música";
        musicButton.classList.add("playing");

    }else{

        music.pause();

        musicButton.textContent = "♫ Tocar Música";
        musicButton.classList.remove("playing");
    }
}