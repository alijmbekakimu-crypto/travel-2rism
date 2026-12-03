import { navLinks, img } from '../data'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <a href="#" className="header__logo" aria-label="2rism">
        <img src={img('logo-light.svg')} alt="" width="68" height="35" />
        <img src={img('send-plane.svg')} alt="" width="16" height="16" />
      </a>

      <nav className="header__menu" aria-label="Main">
        {navLinks.map((l) => (
          <a key={l} href={`#${l}`} className="header__link">{l}</a>
        ))}
      </nav>

      <div className="header__user">
        <div className="header__user-data">
          <p className="header__hello">Holla,</p>
          <p className="header__name">Ales Nesetril</p>
        </div>
        <div className="header__avatar">
          <img src={img('avatar.png')} alt="" />
          <span className="header__dot" />
        </div>
      </div>
    </header>
  )
}
