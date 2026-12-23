import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import { Container, Alert } from "react-bootstrap";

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

  // Data from json-server
  const [ expenses, setExpenses ] = useState([]);
  const [ categories, setCategories ] = useState([]);
  const [ budgets, setBudgets ] = useState([]);

  // Used to show an error message
  const [ error, setError ] = useState("");

  // Load all data when the app starts.
  useEffect(() => {
    const showError = (error) => {
      console.error("Error loading data:", error);
      setError("Could not load your data.");
    };

    fetch("http://localhost:5050/expenses")
      .then((response) => response.json())
      .then((data) => setExpenses(data))
      .catch(showError);

    fetch("http://localhost:5050/categories")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch(showError);
    
    fetch("http://localhost:5050/budgets")
      .then((response) => response.json())
      .then((data) => setBudgets(data))
      .catch(showError);
  }, []);

  return (
    <>
      {/* The navbar is outside Routes, so it shows on every page */}
      <NavBar />

      {/* Only this part changes when the URL changes */}
      <Container class="py-4">
        {error && <Alert variant="danger">{ error }</Alert>}
        {!error && (
          <Routes>
            <Route path="/" element={<Dashboard expenses={expenses} />} />
            <Route path="/expenses" element={<Expenses expenses={expenses} />} />
            <Route path="/budget" element={<Budget budgets={budgets} categories={categories} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </Container>
    </>
  );
};

export default App;
