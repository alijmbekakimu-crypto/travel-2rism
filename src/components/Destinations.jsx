import { destinations, img } from '../data'
import './Destinations.css'

export default function Destinations() {
  return (
    <section className="section section--first" id="destinations">
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Popular Destinations</h2>
        </div>
        <ul className="dest">
          {destinations.map((d) => (
            <li key={d.name} className="dest__item">
              <div className="photo dest__img"><img src={img(d.img)} alt={d.name} /></div>
              <div>
                <p className="dest__name">{d.name}</p>
                <p className="dest__sub">{d.sub}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
