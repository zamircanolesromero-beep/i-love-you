document.addEventListener('DOMContentLoaded', () => {
    // ===== Música de fondo con botón YouTube =====
    const musicaFondo = document.getElementById('musica-fondo');
    const playBtn = document.getElementById('play-music');

    playBtn.addEventListener('click', () => {
        musicaFondo.volume = 0.5;
        musicaFondo.play();
        playBtn.style.display = 'none';
    });

    // ===== Efecto de corazón =====
    const efectoCorazon = new Audio('audio/corazón.mp3');
    const messagesContainer = document.querySelector('.messages');

    // ===== Cargar mensajes desde JSON =====
    fetch('data/mensajes.json')
        .then(res => res.json())
        .then(data => {
            data.mensajes.forEach(msg => {
                const card = document.createElement('div');
                card.classList.add('message-card');
                card.textContent = msg;

                card.addEventListener('mouseenter', () => {
                    efectoCorazon.currentTime = 0;
                    efectoCorazon.play();
                });

                messagesContainer.appendChild(card);
            });
        });

    // ===== Corazones flotantes =====
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.animationDuration = 3 + Math.random() * 3 + 's';
        heart.style.fontSize = 10 + Math.random() * 30 + 'px';
        heart.textContent = '❤️❤️❤️❤️❤️';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }, 300);

    // ===== Corazones que siguen el dedo/cursor =====
    document.addEventListener('mousemove', e => {
        if (Math.random() > 0.1) {
            const cursorHeart = document.createElement('div');
            cursorHeart.classList.add('heart');
            cursorHeart.style.left = e.pageX + 'px';
            cursorHeart.style.top = e.pageY + 'px';
            cursorHeart.style.fontSize = 15 + Math.random() * 20 + 'px';
            cursorHeart.textContent = '❤️❤️';
            document.body.appendChild(cursorHeart);
            setTimeout(() => cursorHeart.remove(), 1000);
        }
    });
});
