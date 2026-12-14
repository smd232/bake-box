import { useState, useEffect } from "react";

function TabTitle() {
  // Step 1: how many items are in the cart
  const [count, setCount] = useState(0);

  // Step 3: side effect -> change the browser tab title
  // Runs after the first draw, and again only when count changes
  useEffect(() => {
    if (count === 0) {
      document.title = "Bake Box";
    } else {
      document.title = "Bake Box (" + count + ")";
    }

    // Step 4: to count how often the effect runs
    console.log("title updated");
  }, [count]);

  return (
    <div>
      <h2>Tab Title</h2>
      <p>In your cart: {count}</p>

      {/* Step 2 */}
      <button onClick={() => setCount(count + 1)}>Add to cart</button>
      <button onClick={() => setCount(0)}>Clear</button>
    </div>
  );
}

export default TabTitle;