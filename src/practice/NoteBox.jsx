import { useState, useEffect } from "react";

function NoteBox() {
  // Step 1
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  // Step 3: runs again every time text changes
  useEffect(() => {
    // empty box: nothing to save, clear the status
    if (text === "") {
      setStatus("");
      return;
    }

    setStatus("Typing...");

    // after 1 second without typing, show Saved
    const id = setTimeout(() => setStatus("Saved ✓"), 1000);

    // cleanup: typing again cancels the OLD timeout before the new one starts
    return () => clearTimeout(id);
  }, [text]);

  return (
    <div>
      <h2>Note</h2>

      {/* Step 2: controlled textarea */}
      <textarea
        rows={5}
        cols={40}
        placeholder="Write a note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* computed, not stored in state */}
      <p>{text.length} characters</p>
      <p>{status}</p>
    </div>
  );
}

export default NoteBox;