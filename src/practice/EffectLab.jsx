import { useState, useEffect } from "react";

function EffectLab() {
  // Step 1: two pieces of state
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  // Step 2: three effects, one for each kind of array

  // A: no array -> runs after EVERY draw
  useEffect(() => {
    console.log("A: after every draw");
  });

  // B: empty array -> runs once, after the first draw
  useEffect(() => {
    console.log("B: once");
  }, []);

  // C: [count] -> runs once, then again only when count changes
  useEffect(() => {
    console.log("C: count is " + count);
  }, [count]);

  return (
    <div>
      <h2>Effect Lab</h2>
      <p>Open the Console (F12) and watch the messages.</p>

      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>

      {/* Controlled input: the text box always shows the state */}
      <p>
        <input
          type="text"
          placeholder="Type here"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </p>
      <p>You typed: {name}</p>
    </div>
  );
}

export default EffectLab;