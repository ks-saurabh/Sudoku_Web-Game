import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const emptyBoard = Array.from({ length: 9 }, () => Array(9).fill(0));
  const [board, setBoard] = useState(emptyBoard);
  const [solBoard, setSolBoard] = useState(emptyBoard);
  const [solutionBoard, setSolutionBoard] = useState(emptyBoard);
  const [selectedCell, setSelectedCell] = useState(null);
  const [difficulty, setDifficulty] = useState("easy");
  const [showSolution, setShowSolution] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("sudoku-board");
    if (saved) renderBoard(JSON.parse(saved));
    else getPuzzle();
  }, []);

  async function getPuzzle() {
    try {
      setShowSolution(false);
      setMessage("");
      const res = await fetch(
        `https://sugoku.onrender.com/board?difficulty=${difficulty}`
      );
      const data = await res.json();
      renderBoard(data.board);
      localStorage.setItem("sudoku-board", JSON.stringify(data.board));
    } catch (err) {
      console.error("Error fetching puzzle:", err);
    }
  }

  function renderBoard(puzzle) {
    setBoard(puzzle.map((row) => [...row]));
    setSolBoard(puzzle.map((row) => [...row]));
    setSolutionBoard(emptyBoard);
    setSelectedCell(null);
    setShowSolution(false);
    setMessage("");

    document.querySelectorAll(".correct, .wrong").forEach((el) => {
      el.classList.remove("correct", "wrong");
    });
  }

  function placeNumber(num) {
    if (!selectedCell) return;
    const [row, col] = selectedCell;
    if (solBoard[row][col] !== 0) return;

    const updatedBoard = board.map((r) => [...r]);
    updatedBoard[row][col] = num;
    setBoard(updatedBoard);
    localStorage.setItem("sudoku-board", JSON.stringify(updatedBoard));
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!selectedCell) return;
      if (event.key >= "1" && event.key <= "9")
        placeNumber(parseInt(event.key));
      if (
        event.key === "Backspace" ||
        event.key === "Delete" ||
        event.key === "0"
      )
        placeNumber(0);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedCell]);

  function isValid(grid, row, col, num) {
    for (let x = 0; x < 9; x++) {
      if (grid[row][x] === num || grid[x][col] === num) return false;
    }
    const sr = row - (row % 3);
    const sc = col - (col % 3);
    for (let r = sr; r < sr + 3; r++) {
      for (let c = sc; c < sc + 3; c++) {
        if (grid[r][c] === num) return false;
      }
    }
    return true;
  }

  function solveBoard(grid) {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row][col] === 0) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(grid, row, col, num)) {
              grid[row][col] = num;
              if (solveBoard(grid)) return true;
              grid[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  function showSolutionBoard() {
    const copy = solBoard.map((row) => [...row]);
    if (solveBoard(copy)) {
      setSolutionBoard(copy);
      setShowSolution(true);
    }
  }

  function hideSolution() {
    setShowSolution(false);
  }

  function markWrong(row, col) {
    const id = row * 9 + col;
    document.getElementById(id)?.classList.add("wrong");
  }

  function validateBoard() {
    let isValid = true;

    document.querySelectorAll(".wrong, .correct").forEach((el) =>
      el.classList.remove("wrong", "correct")
    );

    if (board.flat().includes(0)) return;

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

    if (isValid) {
      document
        .querySelectorAll(".sudoku_grid div")
        .forEach((el) => el.classList.add("correct"));
      setMessage("🎉 Correct Sudoku! Loading new puzzle...");
      setTimeout(() => {
        setMessage("");
        getPuzzle();
      }, 2500);
    } else {
      setMessage("❌ Incorrect! Some cells are wrong. Check highlighted cells.");
    }
  }

  useEffect(() => {
    if (!board.flat().includes(0)) validateBoard();
  }, [board]);

  return (
    <>
      <div className="Header">
        <div id="name">DSA PROJECT</div>
      </div>
      <div className="Heading">Sudoku</div>
      {message && (
        <div className="message-box">
          <div id="message">{message}</div>
        </div>
      )}

      <div className="game-wrap">

        <div className="sudoku_grid">
          {board.map((row, i) =>
            row.map((value, j) => {
              const userValue = value !== 0 ? value : "";
              const solutionValue = solutionBoard[i][j];

              return (
                <div
                  key={i * 9 + j}
                  id={i * 9 + j}
                  className={`box 
                    ${i < 3 ? "box1" : i < 6 ? "box2" : "box3"} 
                    ${solBoard[i][j] !== 0 ? "fixed" : ""}
                    ${
                      selectedCell?.[0] === i && selectedCell?.[1] === j
                        ? "selected"
                        : ""
                    }
                    ${j % 3 === 0 ? "bl" : ""}
                    ${(j + 1) % 3 === 0 ? "br" : ""}
                    ${i % 3 === 0 ? "bt" : ""}
                    ${(i + 1) % 3 === 0 ? "bb" : ""}
                  `}
                  onClick={() =>
                    solBoard[i][j] === 0 && setSelectedCell([i, j])
                  }
                >
                  {userValue ||
                    (showSolution && !userValue && (
                      <span className="hint">{solutionValue}</span>
                    ))}
                </div>
              );
            })
          )}
        </div>

        <div className="actbuttons">
          <div className="Buttons">
            <div className="selectdiff">
              <button id="NewGame" onClick={getPuzzle}>
                New Game
              </button>
              <select
                id="difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
                <option value="random">Random</option>
              </select>
            </div>

            {!showSolution ? (
              <button id="SolvePuzzle" onClick={showSolutionBoard}>
                Show Solution
              </button>
            ) : (
              <button id="SolvePuzzle" onClick={hideSolution}>
                Hide Solution
              </button>
            )}
          </div>

          <div className="numpad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <button key={n} onClick={() => placeNumber(n)}>
                {n}
              </button>
            ))}
            <button id="backspace" onClick={() => placeNumber(0)}>
              ⌫
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
