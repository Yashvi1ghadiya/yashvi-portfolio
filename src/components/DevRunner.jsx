
import { useEffect, useRef, useState } from 'react';
import './DevRunner.css';

const WIDTH = 640;
const HEIGHT = 220;

export default function DevRunner() {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);
  const gameRef = useRef(null);

  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const createGame = () => ({
    dinosaur: {
      x: 65,
      y: 157,
      width: 34,
      height: 38,
      velocityY: 0,
      jumping: false,
    },
    obstacles: [],
    speed: 5,
    score: 0,
    spawnTimer: 0,
    gameOver: false,
    lastTime: 0,
    animationTime: 0,
  });

  const jump = () => {
    const game = gameRef.current;

    if (!game || game.gameOver) return;

    const dino = game.dinosaur;

    if (!dino.jumping) {
      dino.velocityY = -12;
      dino.jumping = true;
    }
  };

  const restartGame = () => {
    setScore(0);
    setGameOver(false);
   };

  // Keyboard controls
  useEffect(() => {
    if (gameOver) return;
    const handleKeyDown = (event) => {
      if (
        event.code === 'Space' ||
        event.code === 'ArrowUp'
      ) {
        if (
          event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            ['INPUT', 'TEXTAREA', 'BUTTON'].includes(event.target.tagName))
        ) {
          return;
        }

        event.preventDefault();
        jump();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Game animation
  useEffect(() => {

    if (gameOver) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    gameRef.current = createGame();

    const drawDinosaur = (dino, time) => {
      const { x, y } = dino;

      ctx.fillStyle = '#383B35';

      // Body
      ctx.fillRect(x + 5, y + 12, 23, 19);

      // Head
      ctx.fillRect(x + 19, y, 17, 18);

      // Eye
      ctx.fillStyle = '#F3EBDD';
      ctx.fillRect(x + 29, y + 5, 3, 3);

      // Tail
      ctx.fillStyle = '#383B35';
      ctx.fillRect(x, y + 16, 8, 6);

      // Legs
      if (!dino.jumping) {
        const step = Math.floor(time / 100) % 2;

        ctx.fillRect(x + 9, y + 29, 5, step ? 9 : 5);
        ctx.fillRect(x + 23, y + 29, 5, step ? 5 : 9);
      } else {
        ctx.fillRect(x + 9, y + 29, 5, 7);
        ctx.fillRect(x + 23, y + 29, 5, 7);
      }
    };

    const drawCactus = (obstacle) => {
      ctx.fillStyle = '#89947A';

      ctx.fillRect(
        obstacle.x + 7,
        obstacle.y,
        10,
        obstacle.height
      );

      ctx.fillRect(obstacle.x, obstacle.y + 13, 8, 5);
      ctx.fillRect(obstacle.x, obstacle.y + 8, 5, 10);

      ctx.fillRect(
        obstacle.x + 16,
        obstacle.y + 21,
        8,
        5
      );

      ctx.fillRect(
        obstacle.x + 19,
        obstacle.y + 16,
        5,
        10
      );
    };

    const draw = () => {
      const game = gameRef.current;

      if (!game || game.gameOver) return;

      ctx.clearRect(0, 0, WIDTH, HEIGHT);

      // Background
    //   ctx.fillStyle = '#F3EBDD';
    //   ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

      // Ground
      ctx.strokeStyle = '#B5A992';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 196);
      ctx.lineTo(WIDTH, 196);
      ctx.stroke();

      // Ground details
      ctx.fillStyle = '#B5A992';

      for (let i = 0; i < WIDTH; i += 65) {
        const offset = (game.score * 2) % 65;
        ctx.fillRect(i - offset, 202, 14, 2);
      }

      // Obstacles
      game.obstacles.forEach(drawCactus);

      // Dinosaur
      drawDinosaur(game.dinosaur, game.animationTime);

      // Score
      ctx.fillStyle = '#777063';
      ctx.font = '11px monospace';
      ctx.fillText('DEV RUNNER', 15, 22);
    };

    const update = (timestamp) => {
      const game = gameRef.current;

      if (!game || game.gameOver) return;

      const delta = game.lastTime
        ? Math.min((timestamp - game.lastTime) / 16.67, 2)
        : 1;

      game.lastTime = timestamp;
      game.animationTime = timestamp;

      const dino = game.dinosaur;

      // Jump physics
      dino.y += dino.velocityY * delta;
      dino.velocityY += 0.65 * delta;

      if (dino.y >= 157) {
        dino.y = 157;
        dino.velocityY = 0;
        dino.jumping = false;
      }

      // Spawn obstacles
      game.spawnTimer -= delta;

      if (game.spawnTimer <= 0) {
        game.obstacles.push({
          x: WIDTH,
          y: 169,
          width: 24,
          height: 27,
        });

        game.spawnTimer = 85 + Math.random() * 55;
      }

      // Move obstacles
      game.obstacles.forEach((obstacle) => {
        obstacle.x -= game.speed * delta;
      });

      game.obstacles = game.obstacles.filter(
        (obstacle) => obstacle.x > -40
      );

      // Collision detection
      game.obstacles.forEach((obstacle) => {
        const hit =
          dino.x + 29 > obstacle.x + 3 &&
          dino.x + 5 < obstacle.x + 20 &&
          dino.y + 32 > obstacle.y + 4;

        if (hit) {
          game.gameOver = true;
          setGameOver(true);
        }
      });

      // Score and speed
      if (!game.gameOver) {
        game.score += delta * 0.15;
        game.speed = Math.min(5 + game.score / 100, 9);

        const newScore = Math.floor(game.score);

        if (newScore !== Math.floor(game.score - delta * 0.15)) {
          setScore(newScore);
        }
      }

      draw();

      if (!game.gameOver) {
        frameRef.current = requestAnimationFrame(update);
      }
    };

    draw();
    frameRef.current = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(frameRef.current);
    };
  }, [gameOver]);

  return (
    <div className="dev-runner">

      <div className="runner-header">
        <span className="runner-logo">Yashvi.EXE</span>
        <span className="runner-score">
          SCORE: {String(score).padStart(4, '0')}
        </span>
      </div>

      <div className="runner-game">
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          onPointerDown={jump}
          aria-label="Dinosaur runner game. Press space or click to jump."
        />

        {gameOver && (
          <div className="runner-overlay">
            <span>GAME OVER</span>
            <button onClick={restartGame}>
              ↻ TRY AGAIN
            </button>
          </div>
        )}
      </div>

      <div className="runner-footer">
        <span>SPACE / CLICK TO JUMP</span>
        <span>AVOID THE BUGS</span>
      </div>

    </div>
  );
}
