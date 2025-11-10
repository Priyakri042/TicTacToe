import './App.css';
import { useState } from 'react';

const Cell = ({value, onClick}) => {
  return (
    <div className='cell' onClick={onClick}>
      {value}
    </div>
  )
};

const calculateWinner = (board) => {
  const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];
  for (const combination of winningCombinations) {
    const [a,b,c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
};

function App() {
  const [gameBoard, setGameBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);

const handleCellClick = (position)=>{
  if (gameBoard[position] || winner) return;
  const newGameBoard = gameBoard.slice();
  newGameBoard[position] = isXNext ? 'X' : 'O';
  setGameBoard(newGameBoard);
  setIsXNext(!isXNext);
  
  const calculatedWinner = calculateWinner(newGameBoard);
  if (calculatedWinner) {
    setWinner(calculatedWinner);
  }
};
let statusMessage = '';
if (winner) {
  statusMessage = `Winner: ${winner}`;
}else if(!gameBoard.includes(null)) {
  statusMessage = `It's a draw!`;
}else {
  statusMessage = `Next Player: ${isXNext ? 'X' : 'O'}`;
}

const resetGame = () => {
  setGameBoard(Array(9).fill(null));
  setIsXNext(true);
  setWinner(null);
};


  return (

    <div className='app-container'>
      <h1>Tic Tac toe</h1>
      <div className='game-status'>{statusMessage}</div>
        <div className='game-grid'>
          {gameBoard.map((cellValue,position)=>{
            return <Cell key = {position} value={cellValue} onClick={() => handleCellClick(position)} />
          })}
        </div>
        <button onClick={resetGame}>New Game</button>
    </div>
  )
}

export default App;
