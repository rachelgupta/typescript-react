import React, { useState } from "react";
import Block from "./components/Block";
import "./App.css";

function App() {
  const [state, setState] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState("X");

  const checkWinner = () => {
    const win = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < win.length; i++) {
      const [a, b, c] = win[i];
      if (state[a] && state[a] === state[b] && state[a] === state[c])
        return state[a];
    }
    return null;
  };

  let isWinner = checkWinner();
  const handleBlockClick = (index: number) => {
    if (state[index] !== null) return;

    state[index] = turn;
    setState([...state]);
    setTurn(turn === "X" ? "O" : "X");
  };

  const handleReset = () => {
    setState(Array(9).fill(null));
    setTurn("X");
  };

  return (
    <div className="board">
      {isWinner ? (
        <>Player {isWinner} won the game <button onClick={handleReset}>Play again</button></>
      ) : (
        <>
          <div className="row">
            <Block onClick={() => handleBlockClick(0)} value={state[0]} />
            <Block onClick={() => handleBlockClick(1)} value={state[1]} />
            <Block onClick={() => handleBlockClick(2)} value={state[2]} />
          </div>
          <div className="row">
            <Block onClick={() => handleBlockClick(3)} value={state[3]} />
            <Block onClick={() => handleBlockClick(4)} value={state[4]} />
            <Block onClick={() => handleBlockClick(5)} value={state[5]} />
          </div>
          <div className="row">
            <Block onClick={() => handleBlockClick(6)} value={state[6]} />
            <Block onClick={() => handleBlockClick(7)} value={state[7]} />
            <Block onClick={() => handleBlockClick(8)} value={state[8]} />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
