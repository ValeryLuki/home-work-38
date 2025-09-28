import { useState } from 'react'
import './App.css'
import Button from "./components/Button";
import Input from "./components/Input";


function App() {
  const [text, setText] = useState("");

  return (
    <>
      <Input
        placeholder="Enter"
        onChange={(e) => setText(e.target.value)}
      />
      
      <p>Text: {text}</p>

      <Button
        text="Click me"
        onClick={() => alert("Hello!")}
      />
    </>
  );
}

export default App;









