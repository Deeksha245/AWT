import { useState } from 'react';
import Joke from './Jokes.jsx';
import './index.css';

function App() {
  const [selected, setSelected] = useState(null);

  const jokes = [
    { id: 1, title: "Joke 1: Coding", setup: "Why do programmers prefer dark mode?", punchline: "Because light attracts bugs!" },
    { id: 2, title: "Joke 2: Math", setup: "Why was the math book sad?", punchline: "Because it had too many problems." },
    { id: 3, title: "Joke 3: Food", setup: "What do you call fake spaghetti?", punchline: "An impasta!" }
  ];

  return (
    <div>
      <h2>Click a Box to View Joke</h2>

      <div className="box-row">
        {jokes.map((j) => (
          <Joke key={j.id} title={j.title} onClick={() => setSelected(j)} />
        ))}
      </div>

      {selected && (
        <div className="display-card">
          <h3>{selected.setup}</h3>
          <p>{selected.punchline}</p>
        </div>
      )}
    </div>
  );
}

export default App;
