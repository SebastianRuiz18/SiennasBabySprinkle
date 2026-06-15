document.addEventListener('DOMContentLoaded', () => {
    
    // CONFIGURACIÓN DEL COUNTDOWN
    // Fecha: 2 de Agosto, 2026 a las 10:00 AM PST (UTC-7)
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

    // RSVP TEMPORAL (Simulación limpia)
    const rsvpForm = document.getElementById('rsvp-form');
    const btnConfirm = document.getElementById('btn-confirm');
    const rsvpInstruction = document.getElementById('rsvp-instruction');
    const rsvpSuccess = document.getElementById('rsvp-success');

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', function(e) {
            e.preventDefault(); 

            const guestName = document.getElementById('guest-name').value;
            const attendance = document.querySelector('input[name="attendance"]:checked').value;

            btnConfirm.innerText = 'Enviando...';
            btnConfirm.style.pointerEvents = 'none'; 
            btnConfirm.style.opacity = '0.7';

            setTimeout(() => {
                rsvpForm.style.display = 'none';
                rsvpInstruction.style.display = 'none';
                
                rsvpSuccess.style.display = 'block';
                rsvpSuccess.style.animation = 'riseIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards';

                if (attendance === 'yes') {
                    rsvpSuccess.querySelector('.instruction-text').innerText = `¡Gracias, ${guestName}! Te esperamos para celebrar juntas.`;
                } else {
                    rsvpSuccess.querySelector('.instruction-text').innerText = `¡Gracias por avisar, ${guestName}! Te extrañaremos.`;
                }
            }, 1500);
        });
    }
});