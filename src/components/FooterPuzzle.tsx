import { useCallback, useEffect, useState, type KeyboardEvent } from 'react';
import { Check, RotateCcw, Shuffle } from 'lucide-react';
import { Reveal } from './Reveal';

const SOLVED_BOARD = [1, 2, 3, 4, 5, 6, 7, 8, 0];

function isBoardSolved(board: number[]): boolean {
  return board.every((val, idx) => val === SOLVED_BOARD[idx]);
}

function getAdjacentIndices(emptyIdx: number): number[] {
  const row = Math.floor(emptyIdx / 3);
  const col = emptyIdx % 3;
  const neighbors: number[] = [];
  if (row > 0) neighbors.push(emptyIdx - 3);
  if (row < 2) neighbors.push(emptyIdx + 3);
  if (col > 0) neighbors.push(emptyIdx - 1);
  if (col < 2) neighbors.push(emptyIdx + 1);
  return neighbors;
}

/**
 * Generates a guaranteed solvable 3x3 sliding puzzle by walking backwards
 * from the solved state with valid moves (no immediate backtrack).
 */
function createSolvableBoard(steps = 30): number[] {
  const board = [...SOLVED_BOARD];
  let emptyIdx = 8;
  let prevIdx = -1;

  for (let i = 0; i < steps; i++) {
    const candidates = getAdjacentIndices(emptyIdx).filter((n) => n !== prevIdx);
    const nextIdx = candidates[Math.floor(Math.random() * candidates.length)];
    board[emptyIdx] = board[nextIdx];
    board[nextIdx] = 0;
    prevIdx = emptyIdx;
    emptyIdx = nextIdx;
  }

  // Ensure it doesn't accidentally land back on solved
  if (isBoardSolved(board)) {
    const firstMove = getAdjacentIndices(emptyIdx)[0];
    board[emptyIdx] = board[firstMove];
    board[firstMove] = 0;
  }

  return board;
}

