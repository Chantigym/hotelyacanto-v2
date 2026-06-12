import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Rooms from '../components/sections/Rooms'
import Experiences from '../components/sections/Experiences'
import Gallery from '../components/sections/Gallery'
import LocationMap from '../components/sections/LocationMap'
import ReservationSection from '../components/sections/ReservationSection'

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Experiences />
        <Gallery />
        <LocationMap />
        <ReservationSection />
      </main>
      <Footer />
    </>
  )
}

export default HomePage
