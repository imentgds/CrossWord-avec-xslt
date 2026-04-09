// effects.js - Effets visuels et animations

const effects = {
    showToast(msg, type) {
        const toast = document.getElementById('toastMessage');
        if (!toast) return;
        toast.textContent = msg;
        toast.className = `toast-message ${type} show`;
        setTimeout(() => toast.classList.remove('show'), 3000);
    },
    
    updateScore(score) {
        const scoreDisplay = document.getElementById('scoreDisplay');
        if (scoreDisplay) scoreDisplay.textContent = Math.floor(score);
    },
    
    updateProgress(percent) {
        const fill = document.getElementById('progressBarFill');
        const display = document.getElementById('progressDisplay');
        if (fill) fill.style.width = percent + '%';
        if (display) display.textContent = Math.round(percent) + '%';
    },
    
    animateCell(cell, type) {
        if (!cell) return;
        cell.classList.add('correct-highlight');
        setTimeout(() => cell.classList.remove('correct-highlight'), 500);
    },
    
    startConfetti() {
        const canvas = document.getElementById('confettiCanvas');
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const ctx = canvas.getContext('2d');
        let particles = [];
        for (let i = 0; i < 100; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                size: Math.random() * 6 + 3,
                speedY: Math.random() * 6 + 3,
                speedX: Math.random() * 2 - 1,
                color: ['#6366f1', '#ec4899', '#10b981', '#f59e0b'][Math.floor(Math.random()*4)]
            });
        }
        function animate() {
            if (!canvas.parentNode) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let alive = false;
            particles.forEach(p => {
                p.y += p.speedY;
                p.x += p.speedX;
                if (p.y < canvas.height) alive = true;
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, p.size, p.size);
            });
            if (alive) requestAnimationFrame(animate);
            else ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        animate();
        setTimeout(() => particles = [], 3000);
    }
};