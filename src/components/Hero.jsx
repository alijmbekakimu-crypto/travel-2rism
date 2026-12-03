import Header from './Header'
import { img } from '../data'
import './Hero.css'

const fields = [
  { icon: 'pin-search.svg', label: 'Location', value: 'Explore nearby destinations', wide: true },
  { icon: 'riding.svg', label: 'Activity', value: 'All Activities' },
  { icon: 'calendar-event.svg', label: 'When', value: 'Choose a Date' },
  { icon: 'user-group.svg', label: 'Guests', value: '1 guest' },
]

export default function Hero() {
  return (
    <section className="hero">
      <img className="hero__bg" src={img('hero-bg.png')} alt="" />

      <div className="hero__container">
        <Header />

        <div className="hero__cta">
          <h1 className="hero__title">Discover the most engaging places</h1>
          <a href="#destinations" className="btn">
            <img src={img('global.svg')} alt="" />
            Discover on 3D Globe
          </a>
        </div>

        <form className="search" onSubmit={(e) => e.preventDefault()}>
          {fields.map((f, i) => (
            <div key={f.label} className="search__group">
              {i > 0 && <img className="search__divider" src={img('divider.svg')} alt="" />}
              <label className={`search__input ${f.wide ? 'search__input--wide' : ''}`}>
                <img src={img(f.icon)} alt="" width="24" height="24" />
                <span className="search__content">
                  <span className="search__label">{f.label}</span>
                  <span className="search__value">{f.value}</span>
                </span>
              </label>
            </div>
          ))}
          <button type="submit" className="search__btn" aria-label="Search">
            <img src={img('search.svg')} alt="" width="24" height="24" />
          </button>
        </form>
      </div>
    </section>
  )
}
