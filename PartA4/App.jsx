import { TextField, Button } from '@mui/material';

function App() {
  function greet() {
    let f = document.getElementById("first").value;
    let l = document.getElementById("last").value;
    alert("Hello " + f + " " + l + "!");
  }

  return (
    <div className="Card">
      <h2>Greeting Form</h2>
      <TextField id="first" label="First Name" /><br /><br />
      <TextField id="last" label="Last Name" /><br /><br />
      <Button variant="contained" onClick={greet}>Greet Me</Button>
    </div>
  );
}

export default App;
