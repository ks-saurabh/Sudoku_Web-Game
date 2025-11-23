function NumberPad({ placeNumber }) {
  return (
    <div className="numpad">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
        <button key={n} onClick={() => placeNumber(n)}>{n}</button>
      ))}
      <button id="backspace" onClick={() => placeNumber(0)}>⌫</button>
    </div>
  );
}

export default NumberPad;
