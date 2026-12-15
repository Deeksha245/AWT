
import React from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

function App() {
  function greet() {
    let first = document.getElementById("first").value;
    let last = document.getElementById("last").value;
    alert("Hello " + first + " " + last + "!");
  }

  return (
    <div className="card">
      <h2>Greeting Form</h2>

      <TextField id="first" label="First Name" />
      <br /><br />

      <TextField id="last" label="Last Name" />
      <br /><br />

      <Button variant="contained" onClick={greet}>
        Greet Me
      </Button>
    </div>
  );
}

export default App;