export function FooterPuzzle() {
  const [board, setBoard] = useState<number[]>(() => createSolvableBoard(18));
  const [moves, setMoves] = useState(0);
  const [lastMovedTile, setLastMovedTile] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);

  const handleShuffle = useCallback(() => {
    setBoard(createSolvableBoard(28));
    setMoves(0);
    setSolved(false);
    setLastMovedTile(null);
  }, []);

  const handleReset = useCallback(() => {
    setBoard(createSolvableBoard(14));
    setMoves(0);
    setSolved(false);
    setLastMovedTile(null);
  }, []);

  const tryMoveIndex = useCallback(
    (tileIdx: number) => {
      if (solved) return;
      const emptyIdx = board.indexOf(0);
      const neighbors = getAdjacentIndices(emptyIdx);
      if (!neighbors.includes(tileIdx)) return;

      const movedValue = board[tileIdx];
      const next = [...board];
      next[emptyIdx] = movedValue;
      next[tileIdx] = 0;

      setBoard(next);
      setMoves((m) => m + 1);
      setLastMovedTile(movedValue);
      if (isBoardSolved(next)) {
        setSolved(true);
      }
    },
    [board, solved],
  );

  // Brief settle reset for tactile tile pulse
  useEffect(() => {
    if (lastMovedTile === null) return;
    const t = window.setTimeout(() => setLastMovedTile(null), 220);
    return () => window.clearTimeout(t);
  }, [lastMovedTile]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const emptyIdx = board.indexOf(0);
    const row = Math.floor(emptyIdx / 3);
    const col = emptyIdx % 3;
    let sourceIdx: number | null = null;

    if (event.key === 'ArrowUp' || event.key.toLowerCase() === 'w') {
      // Slide tile below UP into empty slot
      if (row < 2) sourceIdx = emptyIdx + 3;
    } else if (event.key === 'ArrowDown' || event.key.toLowerCase() === 's') {
      // Slide tile above DOWN into empty slot
      if (row > 0) sourceIdx = emptyIdx - 3;
    } else if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') {
      // Slide tile right LEFT into empty slot
      if (col < 2) sourceIdx = emptyIdx + 1;
    } else if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') {
      // Slide tile left RIGHT into empty slot
      if (col > 0) sourceIdx = emptyIdx - 1;
    }

    if (sourceIdx !== null) {
      event.preventDefault();
      tryMoveIndex(sourceIdx);
    }
  };

  return (
    <section
      aria-label="Interactive sliding puzzle"
      className="relative py-12 sm:py-16 border-t border-white/[0.06]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8 lg:px-10">
        <Reveal>
          <div className="mx-auto max-w-[760px] glass-panel rounded-[22px] p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8">
              {/* Left info & controls */}
              <div className="flex-1 text-center sm:text-left">
                <p className="text-[12px] font-medium text-[#BFA0F2] tracking-[0.06em] mb-1.5">
                  Before you go
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-white">
                  {solved ? 'Solved nicely.' : 'Quick 3×3 Tile Puzzle'}
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-[#9A9AA8] max-w-[36ch] mx-auto sm:mx-0">
                  {solved
                    ? `You arranged 1–8 in ${moves} ${moves === 1 ? 'move' : 'moves'}. Shuffle to play another round.`
                    : 'Tap or use arrow keys to slide tiles into order from 1 to 8.'}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <span className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[12.5px] text-[#C8C8D6] bg-white/[0.03] border border-white/[0.08] font-[family-name:var(--font-mono)] tabular-nums">
                    {solved && (
                      <Check className="w-3.5 h-3.5 text-[#C49CFF]" aria-hidden="true" />
                    )}
                    <span>{moves} {moves === 1 ? 'move' : 'moves'}</span>
                  </span>

                  <button
                    type="button"
                    onClick={handleShuffle}
                    className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-[12.5px] font-medium cursor-pointer whitespace-nowrap ${
                      solved ? 'text-white btn-violet' : 'text-[#EAEAF2] glass-button'
                    }`}
                  >
                    <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{solved ? 'Play Again' : 'Shuffle'}</span>
                  </button>

                  {!solved && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[12.5px] font-medium text-[#A4A4B4] hover:text-white glass-button cursor-pointer whitespace-nowrap"
                      aria-label="Reset to an easier scramble"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right compact 3×3 sliding board */}
              <div
                role="grid"
                aria-label="3 by 3 sliding number puzzle board. Focus and use arrow keys or tap adjacent tiles."
                tabIndex={0}
                onKeyDown={handleKeyDown}
                className="shrink-0 w-[196px] sm:w-[208px] aspect-square grid grid-cols-3 gap-2 p-2 rounded-2xl bg-[#07070A]/80 border border-white/[0.09] focus-visible:outline-2 focus-visible:outline-[#A86BFF] focus-visible:outline-offset-2 touch-manipulation"
              >
                {board.map((value, idx) => {
                  if (value === 0) {
                    return (
                      <div
                        key="empty"
                        role="gridcell"
                        aria-label="Empty slot"
                        className="rounded-xl bg-white/[0.015] border border-dashed border-white/[0.06]"
                      />
                    );
                  }

                  const emptyIdx = board.indexOf(0);
                  const canMove = !solved && getAdjacentIndices(emptyIdx).includes(idx);
                  const inPlace = value === idx + 1;
                  const justMoved = lastMovedTile === value;

                  return (
                    <button
                      key={value}
                      type="button"
                      role="gridcell"
                      onClick={() => tryMoveIndex(idx)}
                      disabled={!canMove}
                      aria-label={`Tile ${value}${inPlace ? ', in correct position' : ''}${canMove ? ', press to slide' : ''}`}
                      className={`rounded-xl font-[family-name:var(--font-display)] text-[20px] font-semibold tabular-nums flex items-center justify-center transition-all duration-150 select-none ${
                        justMoved ? 'scale-95' : 'scale-100'
                      } ${
                        solved
                          ? 'bg-[#8B35FF]/18 border border-[#A86BFF]/45 text-white'
                          : inPlace
                            ? 'bg-white/[0.055] border border-[#A86BFF]/35 text-white'
                            : 'bg-white/[0.035] border border-white/[0.09] text-[#D8D8E4]'
                      } ${
                        canMove
                          ? 'hover:border-[#A86BFF]/55 hover:bg-white/[0.08] active:scale-95 cursor-pointer'
                          : 'cursor-default'
                      }`}
                    >
                      {value}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
