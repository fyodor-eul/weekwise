import { Routes, Route } from "react-router";
import { Container } from "react-bootstrap";
import NavBar from "./components/NavBar";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Budget from "./pages/Budget";
import NotFound from "./pages/NotFound";

/*
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
*/

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      {/* The navbar is outside Routes, so it shows on every page */}
      <NavBar />

      {/* Only this part changes when the URL changes */}
      <Container class="py-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>
    </>
  );
};

export default App;
