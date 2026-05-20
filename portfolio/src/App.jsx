import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import "./App.css";
import Header from "./components/Header";
import Home from "./components/Home";

import Footer from "./components/Footer";
import About from "./components/about";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import Signup from "./components/Signup";

function App() {
//   const [add, setAdd] = useState(0);
//   const [name, setName] = useState("Taylor");
//   console.log("add", name);
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  );
}

export default App;
