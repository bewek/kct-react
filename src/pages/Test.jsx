import React, { useState } from "react";

const Test = () => {
  const [count, setCount] = useState(1);

  return (
    <div>
      <h1>Test page</h1>

      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Change</button>
    </div>
  );
};

export default Test;
