// SUPER DODGE - MOVES FOREVER, NEVER DISAPPEARS!
function moveButton() {
    const btn = document.getElementById('no');
    const rect = btn.getBoundingClientRect();
    
    // Keep it on screen - random position but safe bounds
    const maxX = window.innerWidth - rect.width - 20;
    const maxY = window.innerHeight - rect.height - 20;
    const x = 20 + Math.random() * (maxX - 40); // 20px padding
    const y = 20 + Math.random() * (maxY - 40);
    
    // Smooth move with shake
    btn.style.position = 'fixed';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
    btn.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    btn.style.transform = 'translateX(0)';
    
    // Quick shake then settle
    btn.style.transform = 'translateX(10px)';
    setTimeout(() => {
        btn.style.transform = 'translateX(-5px)';
    }, 100);
    setTimeout(() => {
        btn.style.transform = 'translateX(0)';
    }, 200);
}

// ALL EVENTS → DODGE ONLY (NO DISAPPEAR!)
const noBtn = document.getElementById('no');
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveButton();
});
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});

// INTERACTIVE HEART (unchanged)
document.getElementById('heart-icon').addEventListener('click', function() {
    this.style.transform = 'scale(1.5) rotate(360deg)';
    setTimeout(() => {
        this.style.transform = 'scale(1) rotate(0deg)';
    }, 500);
    
    for(let i = 0; i < 20; i++) {
        setTimeout(() => createHeartExplosion(), i * 100);
    }
});

function createHeartExplosion() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: fixed;
        left: 50%;
        top: 50%;
        font-size: 30px;
        pointer-events: none;
        z-index: 30;
        animation: explodeHeart 2s ease-out forwards;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2000);
}

// Music
const music = document.getElementById('bg-music');
let hasInteracted = false;

function playMusic() {
    if (!hasInteracted) {
        music.volume = 0.3;
        music.play().catch(() => {});
        hasInteracted = true;
    }
}

document.addEventListener('click', playMusic);
document.addEventListener('touchstart', playMusic);

// Sparkle trail
document.addEventListener('mousemove', (e) => {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 6px;
        height: 6px;
        background: #fff;
        border-radius: 50%;
        pointer-events: none;
        z-index: 20;
        animation: sparkleFade 0.6s ease-out forwards;
    `;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 600);
});