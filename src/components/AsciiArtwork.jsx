
import { useEffect, useRef } from 'react';
import './AsciiArtwork.css';
import artwork from '../assets/illustrations/retro-computer.png';

const COLUMNS = 110;
const ROWS = 39;
const CELL_WIDTH = 8;
const CELL_HEIGHT = 12;
const CHARS = ' .,:-=+*#%@';

export default function AsciiArtwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    canvas.width = COLUMNS * CELL_WIDTH;
    canvas.height = ROWS * CELL_HEIGHT;

    const source = document.createElement('canvas');
    source.width = COLUMNS;
    source.height = ROWS;

    const sourceCtx = source.getContext('2d', {
      willReadFrequently: true,
    });

    const img = new Image();
    img.src = artwork;

    let animationId;
    let startTime;
    let frame = 0;
    let disposed = false;

    const draw = (timestamp) => {
      if (disposed) return;

      if (!startTime) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / 3200,
        1
      );

      frame++;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const pixels = sourceCtx.getImageData(
        0, 0, COLUMNS, ROWS
      ).data;

      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLUMNS; x++) {
          const index = (y * COLUMNS + x) * 4;

          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];

          const brightness =
            (red * 0.299 + green * 0.587 + blue * 0.114);

          // Ignore the black background.
          if (brightness < 35) continue;

          // Reveal the artwork in a diagonal wave.
          const revealPoint =
            (x / COLUMNS) * 0.7 +
            (y / ROWS) * 0.3;

          if (revealPoint > progress) continue;

          const normalized = Math.sqrt(brightness / 255);

          let charIndex = Math.floor(
            normalized * (CHARS.length - 1)
          );

          // Gentle shimmer after the artwork is revealed.
          if (
            progress === 1 &&
            frame % 6 === 0 &&
            (x + y) % 9 === 0
          ) {
            charIndex = Math.min(
              charIndex + 1,
              CHARS.length - 1
            );
          }

          const character = CHARS[charIndex];

          if (character === ' ') continue;

        //   ctx.fillStyle = `rgb(${red}, ${green}, ${blue})`;
          ctx.fillStyle =` #523535`;
          

          ctx.fillText(
            character,
            x * CELL_WIDTH,
            y * CELL_HEIGHT
          );
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    img.onload = () => {
      if (disposed) return;

      sourceCtx.drawImage(
        img, 0, 0, COLUMNS, ROWS
      );

      ctx.font = 'bold 10px monospace';
      ctx.textBaseline = 'top';

      animationId = requestAnimationFrame(draw);
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      img.onload = null;
    };
  }, []);

  return (
    <div className="ascii-artwork">
      {/* <div className="artwork-label">
        <span>01 / CREATIVE PROCESS</span>
        <span>IDEAS → CODE</span>
      </div> */}

      <canvas
        ref={canvasRef}
        className="artwork-canvas"
        aria-label="Retro computer illustration forming from colored ASCII characters"
        role="img"
      />
        
      <p className="artwork-tagline">
        I love turning ideas into code <span>♡</span>
      </p>

      <p className="artwork-caption">
        a little imagination, a lot of creativity.
      </p>
    </div>
  );
}
