import Hero from './components/Hero'
import Destinations from './components/Destinations'
import Hotels from './components/Hotels'
import Tips from './components/Tips'
import Activities from './components/Activities'
import About from './components/About'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Destinations />
        <Hotels />
        <Tips />
        <Activities />
        <About />
      </main>
      <Footer />
    </>
  )
}
