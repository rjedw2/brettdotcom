import React from 'react'
import HomeBanner from '../components/HomeBanner'
import HomeServicesList from '../components/HomeServicesList'
import ContactMeButton from '../components/ContactMeButton'


const Home = () => {
    return (
        <div className='HomePage Page'>
            <HomeBanner />
            <HomeServicesList />
            <ContactMeButton />
        </div>
    )
}

export default Home