import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

        function Home() {
          return (
            <h1>Luke & Chloe App!</h1>
          );
        }

        function Meals() {
          return (
            <h1>Meals</h1>
          );
        }

        function Films() {
          return (
            <h1>Films</h1>
          );
        }

function App() {
  return (
    <BrowserRouter>
    <nav>
      <Link to="/">Home</Link> |{""}
      <Link to="/meals">Meals</Link> |{""}
      <Link to="/films">Films</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/meals" element={<Meals />} />
      <Route path="/films" element={<Films />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App
