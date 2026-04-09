// effects.js - Effets visuels et animations

class EffectsManager {
    constructor() {
        this.confettiCanvas = document.getElementById('confettiCanvas');
        this.ctx = this.confettiCanvas?.getContext('2d');
        this.particles = [];
        this.initCursor();
    }

    initCursor() {
        const cursor = document.querySelector('.cursor-glow');
        if (!cursor) return;
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        
        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
        });
        
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });
    }

    showToast(message, type = 'success') {
    const toast = document.getElementById('toastMessage');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = `toast-message ${type} show`;
    
    // Ajout du type info
    if (type === 'info') {
        toast.style.background = '#3b82f6';
    }
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

    startConfetti() {
        if (!this.confettiCanvas) return;
        
        this.confettiCanvas.width = window.innerWidth;
        this.confettiCanvas.height = window.innerHeight;
        
        const colors = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#ef4444'];
        this.particles = [];
        
        for (let i = 0; i < 150; i++) {
            this.particles.push({
                x: Math.random() * this.confettiCanvas.width,
                y: Math.random() * this.confettiCanvas.height - this.confettiCanvas.height,
                size: Math.random() * 8 + 4,
                speedY: Math.random() * 8 + 4,
                speedX: Math.random() * 2 - 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5
            });
        }
        
        this.animateConfetti();
        
        setTimeout(() => {
            this.particles = [];
            if (this.ctx) this.ctx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
        }, 5000);
    }
    
    animateConfetti() {
        if (this.particles.length === 0 || !this.ctx) return;
        
        this.ctx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
        
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;
            
            if (p.y > this.confettiCanvas.height) {
                p.y = -p.size;
                p.x = Math.random() * this.confettiCanvas.width;
            }
            
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation * Math.PI / 180);
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
            this.ctx.restore();
        }
        
        requestAnimationFrame(() => this.animateConfetti());
    }
    
    animateCell(cellElement, type = 'correct') {
        if (!cellElement) return;
        
        if (type === 'correct') {
            cellElement.classList.add('correct-highlight');
            setTimeout(() => {
                cellElement.classList.remove('correct-highlight');
            }, 500);
        }
        
        // Effet de ripple
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.width = '100%';
        ripple.style.height = '100%';
        ripple.style.borderRadius = '50%';
        ripple.style.backgroundColor = 'rgba(99,102,241,0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.transition = 'transform 0.5s';
        ripple.style.pointerEvents = 'none';
        cellElement.style.position = 'relative';
        cellElement.appendChild(ripple);
        
        setTimeout(() => {
            ripple.style.transform = 'scale(2)';
            setTimeout(() => ripple.remove(), 500);
        }, 10);
    }
    
    playSound(type) {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            let frequency = 440;
            let duration = 0.2;
            
            if (type === 'correct') {
                frequency = 880;
            } else if (type === 'wrong') {
                frequency = 220;
                duration = 0.3;
            } else if (type === 'victory') {
                frequency = 1046.50;
                duration = 0.5;
            }
            
            oscillator.frequency.value = frequency;
            gainNode.gain.value = 0.2;
            oscillator.start();
            gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + duration);
            oscillator.stop(audioContext.currentTime + duration);
        } catch(e) {
            console.log("Audio non disponible");
        }
    }
    
    updateProgress(percentage) {
        const progressBar = document.getElementById('progressBarFill');
        const progressDisplay = document.getElementById('progressDisplay');
        
        if (progressBar) progressBar.style.width = percentage + '%';
        if (progressDisplay) progressDisplay.textContent = Math.round(percentage) + '%';
    }
    
    updateScore(score) {
        const scoreDisplay = document.getElementById('scoreDisplay');
        if (scoreDisplay) {
            scoreDisplay.textContent = score;
            scoreDisplay.style.transform = 'scale(1.2)';
            setTimeout(() => {
                scoreDisplay.style.transform = 'scale(1)';
            }, 200);
        }
    }
}

const effects = new EffectsManager();