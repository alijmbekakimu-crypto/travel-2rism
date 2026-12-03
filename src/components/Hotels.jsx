import { hotels, img } from '../data'
import './Hotels.css'

export default function Hotels() {
  return (
    <section className="section" id="hotels">
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Hotels and Restaurants</h2>
          <a href="#" className="btn-secondary">
            View all <img src={img('arrow-right.svg')} alt="" />
          </a>
        </div>
        <ul className="hotels">
          {hotels.map((h) => (
            <li key={h.name} className="hotel">
              <div className="photo hotel__img"><img src={img(h.img)} alt={h.name} /></div>
              <div className="hotel__info">
                <h3 className="hotel__name">{h.name}</h3>
                <div className="hotel__row">
                  <span className="hotel__place">
                    <img src={img(h.pin)} alt="" width="16" height="16" />
                    {h.place}
                  </span>
                  <span className="hotel__stars" role="img" aria-label={`${h.rating} of 5 stars`}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <img key={i} src={img(i < h.rating ? h.star : 'star-line.svg')} alt="" width="16" height="16" />
                    ))}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
