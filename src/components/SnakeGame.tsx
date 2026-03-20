import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 80;
const TRAIL_LENGTH = 10;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setTrail([]);
    generateFood();
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food is eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        generateFood();
      } else {
        const tail = newSnake.pop();
        if (tail) {
          setTrail(prevTrail => [tail, ...prevTrail].slice(0, TRAIL_LENGTH));
        }
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameOver, isPaused]);

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="flex justify-between items-end w-full max-w-[400px] px-4">
        <div 
          className="text-4xl font-bold text-cyan text-glitch"
          data-text={`SCORE: ${score}`}
        >
          SCORE: {score}
        </div>
        <div className="text-[10px] font-mono text-magenta mb-2 animate-pulse">
          {isPaused ? 'SYSTEM_HALTED' : 'EXECUTING_GRID_0x1'}
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-cyan overflow-hidden glitch-border"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Grid Background */}
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
          <div key={i} className="border-[0.5px] border-cyan/10" />
        ))}

        {/* Trail */}
        {trail.map((segment, i) => (
          <div
            key={`trail-${i}`}
            className="absolute bg-magenta/30"
            style={{
              width: 20,
              height: 20,
              left: segment.x * 20,
              top: segment.y * 20,
              opacity: (TRAIL_LENGTH - i) / TRAIL_LENGTH,
              transform: `scale(${(TRAIL_LENGTH - i) / TRAIL_LENGTH})`,
            }}
          />
        ))}

        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`absolute ${
              i === 0 ? 'bg-cyan z-10 shadow-[0_0_10px_#00ffff]' : 'bg-magenta/80'
            }`}
            style={{
              width: 20,
              height: 20,
              left: segment.x * 20,
              top: segment.y * 20,
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute bg-magenta shadow-[0_0_15px_#ff00ff] animate-pulse"
          style={{
            width: 16,
            height: 16,
            left: food.x * 20 + 2,
            top: food.y * 20 + 2,
          }}
        />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 backdrop-blur-md">
            <h2 className="text-3xl font-bold text-magenta text-glitch mb-6" data-text="FATAL_ERROR">FATAL_ERROR</h2>
            <button
              onClick={resetGame}
              className="px-6 py-2 bg-cyan text-black font-bold hover:bg-magenta hover:text-white transition-all glitch-border"
            >
              REBOOT_SYSTEM
            </button>
          </div>
        )}

        {/* Start Overlay */}
        {isPaused && !gameOver && score === 0 && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20">
            <button
              onClick={() => setIsPaused(false)}
              className="px-8 py-3 bg-magenta text-black font-bold hover:bg-cyan transition-all glitch-border"
            >
              INITIALIZE_CORE
            </button>
            <p className="mt-4 text-cyan/60 font-mono text-[8px] tracking-widest">INPUT_DETECTED: ARROW_KEYS</p>
          </div>
        )}
      </div>
    </div>
  );
};
