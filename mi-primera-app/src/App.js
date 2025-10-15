import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';


function App() {

const [stateCar,setStateCar] = useState(false);
const [contar,setContar] = useState(0);

const encenderApagar = () => {
  setStateCar(!stateCar);
  setContar(contar + 1);
}

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
         Diego Arevalo
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
        </a>
         <h3>el carro esta: {stateCar ? "encendido":"apagado"} </h3>
         <h4>el contador esta en: {contar} </h4>
        <button onClick={encenderApagar}>  encender/apagar</button>
      </header>
    </div>
  );
}

export default App;
