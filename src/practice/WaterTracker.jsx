import { useState } from "react";
import "./WaterTracker.css";

function WaterTracker() {
  // Step 1: normal variable, never changes
  const goal = 8;

  // Step 2: state
  const [glasses, setGlasses] = useState(0);

  // Step 8: percent worked out before return, capped at 100
  const percent = Math.min(100, (glasses / goal) * 100);

  // Bonus: computed from glasses, no second state
  const totalMl = glasses * 250;

  return (
    <div>
      <h2>Water Tracker</h2>

      {/* Step 3 */}
      <p>Glasses today: {glasses} of {goal}</p>

      {/* Bonus */}
      <p>Total: {totalMl} ml</p>

      {/* Step 7: ternary */}
      <p>
        {glasses < goal
          ? (goal - glasses) + " more to go"
          : "Goal reached! Well done."}
      </p>

      {/* Step 8: progress bar */}
      <div className="bar">
        <div className="fill" style={{ width: percent + "%" }}></div>
      </div>

      {/* Step 4 */}
      <button onClick={() => setGlasses(glasses + 1)}>Add a glass</button>

      {/* Step 5: never below 0 */}
      <button onClick={() => setGlasses(Math.max(0, glasses - 1))}>Remove</button>

      {/* Step 6 */}
      <button onClick={() => setGlasses(0)}>Reset</button>
    </div>
  );
}

export default WaterTracker;