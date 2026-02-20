import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import NavBar from "./assets/Components/NavBar";
import Dashboard from "./assets/Components/Dashboard";

function App() {
  return (
    <div className="mx-auto">
      <NavBar/>
      <Dashboard/>
    </div>
  );
}

export default App;
