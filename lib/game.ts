export const ROWS = 6;
export const COLS = 7;

export type Cell = 0 | 1 | 2;
export type Board = Cell[][];
export type Player = 1 | 2;

export function createBoard(): Board {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0) as Cell[]);
}

export function dropPiece(board: Board, col: number, player: Player): Board | null {
  for (let row = ROWS - 1; row >= 0; row--) {
    if (board[row][col] === 0) {
      const newBoard = board.map((r) => [...r]) as Board;
      newBoard[row][col] = player;
      return newBoard;
    }
  }
  return null; // column full
}

export function checkWinner(board: Board): { winner: Player; cells: [number, number][] } | null {
  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const player = board[row][col];
      if (player === 0) continue;

      for (const [dr, dc] of directions) {
        const cells: [number, number][] = [[row, col]];
        for (let i = 1; i < 4; i++) {
          const r = row + dr * i;
          const c = col + dc * i;
          if (r < 0 || r >= ROWS || c < 0 || c >= COLS || board[r][c] !== player) break;
          cells.push([r, c]);
        }
        if (cells.length === 4) {
          return { winner: player as Player, cells };
        }
      }
    }
  }
  return null;
}

export function isBoardFull(board: Board): boolean {
  return board[0].every((cell) => cell !== 0);
}

export function getDropRow(board: Board, col: number): number {
  for (let row = ROWS - 1; row >= 0; row--) {
    if (board[row][col] === 0) return row;
  }
  return -1;
}
