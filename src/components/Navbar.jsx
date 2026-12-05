import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="Skycast home">
        <span className="brand-mark" aria-hidden="true">✳</span>
        <span>skycast</span>
      </NavLink>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Weather</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <span className="header-note"><span className="live-dot" /> Live weather</span>
    </header>
  );
}
