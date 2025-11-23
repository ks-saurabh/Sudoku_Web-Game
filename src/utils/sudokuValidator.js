export function markWrong(row, col) {
  const id = row * 9 + col;
  document.getElementById(id)?.classList.add("wrong");
}

export function validateBoard(board) {
  let isValid = true;

  document.querySelectorAll(".wrong, .correct").forEach((el) =>
    el.classList.remove("wrong", "correct")
  );

  if (board.flat().includes(0)) return null;

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const num = board[row][col];

      for (let k = 0; k < 9; k++) {
        if (
          (k !== col && board[row][k] === num) ||
          (k !== row && board[k][col] === num)
        ) {
          isValid = false;
          markWrong(row, col);
        }
      }

      const sr = row - (row % 3);
      const sc = col - (col % 3);
      for (let r = sr; r < sr + 3; r++) {
        for (let c = sc; c < sc + 3; c++) {
          if ((r !== row || c !== col) && board[r][c] === num) {
            isValid = false;
            markWrong(row, col);
          }
        }
      }
    }
  }

  return isValid;
}
