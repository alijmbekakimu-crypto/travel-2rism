import { footerCols, img } from '../data'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <div className="footer__brand-top">
            <a href="#" className="header__logo" aria-label="2rism">
              <img src={img('logo-dark.svg')} alt="" width="68" height="35" />
              <img src={img('send-plane.svg')} alt="" width="16" height="16" />
            </a>
            <p className="footer__about">
              We always make our customers happy by providing as many choises as possible
            </p>
          </div>
          <div className="footer__socials">
            <a href="#" aria-label="Facebook"><img src={img('facebook.svg')} alt="" width="32" height="32" /></a>
            <a href="#" aria-label="Twitter"><img src={img('twitter.svg')} alt="" width="32" height="32" /></a>
            <a href="#" aria-label="Instagram"><img src={img('instagram.svg')} alt="" width="32" height="32" /></a>
          </div>
        </div>

        <div className="footer__cols">
          {footerCols.map((c) => (
            <div key={c.title} className="footer__col">
              <h4 className="footer__title">{c.title}</h4>
              <ul className="footer__links">
                {c.links.map((l) => <li key={l}><a href="#">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__news">
          <h4 className="footer__title">Subscribe on our destination review newsletters</h4>
          <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
            <label className="footer__input">
              <img src={img('mail.svg')} alt="" width="24" height="24" />
              <span className="search__content">
                <span className="search__label">Your Email</span>
                <input type="email" className="footer__email" defaultValue="johndoe@gmail.com" aria-label="Your Email" />
              </span>
            </label>
            <button type="submit" className="btn" aria-label="Subscribe">
              <img src={img('arrow-right-fill.svg')} alt="" />
            </button>
          </form>
        </div>
      </div>
    </footer>
  )
}
