import { useEffect, useState } from 'react'
import { WEDDING_DATA as D } from './data/weddingData'
import MusicButton from './components/MusicButton'
import { initMusic, playMusic, chime } from './lib/music'
import FallingPetals from './components/FallingPetals'
import InvitationIntro from './components/InvitationIntro'
import WeddingHero from './components/WeddingHero'
import Countdown from './components/Countdown'
import InvitationCard from './components/InvitationCard'
import WeddingEvents from './components/WeddingEvents'
import PhotoGallery from './components/PhotoGallery'
import { VenueSection, BlessingSection, RSVPSection, WeddingFooter } from './components/Sections'
const NAV = [['home', 'Home'], ['invitation', 'Invitation'], ['events', 'Events'], ['venue', 'Venue'], ['gallery', 'Gallery'], ['rsvp', 'RSVP']]
initMusic(D.music)
export default function App() {
  const [opened, setOpened] = useState(false)
  useEffect(() => { document.body.style.overflow = opened ? '' : 'hidden' }, [opened])
  return (
    <>
      {opened && <FallingPetals count={12} />}
      {opened && <MusicButton />}
      {!opened && <InvitationIntro data={D} onOpen={() => { chime(); playMusic() }} onDone={() => setOpened(true)} />}
      <div className={'site' + (opened ? ' show' : '')} aria-hidden={!opened}>
        {/* <nav className="nav">{NAV.map(([id, l]) => <a key={id} href={'#' + id}>{l}</a>)}</nav> */}
        <WeddingHero data={D} />
        <Countdown data={D} />
        <InvitationCard data={D} />
        <WeddingEvents data={D} />
        
        <BlessingSection data={D} />
        <RSVPSection data={D} />
        <WeddingFooter data={D} />
      </div>
    </>
  )
}
