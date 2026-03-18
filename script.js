// Función que se ejecuta al pulsar el botón
function checkPassword() {

  // Guarda lo que ha escrito el usuario
  const pass = document.getElementById("password").value;

  // Selecciona el elemento donde mostramos errores
  const error = document.getElementById("error");

  // Comprueba si la contraseña es correcta
  if (pass === "Papichulo") {

    // Si es correcta → va a la siguiente página
    window.location.href = "loading.html";

  } else {

    // Si es incorrecta → muestra mensaje
    error.textContent = "❌ Incorrecto... pista: Tú + canción de Bad Gyal 😏 (primera letra en mayúscula)";
  }
    // En móvil, hace scroll al input cuando se enfoca
  const passwordInput = document.getElementById("password");
  if(passwordInput){
    passwordInput.addEventListener('focus', () => {
      setTimeout(()=>{ passwordInput.scrollIntoView({behavior: "smooth", block: "center"}); }, 300);
    });
}
}
// Esto evita que el código se ejecute en otras páginas
if (window.location.pathname.includes("loading.html")) {

  // Selecciona el elemento donde se va a escribir el texto
  const textElement = document.getElementById("text");

  // Lista de frases que aparecerán una a una
  const lines = [
    "Iniciando sistema...",
    "Cargando recuerdos...",
    "Analizando datos...",
    "Detectando al mejor padre del mundo...",
    "Acceso concedido ✔"
  ];

  // Índice de la línea actual
  let lineIndex = 0;

  // Índice de la letra dentro de la línea
  let charIndex = 0;

  // Función que simula el efecto de escribir letra por letra
  function typeEffect() {

    // Si aún quedan líneas por mostrar
    if (lineIndex < lines.length) {

      // Si aún quedan letras en la línea actual
      if (charIndex < lines[lineIndex].length) {

        // Añade una letra al texto
        textElement.textContent += lines[lineIndex].charAt(charIndex);

        // Avanza a la siguiente letra
        charIndex++;

        // Vuelve a ejecutar la función después de un pequeño tiempo
        setTimeout(typeEffect, 40); // velocidad de escritura

      } else {

        // Cuando termina una línea → salto de línea
        textElement.textContent += "\n";

        // Pasa a la siguiente línea
        lineIndex++;

        // Reinicia el contador de letras
        charIndex = 0;

        // Pequeña pausa antes de empezar la siguiente línea
        setTimeout(typeEffect, 500);
      }

    } else {

      // Cuando termina TODO el texto...

      // Espera 1 segundo y cambia de página
      setTimeout(() => {
        window.location.href = "juego.html";
      }, 1000);
    }
  }

  // Lanza el efecto al cargar la página
  typeEffect();
}

if (window.location.pathname.includes("loading.html")){
  const confettiContainer = document.getElementById("confetti-container");
function launchConfetti() {
  const confettiCount = window.innerWidth < 480 ? 50 : 100; // menos piezas en móvil
  for(let i=0; i<confettiCount; i++){
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.backgroundColor = `hsl(${Math.random()*360}, 100%, 50%)`;
    confettiContainer.appendChild(confetti);
    setTimeout(()=>{ confetti.remove(); }, 3000);
  }
}
window.onload = launchConfetti;
}