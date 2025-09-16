<template>
  <div class="background-container">
    <canvas ref="canvas"></canvas>
    <div class="center-text">
      <h1>Huvytas Advertising</h1>
      <p>En mantenimiento</p>
    </div>
  </div>
</template>



<script>
export default {
  name: "Home",
  mounted() {
    const canvas = this.$refs.canvas;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let balls = [];

    for (let i = 0; i < 20; i++) {
      balls.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: 20 + Math.random() * 20,
        dx: (Math.random() - 0.5) * 2, 
        dy: (Math.random() - 0.5) * 2, 
      });
    }

    function draw() {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let ball of balls) {
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(173, 255, 47, 0.7)";
        ctx.shadowBlur = 100; 
        ctx.shadowColor = "limegreen";
        ctx.fill();

        ball.x += ball.dx;
        ball.y += ball.dy;

        if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
          ball.dx *= -1;
        }
        if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
          ball.dy *= -1;
        }
      }
    }

    function animate() {
      draw();
      requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  },
};
</script>

<style scoped>
  .background-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  canvas {
    display: block;
    filter: blur(20px) brightness(0.8);
  }

  .center-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    color: rgba(173, 255, 47, 0.9); 
    font-family: Arial, sans-serif;
    text-shadow: 0 0 15px rgba(173, 255, 47, 0.9); 
  }

  .center-text h1 {
    font-size: 4rem;
    margin: 0;
  }

  .center-text p {
    font-size: 1.5rem;
    margin-top: 10px;
  }
  </style>
