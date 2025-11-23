function SudokuGrid({
  board,
  solBoard,
  selectedCell,
  setSelectedCell,
  showSolution,
  solutionBoard,
}) {
  return (
    <div className="sudoku_grid">
      {board.map((row, i) =>
        row.map((value, j) => {
          const id = i * 9 + j;
          return (
            <div
              key={id}
              id={id}
              className={`
                box
                ${i < 3 ? "box1" : i < 6 ? "box2" : "box3"}
                ${solBoard[i][j] !== 0 ? "fixed" : ""}
                ${selectedCell?.[0] === i && selectedCell?.[1] === j ? "selected" : ""}
                ${j % 3 === 0 ? "bl" : ""}
                ${(j + 1) % 3 === 0 ? "br" : ""}
                ${i % 3 === 0 ? "bt" : ""}
                ${(i + 1) % 3 === 0 ? "bb" : ""}
              `}
              onClick={() => solBoard[i][j] === 0 && setSelectedCell([i, j])}
            >
              {value !== 0
                ? value
                : showSolution && solutionBoard[i][j] !== 0
                ? <span className="hint">{solutionBoard[i][j]}</span>
                : ""}
            </div>
          );
        })
      )}
    </div>
  );
}

export default SudokuGrid;
