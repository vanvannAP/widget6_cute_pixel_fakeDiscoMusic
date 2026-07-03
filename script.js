document.addEventListener('DOMContentLoaded', function() {
  // Elementos
  const horaEl = document.getElementById('hora');
  const cancionEl = document.getElementById('cancion');
  const progresoEl = document.getElementById('progreso');
  const btnPlay = document.getElementById('btn-play');
  const btnPause = document.getElementById('btn-pause');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');

  // Lista de canciones (nombres cute en inglés)
  const canciones = [
    '🌸 Cherry Blossom Breeze',
    '🍭 Sugar Rush',
    '🌙 Moonlit Melody',
    '🐱 Kitten Purr',
    '✨ Stardust Dream',
    '🧁 Cupcake Groove',
    '🌊 Ocean Whisper',
    '🍬 Candy Pop'
  ];

  let indiceCancion = 0;
  let reproduciendo = false;
  let progreso = 0;
  let intervaloProgreso = null;
  let intervaloHora = null;

  // Actualizar hora
  function actualizarHora() {
    const ahora = new Date();
    let horas = ahora.getHours();
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    const ampm = horas >= 12 ? 'PM' : 'AM';
    horas = horas % 12 || 12;
    horaEl.textContent = `${horas}:${minutos} ${ampm}`;
  }

  // Cambiar canción
  function cambiarCancion(delta) {
    indiceCancion = (indiceCancion + delta + canciones.length) % canciones.length;
    cancionEl.textContent = `🎵 ${canciones[indiceCancion]}`;
    // Reiniciar progreso
    progreso = 0;
    progresoEl.style.width = '0%';
    if (reproduciendo) {
      // Si está sonando, reiniciar la barra
      clearInterval(intervaloProgreso);
      iniciarProgreso();
    }
  }

  // Iniciar barra de progreso (simulada)
  function iniciarProgreso() {
    clearInterval(intervaloProgreso);
    intervaloProgreso = setInterval(() => {
      progreso += 0.5;
      if (progreso >= 100) {
        progreso = 100;
        progresoEl.style.width = '100%';
        clearInterval(intervaloProgreso);
        // Cuando termina, pasar a la siguiente canción automáticamente
        setTimeout(() => {
          cambiarCancion(1);
          if (reproduciendo) {
            // Reanudar reproducción con la nueva canción
            progreso = 0;
            progresoEl.style.width = '0%';
            iniciarProgreso();
          }
        }, 500);
        return;
      }
      progresoEl.style.width = progreso + '%';
    }, 100);
  }

  // Play
  function play() {
    if (reproduciendo) return;
    reproduciendo = true;
    btnPlay.textContent = '⏸';
    iniciarProgreso();
  }

  // Pause
  function pause() {
    if (!reproduciendo) return;
    reproduciendo = false;
    btnPlay.textContent = '▶';
    clearInterval(intervaloProgreso);
  }

  // Toggle play/pause
  function togglePlay() {
    if (reproduciendo) {
      pause();
    } else {
      play();
    }
  }

  // Anterior
  function prev() {
    if (reproduciendo) {
      clearInterval(intervaloProgreso);
    }
    cambiarCancion(-1);
    if (reproduciendo) {
      iniciarProgreso();
    }
  }

  // Siguiente
  function next() {
    if (reproduciendo) {
      clearInterval(intervaloProgreso);
    }
    cambiarCancion(1);
    if (reproduciendo) {
      iniciarProgreso();
    }
  }

  // Eventos
  btnPlay.addEventListener('click', togglePlay);
  btnPrev.addEventListener('click', prev);
  btnNext.addEventListener('click', next);

  // Inicializar
  actualizarHora();
  cancionEl.textContent = `🎵 ${canciones[0]}`;
  intervaloHora = setInterval(actualizarHora, 1000);

  // (Opcional) si quieres que empiece sonando al cargar, descomenta:
  // play();
});