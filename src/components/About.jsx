import { img } from '../data'
import './About.css'

export default function About() {
  return (
    <section className="section" id="contact">
      <div className="about">
        <div className="about__col">
          <h2 className="section__title">About Us</h2>
          <p className="about__text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse a sapien justo. Nulla facilisis
            tristique imperdiet. Nullam a placerat odio. Sed in ex augue. Aliquam porta consectetur lorem sit amet
            ultrices. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
          </p>
          <a href="#" className="btn-secondary about__btn">
            Read more <img src={img('arrow-right.svg')} alt="" />
          </a>
        </div>
        <div className="photo about__img"><img src={img('about.png')} alt="" /></div>
      </div>
    </section>
  )
}
