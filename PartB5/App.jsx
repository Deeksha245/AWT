import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar.jsx';

const Home = () => (
  <div className="card">
    <h2>Welcome to TechNova</h2>
    <p>We build fast and modern web applications.</p>
  </div>
);

const About = () => (
  <div className="card">
    <h2>About Us</h2>
    <p>We specialize in React, Node.js, and cloud solutions.</p>
  </div>
);

const Services = () => (
  <div className="card">
    <h2>Our Services</h2>
    <p>Web Development • Mobile Apps • Cloud APIs</p>
  </div>
);

const Contact = () => (
  <div className="card">
    <h2>Contact Us</h2>
    <form onSubmit={(e) => { e.preventDefault(); alert("Message Sent!"); }}>
      <input placeholder="Name" required />
      <input type="email" placeholder="Email" required />
      <textarea placeholder="Message" required />
      <button>Send</button>
    </form>
  </div>
);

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
