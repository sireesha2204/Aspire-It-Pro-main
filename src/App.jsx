import { useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { LOGO, SITE, sendMail } from "./content";

export default function App() {
  const [page, setPage] = useState("Home");
  const [menu, setMenu] = useState(false);
  const go = (p) => { setPage(p); setMenu(false); window.scrollTo(0, 0); };
  const link = (p, label = p) => <button className={page === p ? "link on" : "link"} onClick={() => go(p)}>{label}</button>;
  return (
    <>
      <header>
        <img src={LOGO} alt="Aspire IT Pro" onClick={() => go("Home")} />
        <button className="menu" aria-label="Menu" onClick={() => setMenu(!menu)}>☰</button>
        <nav className={menu ? "open" : ""}>
          {link("Home")}{link("About", "About Us")}{link("Contact")}
        </nav>
      </header>
      {page === "Home" && <Home go={go} />}
      {page === "About" && <About />}
      {page === "Contact" && <Contact />}
      <footer>
        <div className="lead"><h2>Empowering Your Business with Cutting-Edge Software Solutions for a Digital Future</h2><button className="btn" onClick={() => go("Contact")}>Get Started</button></div>
        <div className="cols">
          <div><img src={LOGO} alt="Aspire IT Pro" /><p>We are your trusted partner in digital transformation. Specializing in cutting-edge software, AI, and cybersecurity solutions, we help businesses innovate, grow, and thrive in a competitive world.</p></div>
          <form onSubmit={(e) => sendMail(e, "Subscribe")}><h3>Join Our Community</h3><p>We will only send relevant news and no spam</p><input name="email" type="email" placeholder="Email" aria-label="Email" required /><button className="btn">Subscribe</button></form>
          <div>{link("About", "About Us")}<a href={SITE}>Blog</a>{link("Contact", "Contact Us")}<span>Privacy Policy</span></div>
        </div>
        <small><a href="https://pulsedigimedia.com/">Powered by Pulse Digital Media</a> ©2026 All Rights Reserved to ASPIRE IT PRO</small>
      </footer>
    </>
  );
}
