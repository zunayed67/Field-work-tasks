import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = ["Home", "About", "Services", "Prices", "Team", "Contact", "Task 4", "Ecommerce Store", "Taskly"];
const paths = { Home: "/home", "Ecommerce Store": "/home/store" };

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="topbar">
        <div className="wrap">
          <span>📍 123 Street, New York, USA</span>
          <span>✉ info@example.com</span>
          <span>🕘 Mon - Fri: 09:00 am - 07:00 pm</span>
          <strong>📞 +012 345 67890</strong>
        </div>
      </div>
      <div className="navbar">
        <div className="wrap">
          <Link to="/home" className="logo"><i>🔧</i>Ce<b>pair</b></Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
          <nav className={open ? "open" : ""}>
            {links.map((l) =>
              paths[l] ? (
                <Link key={l} to={paths[l]} className={paths[l] === pathname ? "active" : ""}>{l}</Link>
              ) : (
                <a key={l} href="#" onClick={(e) => e.preventDefault()}>{l}</a>
              )
            )}
            <button className="btn">Get a Quote</button>
          </nav>
        </div>
      </div>
    </header>
  );
}
