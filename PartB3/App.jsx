import { useState } from 'react';
import Joke from './Jokes.jsx';
import './index.css';

function App() {
  const [selected, setSelected] = useState("");

  const jokes = [
    { title: "Joke 1", setup: "Why was the math book sad?", punchline: "It had too many problems." },
    { title: "Joke 2", setup: "What do you call fake spaghetti?", punchline: "An impasta!" },
    { title: "Joke 3", setup: "Why do coders love dark mode?", punchline: "Light attracts bugs!" }
  ];

  return (
    <div>
      <h2>Click a Box to View Joke</h2>

      {jokes.map((j) => (
        <Joke key={j.title} title={j.title} onClick={() => setSelected(j)} />
      ))}

      {selected && (
        <div className="card">
          <h3>{selected.setup}</h3>
          <p>{selected.punchline}</p>
        </div>
      )}
    </div>
  );
}

export default App;
