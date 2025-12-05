// Función para cambiar la animación
function cambiarAnimacion(nombreAnimacion) {
    // 1. Buscamos el elemento en el HTML por su ID
    const personaje = document.querySelector('#personaje');
    
    // 2. Verificamos que el personaje exista (buena práctica)
    if (!personaje) {
        console.error("No se encontró el modelo 3D con id='personaje'");
        return;
    }

    console.log("🎬 Reproduciendo animación: " + nombreAnimacion);
    
    // 3. Aplicamos el cambio de animación usando el componente animation-mixer
    personaje.setAttribute('animation-mixer', {
        clip: nombreAnimacion,      // Nombre exacto de la animación
        loop: 'repeat',             // Repetir infinitamente ('once' para una vez)
        crossFadeDuration: 0.4,     // Tiempo de transición suave (en segundos)
        timeScale: 1                // Velocidad normal (1)
    });
}