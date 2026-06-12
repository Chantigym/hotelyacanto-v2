import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import Rooms from '../components/sections/Rooms'
import Experiences from '../components/sections/Experiences'
import Gallery from '../components/sections/Gallery'
import LocationMap from '../components/sections/LocationMap'
import ReservationSection from '../components/sections/ReservationSection'
import Marquee from '../components/ui/Marquee'
import BackToTop from '../components/ui/BackToTop'

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Rooms />
        <Experiences />
        <Gallery />
        <LocationMap />
        <ReservationSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default HomePage
