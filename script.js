document.addEventListener('DOMContentLoaded', () => {

    // --- Contador Regresivo para el Evento ---
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        // OJO: Los meses en JavaScript son de 0 a 11, así que 8 es Septiembre.
        const eventDate = new Date('2025-09-04T00:00:00').getTime();

        const countdownFunction = setInterval(() => {
            const now = new Date().getTime();
            const distance = eventDate - now;

            if (distance < 0) {
                clearInterval(countdownFunction);
                countdownElement.innerHTML = "¡El gran día ha llegado!";
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            countdownElement.innerHTML = `Faltan: ${days}d ${hours}h ${minutes}m ${seconds}s`;
        }, 1000);
    }

    // --- Animación de Revelado al Hacer Scroll ---
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150; // Distancia desde la parte inferior de la ventana para que el elemento se revele

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            } else {
                reveals[i].classList.remove('active');
            }
        }
    }

    window.addEventListener('scroll', reveal);
    reveal(); // Llama a la función una vez al cargar por si hay elementos visibles

    // --- Desplazamiento Suave para los Enlaces de Navegación ---
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});