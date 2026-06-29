// ============================================
// PARTICLE SYSTEM - AURORA EFFECT
// ============================================

(function() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = 150;
    let mouseX = null;
    let mouseY = null;
    let isMouseOnCanvas = false;

    // ============================================
    // RESIZE CANVAS
    // ============================================
    
    function resizeCanvas() {
        const hero = document.getElementById('hero');
        if (!hero) return;
        
        width = hero.offsetWidth;
        height = hero.offsetHeight;
        
        canvas.width = width;
        canvas.height = height;
    }

    // ============================================
    // PARTICLE CLASS
    // ============================================
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
            
            // Random color: orange/yellow spectrum
            const hue = 30 + Math.random() * 20; // 30-50 degrees (orange-yellow)
            this.color = `hsla(${hue}, 100%, 60%, ${this.opacity})`;
            
            // Glow size
            this.glowSize = this.size * 3;
        }
        
        update() {
            // Mouse interaction - attraction/repulsion
            if (isMouseOnCanvas && mouseX !== null && mouseY !== null) {
                const dx = this.x - mouseX;
                const dy = this.y - mouseY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    const force = (150 - distance) / 150;
                    const angle = Math.atan2(dy, dx);
                    
                    // Repel from mouse
                    const repelStrength = 0.02;
                    this.speedX += Math.cos(angle) * force * repelStrength;
                    this.speedY += Math.sin(angle) * force * repelStrength;
                }
            }
            
            // Random movement
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Add slight random drift
            this.speedX += (Math.random() - 0.5) * 0.01;
            this.speedY += (Math.random() - 0.5) * 0.01;
            
            // Limit speed
            const maxSpeed = 0.8;
            const speed = Math.sqrt(this.speedX * this.speedX + this.speedY * this.speedY);
            if (speed > maxSpeed) {
                this.speedX = (this.speedX / speed) * maxSpeed;
                this.speedY = (this.speedY / speed) * maxSpeed;
            }
            
            // Wrap around edges
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
            
            // Pulse opacity
            this.currentOpacity = this.opacity * (0.8 + 0.2 * Math.sin(Date.now() / 3000 + this.x));
        }
        
        draw() {
            // Glow
            const gradient = ctx.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, this.glowSize
            );
            
            gradient.addColorStop(0, `hsla(35, 100%, 70%, ${this.currentOpacity * 0.8})`);
            gradient.addColorStop(0.5, `hsla(35, 100%, 50%, ${this.currentOpacity * 0.3})`);
            gradient.addColorStop(1, `hsla(35, 100%, 50%, 0)`);
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.glowSize, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
            
            // Core
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(35, 100%, 80%, ${this.currentOpacity})`;
            ctx.fill();
        }
    }

    // ============================================
    // CONNECTING LINES
    // ============================================
    
    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    const opacity = (1 - distance / 120) * 0.3;
                    
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `hsla(35, 100%, 60%, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    // ============================================
    // ANIMATION LOOP
    // ============================================
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Update and draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Draw connecting lines
        drawLines();
        
        requestAnimationFrame(animate);
    }

    // ============================================
    // MOUSE TRACKING
    // ============================================
    
    function onMouseMove(e) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x >= 0 && x <= width && y >= 0 && y <= height) {
            mouseX = x;
            mouseY = y;
            isMouseOnCanvas = true;
        } else {
            isMouseOnCanvas = false;
        }
    }

    function onMouseLeave() {
        isMouseOnCanvas = false;
        mouseX = null;
        mouseY = null;
    }

    // ============================================
    // INITIALIZE
    // ============================================
    
    function init() {
        resizeCanvas();
        
        // Create particles
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
        
        // Event listeners
        window.addEventListener('resize', resizeCanvas);
        canvas.addEventListener('mousemove', onMouseMove);
        canvas.addEventListener('mouseleave', onMouseLeave);
        
        // Start animation
        animate();
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

console.log('✨ Particle System Initialized!');