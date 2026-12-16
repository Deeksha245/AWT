import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar.jsx';

function Home() {
  return (
    <div className="card">
      <h2>Welcome to TechNova</h2>
      <p>We build fast, reliable, and modern web applications tailored to your needs.</p>
    </div>
  );
}

function About() {
  return (
    <div className="card">
      <h2>About Us</h2>
      <p>Founded in 2026, our team specializes in React, Node.js, and cloud solutions.</p>
    </div>
  );
}

function Services() {
  return (
    <div className="card">
      <h2>Our Services</h2>
      <ul className="list">
        <li>Web Application Development</li>
        <li>Mobile App Design</li>
        <li>API & Backend Integration</li>
      </ul>
    </div>
  );
}

function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
  }

  return (
    <div className="card">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <textarea rows="3" placeholder="Your Message" required />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
