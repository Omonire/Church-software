import React, { useRef, useEffect } from 'react';

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 500;
const PLAYER_RADIUS = 20;
const PLAYER_SPEED = 5;
const BALL_RADIUS = 12;
const FRICTION = 0.98;
const KICK_POWER = 1.2;

const FootballGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef({ x: CANVAS_WIDTH / 4, y: CANVAS_HEIGHT / 2 });
  const ballRef = useRef({
    x: CANVAS_WIDTH / 2,
    y: CANVAS_HEIGHT / 2,
    vx: 0,
    vy: 0
  });
  const keysRef = useRef<{ [key: string]: boolean }>({});
  const [score, setScore] = React.useState({ left: 0, right: 0 });

  const resetBall = () => {
    ballRef.current = {
      x: CANVAS_WIDTH / 2,
      y: CANVAS_HEIGHT / 2,
      vx: 0,
      vy: 0
    };
    playerRef.current = { x: CANVAS_WIDTH / 4, y: CANVAS_HEIGHT / 2 };
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.key] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const update = () => {
      const keys = keysRef.current;
      const player = playerRef.current;
      const ball = ballRef.current;

      // Move Player
      if (keys['w'] || keys['ArrowUp'] || keys['W']) player.y -= PLAYER_SPEED;
      if (keys['s'] || keys['ArrowDown'] || keys['S']) player.y += PLAYER_SPEED;
      if (keys['a'] || keys['ArrowLeft'] || keys['A']) player.x -= PLAYER_SPEED;
      if (keys['d'] || keys['ArrowRight'] || keys['D']) player.x += PLAYER_SPEED;

      // Player Boundaries
      player.x = Math.max(PLAYER_RADIUS, Math.min(CANVAS_WIDTH - PLAYER_RADIUS, player.x));
      player.y = Math.max(PLAYER_RADIUS, Math.min(CANVAS_HEIGHT - PLAYER_RADIUS, player.y));

      // Ball Physics
      ball.x += ball.vx;
      ball.y += ball.vy;
      ball.vx *= FRICTION;
      ball.vy *= FRICTION;

      // Ball Wall Collisions
      if (ball.x < BALL_RADIUS) {
        ball.x = BALL_RADIUS;
        ball.vx = -ball.vx * 0.5;
      } else if (ball.x > CANVAS_WIDTH - BALL_RADIUS) {
        ball.x = CANVAS_WIDTH - BALL_RADIUS;
        ball.vx = -ball.vx * 0.5;
      }

      if (ball.y < BALL_RADIUS) {
        ball.y = BALL_RADIUS;
        ball.vy = -ball.vy * 0.5;
      } else if (ball.y > CANVAS_HEIGHT - BALL_RADIUS) {
        ball.y = CANVAS_HEIGHT - BALL_RADIUS;
        ball.vy = -ball.vy * 0.5;
      }

      // Player-Ball Collision
      const dx = ball.x - player.x;
      const dy = ball.y - player.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const minDistance = PLAYER_RADIUS + BALL_RADIUS;

      if (distance < minDistance) {
        const angle = Math.atan2(dy, dx);
        const targetX = player.x + Math.cos(angle) * minDistance;
        const targetY = player.y + Math.sin(angle) * minDistance;

        // Push ball out
        ball.x = targetX;
        ball.y = targetY;

        // Transfer momentum
        ball.vx += Math.cos(angle) * KICK_POWER;
        ball.vy += Math.sin(angle) * KICK_POWER;
      }

      // Goal Detection
      if (ball.y > CANVAS_HEIGHT / 2 - 60 && ball.y < CANVAS_HEIGHT / 2 + 60) {
        if (ball.x <= BALL_RADIUS) {
          setScore(prev => ({ ...prev, right: prev.right + 1 }));
          resetBall();
        } else if (ball.x >= CANVAS_WIDTH - BALL_RADIUS) {
          setScore(prev => ({ ...prev, left: prev.left + 1 }));
          resetBall();
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Draw Field
      ctx.fillStyle = '#2d5a27';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Draw Field Lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 20, CANVAS_WIDTH - 40, CANVAS_HEIGHT - 40);

      // Center line
      ctx.beginPath();
      ctx.moveTo(CANVAS_WIDTH / 2, 20);
      ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT - 20);
      ctx.stroke();

      // Center circle
      ctx.beginPath();
      ctx.arc(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 60, 0, Math.PI * 2);
      ctx.stroke();

      // Goals
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 4;
      // Left Goal
      ctx.strokeRect(0, CANVAS_HEIGHT / 2 - 60, 20, 120);
      // Right Goal
      ctx.strokeRect(CANVAS_WIDTH - 20, CANVAS_HEIGHT / 2 - 60, 20, 120);

      // Draw Ball
      const ball = ballRef.current;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, BALL_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = 'white';
      ctx.fill();
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw Player
      const player = playerRef.current;
      ctx.beginPath();
      ctx.arc(player.x, player.y, PLAYER_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = '#3b82f6'; // Blue-500
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    const loop = () => {
      update();
      draw();
      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="flex flex-col items-center p-8 bg-gray-900 rounded-xl shadow-2xl">
      <div className="flex justify-between w-full max-w-[800px] mb-4 items-center">
        <h2 className="text-2xl font-bold text-white">CyberLive Football</h2>
        <div className="flex gap-8 text-3xl font-mono text-white bg-gray-800 px-6 py-2 rounded-lg border border-gray-700">
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase text-gray-500">Home</span>
            <span>{score.left}</span>
          </div>
          <div className="flex items-center text-gray-600">-</div>
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase text-gray-500">Away</span>
            <span>{score.right}</span>
          </div>
        </div>
        <button
          onClick={() => { setScore({ left: 0, right: 0 }); resetBall(); }}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-bold transition-colors"
        >
          Reset
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="rounded-lg shadow-inner"
      />
      <div className="mt-6 text-gray-400 text-sm">
        Use WASD or Arrow Keys to move
      </div>
    </div>
  );
};

export default FootballGame;
