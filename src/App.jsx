

import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
// React Router
import { HashRouter, Routes, Route } from "react-router-dom";

// Components

import Signin from './components/Signin';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Price from './components/Price';
import Learn from './components/Learn';
import Blog from './components/Blog';

import Login from './components/Login';



function App() {
  const [count, setCount] = useState(0);

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
           <div style={{ backgroundColor: '#4e4f52ff',fontFamily:'sans-serif'}}>

      <Routes>
        <Route path="/Login" element={<Login/>} />

        <Route path="/Signin" element={<Signin/>} />
               <Route path="/" element={<Home/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Learn" element={<Learn/>} />
        <Route path="/Price" element={<Price/>} />
                <Route path="/Blog" element={<Blog/>} />


      </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
                                  



