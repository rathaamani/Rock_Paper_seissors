import { useEffect, useRef, useState } from 'react';

const CHOICES = [
  { id: 'rock', label: 'Rock', iconClass: 'fa-solid fa-hand-back-fist' },
  { id: 'paper', label: 'Paper', iconClass: 'fa-solid fa-hand' },
  { id: 'scissor', label: 'Scissors', iconClass: 'fa-solid fa-hand-scissors' },
];

const BEATS = {
  rock: 'scissor',
  paper: 'rock',
  scissor: 'paper',
};

function getOutcome(playerId, compId) {
  if (playerId === compId) return 'DRAW';
  return BEATS[playerId] === compId ? 'YOU WON' : 'COMPUTER WON';
}

export default function App() {
  const [round, setRound] = useState(null);
  const [resultText, setResultText] = useState("Let See Who's Win");
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleSelect(playerChoice) {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setRound(null);
    setResultText('');

    timerRef.current = setTimeout(() => {
      const compChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];
      setRound({ player: playerChoice, comp: compChoice });
      setResultText(getOutcome(playerChoice.id, compChoice.id));
    }, 1000);
  }

  return (
    <div className="container">
      <h2>Select One To Play</h2>

      <div className="icon-container">
        {CHOICES.map((choice) => (
          <button
            key={choice.id}
            type="button"
            className="icon"
            aria-label={choice.label}
            onClick={() => handleSelect(choice)}
          >
            <i className={choice.iconClass} aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="selection-container">
        {round && (
          <>
            <div className="you">
              <h2>You</h2>
              <div className="icon">
                <i className={round.player.iconClass} aria-hidden="true" />
              </div>
            </div>
            <div className="comp">
              <h2>Comp</h2>
              <div className="icon">
                <i className={round.comp.iconClass} aria-hidden="true" />
              </div>
            </div>
          </>
        )}
      </div>

      <div className="result">
        <h1>{resultText}</h1>
      </div>
    </div>
  );
}
