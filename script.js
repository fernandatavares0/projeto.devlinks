function toggleMode() {
  const html = document.documentElement;

  /* 
  if(html.classList.contains("light")) {
    html.classList.remove("light");
  } else {
    html.classList.add("light");
  }
 a condicional if e else é a mesma coisa que o toggle*/
  html.classList.toggle("light");

  const img = document.querySelector("#profile img"); /*seleciona a imagem do perfil*/
  if(html.classList.contains("light")) {  /*substitui a imagem do perfil*/
    img.setAttribute("src", "./assets/avatarnandarp2-borda-preta.png"); /*muda a imagem do perfil para a versão clara*/
    } else {
    img.setAttribute("src", "./assets/avatarnandarp.png"); /*muda a imagem do perfil para a versão escura*/
  }

  const alt = document.querySelector("#profile img");
  if(html.classList.contains("light")) { /*substitui o texto alternativo da imagem do perfil*/
  alt.setAttribute("alt", "Foto de nanda tutu relax"); /*muda o texto alternativo da imagem do perfil para a versão clara*/
  } else { 
  alt.setAttribute("alt", "Foto de nanda tutu"); /*muda o texto alternativo da imagem do perfil para a versão escura*/
  }
}

const music = document.querySelector("#background-music");
const musicToggle = document.querySelector("#music-toggle");
const musicIcon = musicToggle.querySelector("ion-icon");
const volumeControl = document.querySelector("#volume-control");

music.volume = Number(volumeControl.value);
volumeControl.addEventListener("input", () => {
  music.volume = Number(volumeControl.value);
});

function updateMusicToggle() {
  const isPlaying = !music.paused;
  const label = isPlaying ? "Pausar música" : "Tocar música";

  musicIcon.setAttribute("name", isPlaying ? "pause" : "play");
  musicToggle.setAttribute("aria-label", label);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.title = label;
}

function playMusic() {
  music.play().catch((error) => {
    updateMusicToggle();

    if (error.name === "NotAllowedError") {
      musicToggle.title = "Clique para tocar: reprodução automática bloqueada";
      return;
    }

    musicToggle.title = "Não foi possível reproduzir a música";
    console.error("Não foi possível reproduzir a música.", error);
  });
}

music.addEventListener("play", updateMusicToggle);
music.addEventListener("pause", updateMusicToggle);
music.addEventListener("error", () => {
  musicToggle.disabled = true;
  musicToggle.setAttribute("aria-label", "Música indisponível");
  musicToggle.title = "Não foi possível carregar o arquivo de áudio";
  console.error("Não foi possível carregar o arquivo de áudio.", music.error);
});

musicToggle.addEventListener("click", () => {
  if (music.paused) {
    playMusic();
  } else {
    music.pause();
  }
});

playMusic();
