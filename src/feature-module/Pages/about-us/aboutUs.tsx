import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Breadcrumb from '../../../core/common/Breadcrumb/breadcrumb'
import AboutSection from './section/aboutSection'
import Benefits from './section/benefits'
import Institution from './section/institution'
import Counter from './section/counter'
import Testimonials from './section/testimonials'
import Faq from './section/faq'
import Master from './section/master'
import Browsetutor from '../../Main/components/Browsetutor'

const AboutUs = () => {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }, [location])
  return (
    <>
         {/* <Breadcrumb title="About Us" /> */}
         <Master />
         {/* <AboutSection /> */}
         
         <Benefits />
         {/* <Institution />
         <Counter /> */}
         {/* <Testimonials /> */}
         <Browsetutor title='Featured Tutors'/>
         {/* <Faq /> */}
    </>
  )
}

export default AboutUs