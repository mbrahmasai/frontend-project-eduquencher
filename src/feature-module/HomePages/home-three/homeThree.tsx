import React, { useEffect } from 'react'
import Footer from './footer'
import Banner from './section/banner'
import Topcategories from './section/top-categories'
import Feature from './section/feature'
import Masterskill from './section/master-skill'
import Trendingcourse from './section/trending-course'
import Leadingcompany from './section/leading-company'
import Knowledge from './section/knowledge'
import Testimonial from './section/testimonial'
import Becomeinstructor from './section/become-instructor'
import Latestblog from './section/latest-blog'
import Master from './section/master'
import { useLocation } from 'react-router-dom'
import Browsetutor from '../../Main/components/Browsetutor'
import TalentlmsCoursesComponent from '../../Main/components/TalentlmstrendingCoursesComponent'
import TalentlmstrendingCoursesComponent from '../../Main/components/TalentlmstrendingCoursesComponent'
import TutorQuestionnaireProfiles from '../../Main/components/TutorQuestionnaireProfiles'
const HomeThree = () => {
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
      <Banner />
      <Master />
      {/* <Topcategories /> */}
      {/* <Feature /> */}
      {/* <Masterskill /> */}
      {/* <Trendingcourse /> */}
      {/* <TalentlmstrendingCoursesComponent categoriesname="Human Resource" /> */}
      <TalentlmstrendingCoursesComponent categoriesname="Premium Courses" />
      <TutorQuestionnaireProfiles title="Featured Tutors" />
      {/* <Browsetutor title="Featured Tutors" /> */}

      {/* <Leadingcompany /> */}
      {/* <Knowledge /> */}
      {/* <Testimonial /> */}
      {/* <Becomeinstructor /> */}
      <Latestblog />
      {/* <Footer /> */}
    </>
  )
}

export default HomeThree
