import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import img from '../assets/images/a.jpg';
import img1 from '../assets/images/i1.jpg';
import img2 from '../assets/images/i3.jpg';
import img3 from '../assets/images/i2.jpg';


import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   return (
        <>
          {/* Navbar */}
  
  
     <nav
    className="navbar navbar-expand-lg px-4 shadow-sm"
    style={{ backgroundColor: 'lightblue' }}
    data-aos="fade-right"
  >
    <div className="container-fluid">
      {/* Brand Logo + Text */}
      <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
        <img
          src={icon}
          alt="logo"
          className="img-fluid me-2"
          loading="eager"
          style={{ width: "45px", height: "45px", borderRadius: "8px" }}
        />
          EVERBOX
      </Link>
  
      {/* Toggler */}
      <button
        className="navbar-toggler bg-white mx-2"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
  
      {/* Menu Items */}
      <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
        <ul className="navbar-nav align-items-lg-center">
          <li className="nav-item mx-2">
            <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/price" className="nav-link text-black d-flex align-items-center">Our Pricing</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/blog" className="nav-link text-black d-flex align-items-center">Blog</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/learn" className="nav-link text-black d-flex align-items-center">Learn</Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
          </li>
  
          {/* Search Bar */}
          <li className="nav-item mx-2 mb-3">
            <form className="d-flex" role="search">
              <input
                className="form-control"
                type="search"
                placeholder="Search..."
                aria-label="Search"
              />
             
            </form>
          </li>
  
       
  
          {/* Login Button */}
          <li className="nav-item mx-2">
            <Link
              to="/login"
              className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
            >
              Login
            </Link>
          </li>
        </ul>
      </div>
    </div>
  </nav><div className="container mt-5 mb-5">
<img
              src={img}
              className="img-fluid"
              alt="Team Member" style={{borderRadius:'16px'}}
            />
  </div>
 
    <div className="container py-5">
      {/* Header */}
      <div className="row text-center mb-5">
        <div className="col">
          <h1 className="fw-bold text-light" >About Us</h1>
          <p className="text-light">
            Learn more about our mission, vision, and the team behind our journey.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="row mb-5">
        <div className="col-md-6 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body">
              <h3 className="fw-bold">Our Mission</h3>
              <p>
                Our mission is to bring quality subscription services to your doorstep,
                offering convenience, discovery, and joy every month. We carefully curate
                products that make your life better.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body">
              <h3 className="fw-bold">Our Vision</h3>
              <p>
                We aim to become the most trusted subscription box provider by blending
                innovation, sustainability, and customer happiness. Our goal is to
                create lasting connections with our subscribers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="row text-center mb-4">
        <div className="col">
          <h2 className="fw-bold text-light">Meet Our Team</h2>
          <p className="text-light">
            Passionate people working together to deliver the best experience.
          </p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow border-0 h-100">
            <img
              src={img1}
              className="img-fluid"
              alt="Team Member"
            />
            <div className="card-body">
              <h5 className="fw-bold">Alex Johnson</h5>
              <p className="text-muted">Founder & CEO</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 h-100">
            <img
              src={img2}
              className="img-fluid"
              alt="Team Member"
            />
            <div className="card-body">
              <h5 className="fw-bold">Sophie Lee</h5>
              <p className="text-muted">Marketing Head</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 h-100">
            <img
              src={img3}
              className="img-fluid"
              alt="Team Member"
            />
            <div className="card-body">
              <h5 className="fw-bold">Daniel Smith</h5>
              <p className="text-muted">Product Manager</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  

  {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               EVERBOX
                               website builder offers a complete solution from enterprise-grade infrastructure and business features to advanced SEO and marketing tools–enabling anyone to create and grow online.
                              </h4>
</div>
                                   <div className="footer-links">
      

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Price</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Learn</a></li>
              <li><a href="#" >Blog</a></li>
                            <li><a href="#" >Support</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>
                            <li><a href="#" >Quality Check</a></li>
              <li><a href="#" >Careers</a></li>

            </ul>

            </div>

           
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> EVERBOX &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  