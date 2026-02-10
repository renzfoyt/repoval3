function showForm(divId) {
    document.querySelectorAll(".elementsBox").forEach(div => div.classList.remove("active"));
    document.getElementById(divId).classList.add("active");

}

let size = 16;
function makeBigger() {
    size += 20;
    document.getElementById("growBtn").style.fontSize = size + "px";
}

function switchImage() {
    var image = document.getElementById("imgWave1");
    image.src = "photos/chiikawa rejected 1.gif";
}

function hideText() {
    document.getElementById("response").style.display = "none";
    document.getElementById("chikaDialogueid1").style.display = "none";
}

const clickSound = new Audio('music/click-sound-effect_xA7yjy7I.mp3');
const buttons = document.querySelectorAll('.sound-btn');

buttons.forEach(button => {
    button.addEventListener('click', () => {

        clickSound.pause();
        clickSound.currentTime = 0;

     
        clickSound.play();
    });
});

function changeSong(songId) {
  // 1. Stop all audio
  const audios = document.querySelectorAll('audio');
  audios.forEach(audio => {
    audio.pause();
    audio.currentTime = 0; // Reset to start
  });

  // 2. Play the selected song
  const selectedSong = document.getElementById(songId);
  if (selectedSong) {
    selectedSong.play();
  }
}