import { useState } from "react";

const Home = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="m-10">
      <h1>Count : {count}</h1>
      <button onClick={() => setCount(count + 1)}>Change</button>
    </div>
  );
};

export default Home;
