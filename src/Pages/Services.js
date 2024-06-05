import React from 'react'
import ContactMeButton from '../components/ContactMeButton'
import ServiceCard from '../components/ServiceCard'

import cardinal from '../assets/cardinalEnsemble.jpg'


const Services = () => {
  return (
    <div className='ServicesPage Page'>
      <h1>Services</h1>
      <div className='ServiceCards'>
        <ServiceCard imageSource={cardinal} headerText="Private Lessons" bodyText="With one-on-one coaching..."/>
        <ServiceCard imageSource={cardinal} headerText="Sectional Coachings" bodyText="Authorized to work in Lake Travis ISD schools, I can..."/>
        <ServiceCard imageSource={cardinal} headerText="Small Ensemble Performances" bodyText="I have many years experience performing with the Austin Civic Orchestra..."/>
      </div>
      <ContactMeButton />
    </div>
  )
}

export default Services