import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Search from "./pages/Search";
import 'bootstrap/dist/css/bootstrap.min.css';
import About from "./pages/Aboutus";
import Contactus from "./pages/Contactus";
import Results from "./pages/Results";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <Router>
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/search" element={<Search />} />
             <Route path="/contact" element={<Contactus />} />
                <Route path="/results" element={<Results />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
