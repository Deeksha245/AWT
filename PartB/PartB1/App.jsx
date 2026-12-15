import { useState } from "react";
import Dropdown from "./Dropdown.jsx";
import "./index.css";

function App() {
  const [country, setCountry] = useState("");

  const capitals = {
    India: "New Delhi",
    USA: "Washington, D.C.",
    UK: "London",
    Japan: "Tokyo"
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h2>Country Capital Finder</h2>

      <Dropdown options={Object.keys(capitals)} onSelect={setCountry} />

      {country && (
        <h3>Capital of {country} is {capitals[country]}</h3>
      )}
    </div>
  );
}

export default App;
