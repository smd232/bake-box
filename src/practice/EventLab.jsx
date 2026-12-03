function EventLab() {
  // Step 6: named function
  function sayHello() {
    console.log("Hello!");
  }

  // Step 8: list of names
  const names = ["Brownies", "Rolls", "Cookies"];

  return (
    <div>
      {/* Step 6: pass the function itself (no parentheses) */}
      <button onClick={sayHello}>Say hello</button>

      {/* Step 7: inline arrow function */}
      <button onClick={() => console.log("Added")}>Add</button>

      {/* Step 8: map + arrow that sends a value */}
      {names.map((name) => (
        <button key={name} onClick={() => console.log("Chosen: " + name)}>
          {name}
        </button>
      ))}
    </div>
  );
}

export default EventLab;