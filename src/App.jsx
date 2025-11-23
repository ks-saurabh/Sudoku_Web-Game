import { useState, useEffect } from "react";
import "./App.css";
import SudokuGrid from "./components/SudokuGrid";
import NumberPad from "./components/NumberPad";
import Controls from "./components/Controls";
import MessageBar from "./components/MessageBar";
import { solveBoard } from "./utils/sudokuSolver";
import { validateBoard } from "./utils/sudokuValidator";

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
    setShowSolution(false);
    setMessage("");
    const res = await fetch(`https://sugoku.onrender.com/board?difficulty=${difficulty}`);
    const data = await res.json();
    renderBoard(data.board);
    localStorage.setItem("sudoku-board", JSON.stringify(data.board));
  }

  function renderBoard(puzzle) {
    setBoard(puzzle.map((r) => [...r]));
    setSolBoard(puzzle.map((r) => [...r]));
    setSolutionBoard(emptyBoard);
    setSelectedCell(null);
    document.querySelectorAll(".correct, .wrong")
      .forEach((el) => el.classList.remove("correct", "wrong"));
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
    const handleKeyDown = (e) => {
      if (!selectedCell) return;
      if (e.key >= "1" && e.key <= "9") placeNumber(parseInt(e.key));
      if (["Backspace", "Delete", "0"].includes(e.key)) placeNumber(0);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedCell]);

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

  function handleValidation() {
    const result = validateBoard(board);
    if (result === null) return;

    if (result) {
      setMessage("🎉 Correct Sudoku! Loading new puzzle...");
      document.querySelectorAll(".sudoku_grid div")
        .forEach((el) => el.classList.add("correct"));
      setTimeout(() => {
        setMessage("");
        getPuzzle();
      }, 2500);
    } else {
      setMessage("❌ Incorrect! Some cells are wrong. Check highlighted cells.");
    }
  }

  useEffect(() => {
    if (!board.flat().includes(0)) handleValidation();
  }, [board]);

  return (
    <>
      <div className="Header"><div id="name">DSA PROJECT</div></div>
      <div className="Heading">Sudoku Solver</div>
      <MessageBar message={message} />

      <div className="game-wrap">
        <SudokuGrid
          board={board}
          solBoard={solBoard}
          selectedCell={selectedCell}
          setSelectedCell={setSelectedCell}
          showSolution={showSolution}
          solutionBoard={solutionBoard}
        />
        <div className="actbuttons">
          <Controls
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            getPuzzle={getPuzzle}
            showSolution={showSolution}
            showSolutionBoard={showSolutionBoard}
            hideSolution={hideSolution}
          />
          <NumberPad placeNumber={placeNumber} />
        </div>
      </div>
    </>
  );
}

export default App;
