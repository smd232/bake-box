import { useState, useEffect } from "react";

function BakeTimer() {
  // Step 1
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [running, setRunning] = useState(false);

  // Step 2: worked out before the return (computed, not stored in state)
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const timeText = mins + ":" + (secs < 10 ? "0" : "") + secs;
  const done = secondsLeft === 0;

  // Step 3: the ticking clock. Depends only on [running].
  useEffect(() => {
    if (!running) return; // paused: do nothing

    const id = setInterval(() => {
      setSecondsLeft((s) => s - 1); // arrow form: always the latest value
    }, 1000);

    // cleanup: runs when running changes, and when the component disappears
    return () => clearInterval(id);
  }, [running]);

  // Step 5: stop when we reach zero
  useEffect(() => {
    if (secondsLeft === 0) {
      setRunning(false);
    }
  }, [secondsLeft]);

  // Step 6: Reset
  function reset() {
    setRunning(false);
    setSecondsLeft(10);
  }

  return (
    <div>
      <h2>Oven Timer</h2>
      <h1>{timeText}</h1>

      {done && <p>Ding! Your bake is ready.</p>}

      {/* Step 4: one button, the text changes with running */}
      <button onClick={() => setRunning(!running)} disabled={done}>
        {running ? "Pause" : "Start"}
      </button>

      <button onClick={reset}>Reset</button>
      <button onClick={() => setSecondsLeft(secondsLeft + 10)}>+10 s</button>
    </div>
  );
}

export default BakeTimer;