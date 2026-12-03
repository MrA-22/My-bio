import Hero from "../components/sections/Hero"
import Work from "../components/sections/Work"
import Stack from "../components/sections/Stack"
import GithubActivity from "../components/sections/GithubActivity"
import Journey from "../components/sections/Journey"
import ContactCta from "../components/sections/ContactCta"
import Marquee from "../components/ui/Marquee"
import useDocumentTitle from "../hooks/useDocumentTitle"
import { profile } from "../data/profile"

const reversedTicker = [...profile.ticker].reverse()

export default function Home() {
  useDocumentTitle()

  return (
    <>
      <Hero />

      <div className="border-y border-line py-4">
        <Marquee items={profile.ticker} duration={50} />
        <Marquee items={reversedTicker} reverse outline duration={60} />
      </div>

      <Work />
      <Stack />
      <GithubActivity />
      <Journey />
      <ContactCta />
    </>
  )
}
