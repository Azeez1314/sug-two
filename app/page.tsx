import { Navbar } from "@/app/components/navbar"
import { Hero } from "@/app/components/hero"
import { Footer } from "@/app/components/footer"
import { DonationSection } from "@/app/components/donationsection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <DonationSection />
      <Footer />
    </>
  )
}
