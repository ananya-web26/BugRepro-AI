
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import FeatureShowcaseSection from '../components/FeatureShowcaseSection'

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#19232c]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-5 py-12">
        <HeroSection />
        <FeatureShowcaseSection />
      </main>
    </div>
  )
}

export default LandingPage
