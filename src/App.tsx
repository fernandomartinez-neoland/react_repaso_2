import { useState } from "react";

import "./App.css";
import Hijo from "./components/Hijo.component.tsx";
import Hermano from "./components/Hermano.component.tsx";

function App() {
  const [activo, setActivo] = useState<string>("mostrar");

 
  return (
    <>
      <h1></h1>
      <Hijo mostrar={{ activo, setActivo}} />
      <Hermano  mostrar={{  activo, setActivo}} />
      <button onClick={()=>setActivo("mostrar")}>Mostrar todos</button>
      <button onClick={()=>setActivo("")}>Ocultar todos</button>
    </>
  );
}

export default App;
