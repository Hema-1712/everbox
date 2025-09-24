import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
 import { CheckCircleFill } from "react-bootstrap-icons";


import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Price() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const features = [
  {
    title: "Global access",
    items: [
      "195 countries",
      "135+ currencies",
      "100+ payment methods",
      "1 integration",
    ],
    icon: "💳",
  },
  {
    title: "Embedded payments for platforms & marketplaces",
    items: [
      "Instant onboarding",
      "Platform management",
      "Embedded components",
      "Risk tools",
    ],
    icon: "📊",
  },
  {
    title: "Built-in fraud prevention",
    items: [
      "Powerful machine learning",
      "Adapts to new fraud patterns",
      "No integration required",
      "Fraud analytics",
    ],
    icon: "🔍",
  },
  {
    title: "Fast, predictable payouts to your bank accounts",
    items: [
      "Flexible payout options",
      "Like-for-like settlement",
      "Payout transparency",
    ],
    icon: "🏦",
  },
  {
    title: "Tools to optimise your checkout",
    items: [
      "Flexible UI components",
      "Pre-built payment forms",
      "Accelerated checkout",
      "No-code payments",
    ],
    icon: "🛒",
  },
  {
    title: "Phone, chat, and email support",
    items: [
      "24x7 support",
      "Industry-leading documentation",
      "Technical support on Discord",
    ],
    icon: "💬",
  },
  {
    title: "Payments optimisations to boost revenue",
    items: [
      "Real-time retries",
      "Auto-updated cards",
      "Customer authentication",
    ],
    icon: "📈",
  },
  {
    title: "Security, reliability and compliance",
    items: [
      "99.999% average historical uptime",
      "PCI compliant",
      "Regulatory licences globally",
    ],
    icon: "🛡️",
  },
];

const stats = [
  { value: "195+", label: "Countries" },
  { value: "135+", label: "Currencies" },
  { value: "100+", label: "Payment methods" },
  { value: "99.999%", label: "Historical uptime" },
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

 
    <section className="py-5">
      <div className="container">
        <h2 className="mb-5 fw-bold text-light">
          Features available out of the box:
        </h2>

        <div className="row g-4">
          {features.map((feature, idx) => (
            <div key={idx} className="col-12 col-md-6 col-lg-4 col-xl-3">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <div className="fs-3 mb-3">{feature.icon}</div>
                  <h5 className="card-title fw-semibold">{feature.title}</h5>
                  <ul className="list-unstyled mt-3">
                    {feature.items.map((item, i) => (
                      <li key={i} className="d-flex align-items-start mb-2">
                        <CheckCircleFill className="text-primary me-2 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>


  {/* Plans & Membership */}
<section className="py-5">
  <div className="container text-center">
    <h2 className="fw-bold text-light mb-4">Plans & Membership</h2>
    <p className="text-light mb-5">Choose the perfect subscription plan that fits your lifestyle.</p>
    <div className="row g-4">
      
      {/* Basic Plan */}
      <div className="col-md-4">
        <div className="card h-100 shadow-sm border-0">
          <div className="card-body">
            <h5 className="card-title fw-bold">Basic</h5>
            <h3 className="text-primary">$19<span className="fs-6">/mo</span></h3>
            <ul className="list-unstyled mt-3 mb-4">
              <li>✔ 1 curated box</li>
              <li>✔ Standard shipping</li>
              <li>✔ Access to newsletter</li>
            </ul>
            <button className="btn btn-outline-primary">Choose Plan</button>
          </div>
        </div>
      </div>

      {/* Standard Plan */}
      <div className="col-md-4">
        <div className="card h-100 shadow border-primary">
          <div className="card-body">
            <h5 className="card-title fw-bold">Standard</h5>
            <h3 className="text-success">$39<span className="fs-6">/mo</span></h3>
            <ul className="list-unstyled mt-3 mb-4">
              <li>✔ 2 curated boxes</li>
              <li>✔ Free shipping</li>
              <li>✔ Exclusive offers</li>
            </ul>
            <button className="btn btn-success">Most Popular</button>
          </div>
        </div>
      </div>

      {/* Premium Plan */}
      <div className="col-md-4">
        <div className="card h-100 shadow-sm border-0">
          <div className="card-body">
            <h5 className="card-title fw-bold">Premium</h5>
            <h3 className="text-danger">$59<span className="fs-6">/mo</span></h3>
            <ul className="list-unstyled mt-3 mb-4">
              <li>✔ 4 curated boxes</li>
              <li>✔ Priority shipping</li>
              <li>✔ VIP community access</li>
            </ul>
            <button className="btn btn-outline-danger">Choose Plan</button>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

{/* Our Services */}
<section className="py-5">
  <div className="container text-center">
    <h2 className="fw-bold text-light mb-4">Our Services</h2>
    <p className="mb-5 text-light">We go beyond just delivering boxes – here’s what makes us special.</p>
    <div className="row g-4">
      <div className="col-md-4">
        <div className="card h-100 shadow-sm p-4 border-0">
          <i className="bi bi-box-seam display-4 text-primary mb-3"></i>
          <h5 className="fw-bold">Curated Boxes</h5>
          <p>Every month we handpick high-quality products tailored to your interests.</p>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card h-100 shadow-sm p-4 border-0">
          <i className="bi bi-truck display-4 text-success mb-3"></i>
          <h5 className="fw-bold">Fast Delivery</h5>
          <p>Enjoy hassle-free doorstep delivery with reliable and speedy service.</p>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card h-100 shadow-sm p-4 border-0">
          <i className="bi bi-heart-fill display-4 text-danger mb-3"></i>
          <h5 className="fw-bold">Personal Touch</h5>
          <p>We add love and care to each package, making your experience truly unique.</p>
        </div>
      </div>
    </div>
  </div>
</section>





    <section className="py-5">
      <div className="container text-center">
        <div className="row g-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="col-6 col-md-3">
              <h2 className="fw-bold display-6 text-dark">{stat.value}</h2>
              <p className="text-light mb-0">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>


{/* CTA Footer */}
<section className="py-5 text-white">
  <div className="container text-center">
    <h2 className="fw-bold mb-3">Ready to Join?</h2>
    <p className="mb-4">Don’t miss out on the excitement. Subscribe today and get your first box delivered!</p>
    <a href="#plans" className="btn btn-danger btn-lg">Get Started</a>
  </div>
</section>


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
  
  export default Price;
  