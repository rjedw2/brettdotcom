import type { Route } from "./+types/home";
import HomeBanner from '../components/HomeBanner'
import HomeServicesList from '../components/HomeServicesList'
import ContactMeButton from '../components/ContactMeButton'

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Brett Osburn Music" },
    { name: "description", content: "Brett Osburn Music - Viola and Violin private lessons, small ensemble, and sectional coaching available in the Austin Texas area." },
  ];
}

export default function Home() {
    return (
        <div className='HomePage Page'>
            <HomeBanner />
            <HomeServicesList />
            <ContactMeButton />
        </div>
    )
}
