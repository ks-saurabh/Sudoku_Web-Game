function Controls({ difficulty, setDifficulty, getPuzzle, showSolution, showSolutionBoard, hideSolution }) {
  return (
    <div className="Buttons">
      <div className="selectdiff">
        <button id="NewGame" onClick={getPuzzle}>New Game</button>
        <select id="difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
          <option value="random">Random</option>
        </select>
      </div>

      {!showSolution ? (
        <button id="SolvePuzzle" onClick={showSolutionBoard}>Show Solution</button>
      ) : (
        <button id="SolvePuzzle" onClick={hideSolution}>Hide Solution</button>
      )}
    </div>
  );
}

export default Controls;
