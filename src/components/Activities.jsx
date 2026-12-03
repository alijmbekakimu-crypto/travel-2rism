import { activities, img } from '../data'
import './Activities.css'

export default function Activities() {
  return (
    <section className="section" id="activities">
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Activities</h2>
          <a href="#" className="btn-secondary">
            View all <img src={img('arrow-right.svg')} alt="" />
          </a>
        </div>
        <ul className="acts">
          {activities.map((a) => (
            <li key={a.name} className="act">
              <div className="photo act__img"><img src={img(a.img)} alt={a.name} /></div>
              <p className="act__name">{a.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
