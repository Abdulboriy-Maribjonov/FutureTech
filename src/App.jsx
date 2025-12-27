import React from 'react';
import logo from '../src/img/logo.png'
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import './App.css'
import 'boxicons'
const App = () => {
  const mennu = () => {
    const nright = document.getElementById('nvc')
    nright.classList.add('nvcent')
  }
  const yop = () => {
    const nright = document.getElementById('nvc')
    nright.classList.remove('nvcent')
  }
  return (
    <div className='Navbar'>
        <BrowserRouter>
        <p>Subscribe to our Newsletter For New & latest Blogs and Resources <span>&#8599;</span> </p>
          <div className="navbar">
          <div className="container">
            <div className="nvbr">
            <div className="navbar_left">
            <Link><img src={logo} alt="" /> <h1>FutureTech</h1></Link>
          </div>
          <div className='navbar_center' id='nvc'>
            <button className='yop' id='yop' onClick={yop}><box-icon name='x' color='#ffffff' ></box-icon></button>
            <NavLink
              to="/"
              className={ ({ isActive, isPending }) => 
                isPending ? "pending" : isActive ? "active" : ""
              }
            >  Home
            </NavLink>
            
            <NavLink
              to="/news"
              className={ ({ isActive, isPending }) => 
                isPending ? "pending" : isActive ? "active" : ""
              }
            >  News
            </NavLink>

            <NavLink
              to="/podcasts"
              className={ ({ isActive, isPending }) => 
                isPending ? "pending" : isActive ? "active" : ""
              }
            >  Podcasts
            </NavLink>

            <NavLink
              to="/resources"
              className={ ({ isActive, isPending }) => 
                isPending ? "pending" : isActive ? "active" : ""
              }
            >  Resources
            </NavLink>
          </div>
          <div className="navbar_right">
            <button>Contact Us</button>
          </div>
          <button className='menu' id='menu' onClick={mennu}><box-icon name='menu-alt-right' color='#ffffff' ></box-icon></button>
            </div>
          </div>
          </div>
          <Routes >


            
          </Routes>
        
        </BrowserRouter>
    </div>
  )
}

export default App
