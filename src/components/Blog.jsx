import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import icon1 from '../assets/images/b1.avif';
import icon2 from '../assets/images/b2.jpg';
import icon3  from '../assets/images/b3.jpg';


import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const blogs = [
    {
      id: 1,
      title: "The Future of Subscription Boxes",
      excerpt:
        "Discover how subscription services are transforming the way people shop, from food to fashion and beyond...",
      image: icon1,
    },
    {
      id: 2,
      title: "5 Tips for Running a Successful Online Business",
      excerpt:
        "Starting an online business is exciting but comes with challenges. Here are 5 proven tips to help you grow...",
      image: icon2,
    },
    {
      id: 3,
      title: "Eco-Friendly Packaging Trends in 2025",
      excerpt:
        "Sustainability is no longer optional. Learn about the latest packaging innovations for a greener tomorrow...",
      image: icon3,
    },
  ];
  const faqs = [
    {
      question: "What is a subscription box service?",
      answer:
        "A subscription box is a recurring delivery of niche products packaged as an experience, designed to surprise and delight customers each month.",
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer:
        "Yes, you can cancel your subscription at any time through your account settings. No hidden fees or penalties.",
    },
    {
      question: "Do you ship internationally?",
      answer:
        "Currently, we ship across India and select international locations. Shipping costs may vary based on location.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "You can reach our support team via the Contact Us page, or email us at support@example.com.",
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
          <h1 className="fw-bold text-light">Our Blog</h1>
          <p className="text-light">Insights, stories, and updates from our team.</p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="row g-4">
        {blogs.map((blog) => (
          <div className="col-md-4" key={blog.id}>
            <div className="card shadow border-0 h-100">
              <img
                src={blog.image}
                className="card-img-top"
                alt={blog.title}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="fw-bold">{blog.title}</h5>
                <p className="text-muted">{blog.excerpt}</p>
                <a href="#" className="btn btn-outline-primary mt-auto">
                  Read More →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
 

    <div className="container py-5">
      {/* Header */}
      <div className="row text-center mb-5">
        <div className="col">
          <h1 className="fw-bold text-light">Frequently Asked Questions</h1>
          <p className="text-light">
            Find answers to some of the most common questions about our services.
          </p>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="accordion" id="faqAccordion">
        {faqs.map((faq, index) => (
          <div className="accordion-item mb-3 shadow-sm border-0" key={index}>
            <h2 className="accordion-header" id={`heading${index}`}>
              <button
                className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
                aria-expanded={index === 0 ? "true" : "false"}
                aria-controls={`collapse${index}`}
              >
                {faq.question}
              </button>
            </h2>
            <div
              id={`collapse${index}`}
              className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
              aria-labelledby={`heading${index}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">{faq.answer}</div>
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
  
  export default Blog;
  