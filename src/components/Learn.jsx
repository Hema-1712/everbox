import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import icon1 from '../assets/images/l1.jpg';
import icon2 from '../assets/images/l2.jpg';
import icon3 from '../assets/images/l3.jpg';
import icon4 from '../assets/images/b3.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Learn() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const resources = [
    {
      id: 1,
      title: "Getting Started with Subscription Boxes",
      description:
        "Learn the basics of how subscription box services work and why they are so popular today.",
      image: icon1,
      link: "#",
    },
    {
      id: 2,
      title: "How to Customize Your Subscription",
      description:
        "Step-by-step guide to personalizing your box with items that best suit your lifestyle.",
      image: icon2,
      link: "#",
    },
    {
      id: 3,
      title: "Tips for Managing Deliveries",
      description:
        "Discover how to easily manage your subscriptions, skip a month, or reschedule deliveries.",
      image: icon3,
      link: "#",
    },
    {
      id: 4,
      title: "Eco-Friendly Packaging Explained",
      description:
        "Find out how we’re making subscription boxes more sustainable with eco-friendly packaging.",
      image: icon4,
      link: "#",
    },
  ];
const categories = [
    {
      title: "Food and drinks",
      items: [
        "Meal kits",
        "Monthly coffee roasts",
        "Snack boxes",
        "Wine clubs",
      ],
    },
    {
      title: "Health and beauty",
      items: [
        "Skincare",
        "Shaving kits",
        "Makeup boxes",
        "Vitamins and supplements",
      ],
    },
    {
      title: "Home and lifestyle",
      items: ["Cleaning supplies", "Plants", "Hobby and craft kits", "Book clubs"],
    },
    {
      title: "Office supplies",
      items: [
        "Stationery",
        "Printer ink",
        "Stickers",
        "Notebooks",
        "Planners",
        "Calendars",
      ],
    },
    {
      title: "Digital Content",
      items: [
        "Licenses",
        "Retainers",
        "Services",
        "Gated articles",
        "Newsletters",
      ],
    },
    {
      title: "Memberships",
      items: [
        "Video tutorials",
        "Exclusive content",
        "Discount clubs",
        "Online courses",
      ],
    },
  ];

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
  </nav>

  
    <div className="container py-5">
      {/* Header */}
      <div className="row text-center mb-5">
        <div className="col">
          <h1 className="fw-bold text-light">Learn with Us</h1>
          <p className="text-light">
            Explore guides, tutorials, and resources to get the most out of your subscription.
          </p>
        </div>
      </div>

  
    <div className="container py-5">
      {/* Header */}
      <div className="row text-center mb-5">
        <div className="col">
          <h1 className="fw-bold text-light">Find the right subscriptions to sell</h1>
          <p className="text-light">
            Here are some of the best subscriptions for your business:
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="row g-4">
        {categories.map((category, index) => (
          <div className="col-md-4" key={index}>
            <h5 className="fw-bold text-primary">{category.title}</h5>
            <p className="text-light">
              {category.items.join(" | ")}
            </p>
          </div>
        ))}
      </div>
    </div>
 

      {/* Resources Grid */}
      <div className="row g-4">
        {resources.map((item) => (
          <div className="col-md-6 col-lg-4" key={item.id}>
            <div className="card shadow border-0 h-100">
              <img src={item.image} className="card-img-top" alt={item.title} />
              <div className="card-body d-flex flex-column">
                <h5 className="fw-bold text-primary">{item.title}</h5>
                <p className="text-dark">{item.description}</p>
                <a href={item.link} className="btn btn-outline-primary mt-auto">
                  Learn More →
                </a>
              </div>
            </div>
          </div>
        ))}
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
  
  export default Learn;
  