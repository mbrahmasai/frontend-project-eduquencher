import React from 'react'
import { Link } from 'react-router-dom'
import ImageWithBasePath from '../../../core/common/imageWithBasePath'
import { all_routes } from '../../router/all_routes'

const Footer = () => {
  return (
    <footer className="footer footer-three">
      {/* Footer Top */}
      <div className="footer-top aos" data-aos="fade-up">
        <div className="container">
          <div className="row justify-content-between row-gap-4">
            <div className="col-lg-3 col-md-12">
              {/* Footer Widget */}
              <div className="footer-widget footer-about">
                <div className="footer-logo align-items-center d-flex align-self-center">
                  <div style={{ filter: 'brightness(0) invert(1)' }}>
                    <ImageWithBasePath 
                      className="img-fluid" 
                      src="assets/img/logo.png" 
                      alt="logo"
                    />
                  </div>
                </div>
                <div className="footer-about-content">
                  <p>
                    EduQuencher is your all-in-one online learning platform designed to meet the diverse needs of students, professionals, educators, and families.
                  </p>
                </div>
                <div className="d-flex align-items-center gap-2 flex-wrap">
                   <span style={{color: 'white'}}>Coming Soon to App Store and Google Play</span>
                  <Link to="#">
                    <ImageWithBasePath
                      src="assets/img/icons/appstore.svg"
                      alt=""
                      className="img-fluid"
                    />
                  </Link>
                  <Link to="#">
                    <ImageWithBasePath
                      src="assets/img/icons/googleplay.svg"
                      alt=""
                      className="img-fluid"
                    />
                  </Link>
                </div>
              </div>
              {/* /Footer Widget */}
            </div>
            <div className="col-lg-9">
              <div className="row row-gap-4">
                <div className="col-lg-3 col-md-6">
                  {/* Footer Widget */}
                  <div className="footer-widget footer-menu">
                    <h6 className="footer-title">Engagement</h6>
                    <ul>
                      <li>
                        <Link to={all_routes.about_us}>About Us</Link>
                      </li>
                      <li>
                        <Link to={`${all_routes.homethree}#latest-blog`}>Blogs</Link>
                      </li>
                      <li>
                        <Link to={all_routes.careers}>Careers</Link>
                      </li>
                      <li>
                        <Link to={'https://qualtricsxmwbwnfffsf.qualtrics.com/jfe/form/SV_29yvdHyJDdGu9FA'}>Provide Feedback</Link>
                      </li>
                      <li>
                        <Link to={all_routes.contactUs}>Contact Us</Link>
                      </li>
                    </ul>
                  </div>
                  {/* /Footer Widget */}
                </div>
                <div className="col-lg-3 col-md-6">
                  {/* Footer Widget */}
                  <div className="footer-widget footer-menu">
                    <h6 className="footer-title">Tutoring & Services</h6>
                    <ul>
                      <li>
                        <Link to={all_routes.pricingPlan}>Apply For Tutoring</Link>
                      </li>
                      <li>
                        <Link to={all_routes.pricingPlan}>Apply For Trainer/Course Instructor</Link>
                      </li>
                      <li>
                        <Link to={all_routes.browsetutor}>Find a Tutor</Link>
                      </li>
                      <li>
                        <Link to={all_routes.pricingPlan}>Request a Tutor</Link>
                      </li>

                    </ul>
                  </div>
                  {/* /Footer Widget */}
                </div>
                <div className="col-lg-6 col-md-6">
                  {/* Footer Widget */}
                  <div className="footer-widget footer-menu">
                    <h6 className="footer-title">Course Categories</h6>
                    <div className="d-flex gap-4 flex-nowrap w-100">
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <Link to={all_routes.courseDetails} className="fw-semibold">Academics</Link>
                        <ul className="mt-4 ps-3 small">
                          <li><Link to="#">English Language Arts</Link></li>
                          <li><Link to="#">Mathematics</Link></li>
                          <li><Link to="#">Science</Link></li>
                          <li><Link to="#">Social Studies</Link></li>
                          <li><Link to="#">World Languages and more</Link></li>
                        </ul>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <Link to={all_routes.studentCertificates} className="fw-semibold">Professional Development</Link>
                        <ul className="mt-2 ps-3 small">
                          <li><Link to="#">Business Skills</Link></li>
                          <li><Link to="#">Technology</Link></li>
                          <li><Link to="#">Leadership and Management</Link></li>
                          <li><Link to="#">Personal Development</Link></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* /Footer Widget */}
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Footer Top */}
      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          {/* Copyright */}
          <div className="row row-gap-3">
            <div className="col-md-4">
              <div className="copyright-text">
                <p>
                  Copyright 2025 © EduQuencher. All
                  right reserved.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <a href="https://www.facebook.com/people/EduQuencher/61578607291531/" target="_blank" rel="noopener noreferrer">
                  <ImageWithBasePath
                    src="assets/img/icons/fb.svg"
                    alt="facebook"
                    className="img-fluid"
                  />
                </a>
                <a href="https://www.instagram.com/eduquencher/" target="_blank" rel="noopener noreferrer">
                  <ImageWithBasePath
                    src="assets/img/icons/instagram.svg"
                    alt="instagram"
                    className="img-fluid"
                  />
                </a>
                <a href="https://www.youtube.com/@EduQuencher" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-youtube" style={{ fontSize: 24, color: '#FF0000' }}></i>
                </a>
                <a href="https://www.linkedin.com/company/eduquencher" target="_blank" rel="noopener noreferrer">
                  <ImageWithBasePath
                    src="assets/img/icons/linkedin.svg"
                    alt="linkedin"
                    className="img-fluid"
                  />
                </a>
                <a href="https://x.com/eduquencher" target="_blank" rel="noopener noreferrer">
                  <ImageWithBasePath
                    src="assets/img/icons/x.svg"
                    alt="x"
                    className="img-fluid"
                  />
                </a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="privacy-link">
                <Link to={all_routes.termsConditions} className="mb-0">
                  Terms of Use
                </Link>
                <Link to={all_routes.privacyPolicy}>Privacy Policy</Link>
              </div>
            </div>
          </div>
          {/* /Copyright */}
        </div>
      </div>
      {/* /Footer Bottom */}
    </footer>

  )
}

export default Footer