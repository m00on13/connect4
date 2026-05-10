"use client";

import { useState, useCallback } from "react";
import {
  createBoard,
  dropPiece,
  checkWinner,
  isBoardFull,
  getDropRow,
  ROWS,
  COLS,
  type Board,
  type Player,
} from "@/lib/game";
import styles from "./Board.module.css";

export default function Board() {
  const [board, setBoard] = useState<Board>(createBoard);
  const [currentPlayer, setCurrentPlayer] = useState<Player>(1);
  const [hoverCol, setHoverCol] = useState<number | null>(null);
  const [winState, setWinState] = useState<{
    winner: Player;
    cells: Set<string>;
  } | null>(null);
  const [isDraw, setIsDraw] = useState(false);
  const [dropping, setDropping] = useState<{ row: number; col: number } | null>(null);

  const handleDrop = useCallback(
    (col: number) => {
      if (winState || isDraw) return;

      const newBoard = dropPiece(board, col, currentPlayer);
      if (!newBoard) return;

      const dropRow = getDropRow(board, col);
      setDropping({ row: dropRow, col });
      setTimeout(() => setDropping(null), 600);

      setBoard(newBoard);

      const result = checkWinner(newBoard);
      if (result) {
        setWinState({
          winner: result.winner,
          cells: new Set(result.cells.map(([r, c]) => `${r},${c}`)),
        });
        return;
      }

      if (isBoardFull(newBoard)) {
        setIsDraw(true);
        return;
      }

      setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
    },
    [board, currentPlayer, winState, isDraw]
  );

  const reset = () => {
    setBoard(createBoard());
    setCurrentPlayer(1);
    setWinState(null);
    setIsDraw(false);
    setHoverCol(null);
    setDropping(null);
  };

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.titleC}>C</span>ONNECT
          <span className={styles.titleFour}> 4</span>
        </h1>
      </div>

      {/* Status bar */}
      <div className={styles.statusBar}>
        {winState ? (
          <span className={styles.statusWin} data-player={winState.winner}>
            <span className={styles.dot} data-player={winState.winner} />
            Player {winState.winner} wins!
          </span>
        ) : isDraw ? (
          <span className={styles.statusDraw}>It&apos;s a draw!</span>
        ) : (
          <span className={styles.statusActive}>
            <span className={styles.dot} data-player={currentPlayer} />
            Player {currentPlayer}&apos;s turn
          </span>
        )}
      </div>

      {/* Hover indicator row */}
      <div className={styles.hoverRow}>
        {Array.from({ length: COLS }, (_, col) => (
          <div key={col} className={styles.hoverCell}>
            {hoverCol === col && !winState && !isDraw ? (
              <div className={styles.indicator} data-player={currentPlayer} />
            ) : null}
          </div>
        ))}
      </div>

      {/* Board */}
      <div
        className={styles.board}
        onMouseLeave={() => setHoverCol(null)}
      >
        {/* Column click zones */}
        <div className={styles.colZones}>
          {Array.from({ length: COLS }, (_, col) => (
            <div
              key={col}
              className={styles.colZone}
              onMouseEnter={() => setHoverCol(col)}
              onClick={() => handleDrop(col)}
            />
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {board.map((row, rowIdx) =>
            row.map((cell, colIdx) => {
              const isWinCell = winState?.cells.has(`${rowIdx},${colIdx}`);
              const isDropping =
                dropping?.row === rowIdx && dropping?.col === colIdx;
              const isHovered = hoverCol === colIdx && !winState && !isDraw;

              return (
                <div
                  key={`${rowIdx}-${colIdx}`}
                  className={`${styles.cell} ${isHovered ? styles.cellHovered : ""}`}
                >
                  <div
                    className={`${styles.hole} ${
                      cell !== 0 ? styles.filled : ""
                    } ${isDropping ? styles.dropping : ""} ${
                      isWinCell ? styles.winCell : ""
                    }`}
                    data-player={cell !== 0 ? cell : undefined}
                    style={isDropping ? ({ "--row": rowIdx } as React.CSSProperties) : undefined}
                  />
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <button className={styles.resetBtn} onClick={reset}>
          New Game
        </button>
        <div className={styles.players}>
          <div className={styles.playerTag} data-player="1">
            <span className={styles.tagDot} />
            Player 1
          </div>
          <div className={styles.playerTag} data-player="2">
            <span className={styles.tagDot} />
            Player 2
          </div>
        </div>
      </div>
    </div>
  );
}
