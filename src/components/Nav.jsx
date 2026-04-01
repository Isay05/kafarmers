export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav__brand">
        <span className="nav__brand-name">Kafarmer&apos;s</span>
        <span className="nav__brand-sub">Lechon</span>
      </div>
      <div className="nav__links">
        <a href="#home" className="nav__link">HOME</a>
        <span className="nav__sep">&gt;</span>
        <a href="#menu" className="nav__link">MENU</a>
        <span className="nav__sep">&gt;</span>
        <a href="#about" className="nav__link">ABOUT</a>
        <span className="nav__sep">&gt;</span>
        <a href="#contact" className="nav__link">CONTACT</a>
      </div>
      <a href="#contact" className="nav__cta">Order Now</a>
    </nav>
  );
}
