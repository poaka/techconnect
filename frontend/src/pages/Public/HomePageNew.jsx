import { useEffect, useState } from 'react'
import Header from '../../components/common/Header'
import HeroSection from '../../components/specific/HeroSection'
import FeaturesSection from '../../components/specific/FeaturesSection'
import TopRatedTechnicians from '../../components/specific/TopRatedTechnicians'
import Footer from '../../components/common/Footer'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { CardSkeleton } from '../../components/common/Skeleton'

export default function HomePageNew() {
  const [loading, setLoading] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <FeaturesSection />
        <TopRatedTechnicians />
      </main>
      <Footer />
    </div>
  )
}
