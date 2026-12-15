import React,{useState} from "react";
import "./index.css";

function TextBox()
 {
  return(
    <input id="name" placeholder="Enter your name" required/>
  );
}
function Dropdown()
{
  return(
  <select>
    <option value="MCA">MCA</option>
    <option value="MBA">MBA</option>
    <option value="MSC">MSC</option>
    <option value="MA">MA</option>
  </select>
  );
}

function SubmitButton()
{
  return(
    <button>Submit</button>
  );
}

function App()
{
  function submit(e)
  {
    e.preventDefault();
    alert (document.getElementById("name").value + " Submitted successfully!");
  }

  return(
    <div className="Container">
      <h2>Student Details</h2>
      <form onSubmit={submit}>
        <TextBox/>
        <br/><br/>
        <Dropdown/>
        <br/><br/>
        <SubmitButton/>



      </form>
      
    </div>
  );
}
export default App;
