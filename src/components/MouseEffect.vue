<template>
  <canvas ref="canvas" class="fixed inset-0 pointer-events-none z-[9999]"></canvas>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const canvas = ref(null);
let ctx = null;
let animationFrameId = null;
let particles = [];
let mouse = { x: 0, y: 0 };
let lastMouse = { x: 0, y: 0 };

// Configuration for the effect
const config = {
  particleCount: 1, // Reduced for subtlety
  drag: 0.92,
  gravity: 0, // No gravity for futuristic float
  colors: [
    '#10b981', // emerald-500
    '#059669', // emerald-600
    '#34d399', // emerald-400
  ],
  size: { min: 3, max: 8 },
  life: { min: 40, max: 80 },
  speed: { min: 0.5, max: 2 }
};

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.life = Math.random() * (config.life.max - config.life.min) + config.life.min;
    this.maxLife = this.life;
    this.size = Math.random() * (config.size.max - config.size.min) + config.size.min;
    this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
    
    // Random velocity
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * (config.speed.max - config.speed.min) + config.speed.min;
    
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    
    // Rotation for futuristic feel
    this.angle = Math.random() * 360;
    this.spin = (Math.random() - 0.5) * 4;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vx *= config.drag;
    this.vy *= config.drag;
    this.life--;
    this.angle += this.spin;
    this.size *= 0.98;
  }

  draw(context) {
    context.save();
    context.translate(this.x, this.y);
    context.rotate((this.angle * Math.PI) / 180);
    
    // Lower opacity for "tidak terlalu terlihat"
    context.globalAlpha = (this.life / this.maxLife) * 0.3; 
    context.strokeStyle = this.color;
    context.lineWidth = 1;
    
    // Draw hollow square/diamond for futuristic look
    context.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size);
    
    context.restore();
  }
}

const resizeCanvas = () => {
  if (canvas.value) {
    canvas.value.width = window.innerWidth;
    canvas.value.height = window.innerHeight;
  }
};

const handleMouseMove = (e) => {
  lastMouse.x = mouse.x;
  lastMouse.y = mouse.y;
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  
  // Create particles on move
  // Only create if moved enough to avoid clumping
  const dist = Math.hypot(mouse.x - lastMouse.x, mouse.y - lastMouse.y);
  if (dist > 2) {
      for (let i = 0; i < config.particleCount; i++) {
        particles.push(new Particle(mouse.x, mouse.y));
      }
  }
};

const animate = () => {
  if (!ctx || !canvas.value) return;
  
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);
  
  // Update and draw particles
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].draw(ctx);
    
    // Optional: Draw faint connecting lines for "network" feel
    for (let j = i - 1; j >= 0; j--) {
        const p2 = particles[j];
        const dx = particles[i].x - p2.x;
        const dy = particles[i].y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 60) {
            ctx.beginPath();
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = (1 - dist / 60) * 0.1; // Very faint lines
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
        }
    }

    if (particles[i].life <= 0) {
      particles.splice(i, 1);
    }
  }
  
  animationFrameId = requestAnimationFrame(animate);
};

onMounted(() => {
  if (canvas.value) {
    ctx = canvas.value.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    animate();
  }
});

onUnmounted(() => {
  window.removeEventListener('resize', resizeCanvas);
  window.removeEventListener('mousemove', handleMouseMove);
  cancelAnimationFrame(animationFrameId);
});
</script>

<style scoped>
/* Ensure it doesn't block clicks */
canvas {
  pointer-events: none;
}
</style>
