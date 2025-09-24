import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';


import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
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
  </nav>

      {/* Hero */}
      <section className="text-center bg-light mt-5 mb-5 py-5">
        <div className="container">
          <h1 className="display-4 fw-bold">Monthly Subscription Boxes</h1>
          <p className="lead">Curated surprises delivered right to your doorstep.</p>
          <Link to="/price" className="btn btn-primary btn-lg mt-3">Explore Plans</Link>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Why Choose Us?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-3">
                <h5>Curated Items</h5>
                <p>Handpicked products tailored to your interests every month.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-3">
                <h5>Affordable Plans</h5>
                <p>Flexible subscription options that suit every budget.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm p-3">
                <h5>Fast Delivery</h5>
                <p>On-time doorstep delivery with hassle-free service.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Choose Your Plan</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Basic Box</h5>
                  <p className="card-text">$19/month – 3 items</p>
                  <button className="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#subscribeModal">Subscribe</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm border-primary">
                <div className="card-body">
                  <h5 className="card-title">Standard Box</h5>
                  <p className="card-text">$39/month – 5 items</p>
                  <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#subscribeModal">Subscribe</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Premium Box</h5>
                  <p className="card-text">$59/month – 8 items</p>
                  <button className="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#subscribeModal">Subscribe</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">FAQ</h2>
          <div className="accordion" id="faqAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                  What’s inside the box?
                </button>
              </h2>
              <div id="faq1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                <div className="accordion-body">Each box has a surprise mix of curated products.</div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                  Can I cancel anytime?
                </button>
              </h2>
              <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div className="accordion-body">Yes, you can pause or cancel your subscription anytime.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
<section className="py-5 ">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">How It Works</h2>
    <div className="row g-4">
      <div className="col-md-4">
        <div className="card h-100 shadow-sm p-3">
          <h5>1. Choose a Plan</h5>
          <p>Select the subscription that fits your lifestyle.</p>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card h-100 shadow-sm p-3">
          <h5>2. We Curate</h5>
          <p>Our team carefully handpicks premium items for you.</p>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card h-100 shadow-sm p-3">
          <h5>3. Enjoy Monthly</h5>
          <p>Get your box delivered and discover something new every month!</p>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Testimonials */}
<section className="py-5">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">What Our Customers Say</h2>
    <div className="row g-4">
      <div className="col-md-4">
        <div className="card p-3 shadow-sm">
          <p>"Absolutely love the surprise factor! Every month feels like a gift."</p>
          <h6>- Sarah M.</h6>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card p-3 shadow-sm">
          <p>"The quality of items is top-notch. Worth every penny!"</p>
          <h6>- James P.</h6>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card p-3 shadow-sm">
          <p>"Fast delivery and amazing curation. Highly recommend."</p>
          <h6>- Priya R.</h6>
        </div>
      </div>
    </div>
  </div>
</section>
      {/* Contact */}
      <section id="contact" className=" py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Contact Us</h2>
          <form className="row g-3 justify-content-center">
            <div className="col-md-4">
              <input type="text" className="form-control" placeholder="Your Name" required />
            </div>
            <div className="col-md-4">
              <input type="email" className="form-control" placeholder="Your Email" required />
            </div>
            <div className="col-md-8">
              <textarea className="form-control" rows="4" placeholder="Message"></textarea>
            </div>
            <div className="col-12">
              <button className="btn btn-primary">Send</button>
            </div>
          </form>
        </div>
      </section>

    

      {/* Subscribe Modal */}
      <div className="modal fade" id="subscribeModal" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Subscribe Now</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <textarea className="form-control" rows="3" required></textarea>
                </div>
                <button className="btn btn-primary w-100">Submit</button>
              </form>
            </div>
          </div>
        </div>
      </div>
  <section className="py-5">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">Stay Updated</h2>
    <p>Sign up to receive updates, offers, and sneak peeks of upcoming boxes.</p>
    <form className="row g-2 justify-content-center">
      <div className="col-md-4">
        <input type="email" className="form-control" placeholder="Enter your email" required />
      </div>
      <div className="col-auto">
        <button className="btn btn-primary">Subscribe</button>
      </div>
    </form>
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
  
  export default Home;
  