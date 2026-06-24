document.addEventListener('DOMContentLoaded', () => {
    
    // CONFIGURACIÓN DEL COUNTDOWN
    const targetDate = new Date("2026-08-02T10:00:00-07:00").getTime();

    const countdownFunction = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = d < 10 ? '0' + d : d;
        document.getElementById("hours").innerText = h < 10 ? '0' + h : h;
        document.getElementById("minutes").innerText = m < 10 ? '0' + m : m;
        document.getElementById("seconds").innerText = s < 10 ? '0' + s : s;

        if (distance < 0) {
            clearInterval(countdownFunction);
            document.querySelector(".countdown-section").innerHTML = "<p class='countdown-label'>¡EL BABY SPRINKLE HA COMENZADO!</p>";
        }
    }, 1000);

    // RSVP INTEGRADO CON GOOGLE SHEETS
    const rsvpForm = document.getElementById('rsvp-form');
    const btnConfirm = document.getElementById('btn-confirm');
    const rsvpInstruction = document.getElementById('rsvp-instruction');
    const rsvpSuccess = document.getElementById('rsvp-success');

    // Pega tu URL de Google Apps Script dentro de las comillas
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzOwk3zG_RpvqZ7njaUwqAfXZip5SwYLHTbPZEqGinpqnywC0MRxLNvrGJ-kpKzsvBEVw/exec";

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', function(e) {
            e.preventDefault(); 

            const guestName = document.getElementById('guest-name').value;
            const attendance = document.querySelector('input[name="attendance"]:checked').value;

            // Cambiar estado del botón
            btnConfirm.innerText = 'Enviando...';
            btnConfirm.style.pointerEvents = 'none'; 
            btnConfirm.style.opacity = '0.7';

            // Preparar datos
            const formData = {
                guestName: guestName,
                attendance: attendance
            };

            // Enviar a Google
            fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Evita bloqueos de seguridad del navegador
                headers: {
                    'Content-Type': 'text/plain;charset=utf-8' // Crucial para que Google no lo bloquee
                },
                body: JSON.stringify(formData)
            })
            .then(() => {
                // Ocultar formulario
                rsvpForm.style.display = 'none';
                rsvpInstruction.style.display = 'none';
                
                // Mostrar éxito
                rsvpSuccess.style.display = 'block';
                rsvpSuccess.style.animation = 'riseIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards';

                // Mensaje personalizado
                if (attendance === 'yes') {
                    rsvpSuccess.querySelector('.instruction-text').innerText = `¡Gracias, ${guestName}! Te esperamos para celebrar.`;
                } else {
                    rsvpSuccess.querySelector('.instruction-text').innerText = `¡Gracias por avisar, ${guestName}! Te extrañaremos.`;
                }
            })
            .catch(error => {
                console.error('Error:', error);
                btnConfirm.innerText = 'Error, reintentar';
                btnConfirm.style.pointerEvents = 'auto'; 
                btnConfirm.style.opacity = '1';
            });
        });
    }
});