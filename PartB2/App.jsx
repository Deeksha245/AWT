import { useState } from "react";
import Button from "./Button.jsx";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  function handleClick(buttonName) {
    alert(buttonName + " was clicked!");
    setCount(count + 1);
  }

  return (
    <div className="card">
      <h2>Button Click Tracker</h2>

      <Button label="Button 1" onClick={() => handleClick("Button 1")} />
      <Button label="Button 2" onClick={() => handleClick("Button 2")} />
      <Button label="Button 3" onClick={() => handleClick("Button 3")} />

      <h3>Total Clicks: {count}</h3>
    </div>
  );
}

export default App;
