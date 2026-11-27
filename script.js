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
