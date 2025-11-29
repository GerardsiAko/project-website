function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (3+ Math.random() * 4) + 's';
    document.getElementById('hearts').appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

    setInterval(createHeart, 500);

    function toggleNote(card) {
        const note = card.querySelector('.note-hidden');
        note.style.display = note.style.display === 'block' ? 'none' : 'block';
    }

    window.addEventListener('load', () => {
        music.play();
        isPlaying = true;
        musicBtn.textContent = 'Pause Music ⏸️';
    });

    const music = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicToggle');
    let isPlaying = false;
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            music.pause();
            musicBtn.textContent = 'Play Music 🎵';
        } else {
            music.play();
            musicBtn.textContent = 'Pause Music ⏸️';
        }
        isPlaying = !isPlaying;
    });

    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.fontSize = '18px';
        sparkle.style.opacity = 1;
        sparkle.style.transition = 'opacity 1.5s linear';
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.style.opacity = 0, 50);
        setTimeout(() => sparkle.remove(), 2000);
    }
    setInterval(createSparkle, 1500);