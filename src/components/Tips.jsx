import { tips, img } from '../data'
import './Tips.css'

export default function Tips() {
  return (
    <section className="section" id="tours">
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Travel Tips and Advice</h2>
          <a href="#" className="btn-secondary">
            View all <img src={img('arrow-right.svg')} alt="" />
          </a>
        </div>
        <div className="tips">
          {tips.map((t) => (
            <article key={t.title} className="tip">
              <div className="photo tip__img"><img src={img(t.img)} alt={t.title} /></div>
              <div className="tip__content">
                <div className="tip__text">
                  <h3 className="tip__title">{t.title}</h3>
                  <p className="tip__p">{t.text}</p>
                </div>
                <div className="tip__info">
                  <span><img src={img('calendar.svg')} alt="" width="16" height="16" />{t.date}</span>
                  <span><img src={img('user.svg')} alt="" width="16" height="16" />{t.author}</span>
                  <span><img src={img('chat.svg')} alt="" width="16" height="16" />{t.comments}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
