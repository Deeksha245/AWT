import { useState } from 'react';
import Joke from './Jokes.jsx';
import './index.css';

function App() {
  const [selected, setSelected] = useState("");

  const jokes = [
    ["Joke 1", "Why was the math book sad?", "It had too many problems."],
    ["Joke 2", "What do you call fake spaghetti?", "An impasta!"],
    ["Joke 3", "Why do coders love dark mode?", "Light attracts bugs!"]
  ];

  return (
    <div>
      <h2>Click a Box to View Joke</h2>

      {jokes.map((j) => (
        <Joke key={j[0]} title={j[0]} onClick={() => setSelected(j)} />
      ))}

      {selected && (
        <div className="card">
          <h3>{selected[1]}</h3>
          <p>{selected[2]}</p>
        </div>
      )}
    </div>
  );
}

export default App;
