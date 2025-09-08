import React from 'react'
import ImageWithBasePath from '../../../../core/common/imageWithBasePath'
import { Link } from 'react-router-dom'
import { all_routes } from '../../../router/all_routes';

const Latestblog = () => {
    const route = all_routes

    return (
        <section id="latest-blog">
            {/* Latest Blog */}
            <div className="section latest-blog mt-5">
                <div className="mb-5">
                    <div className="section-header text-center aos" data-aos="fade-up">
                        <h2>Latest blogs</h2>
                        <p className="mb-0">
                            Dont Miss Stay Updated with the Latest Articles and Insights
                        </p>
                    </div>
                    <div className="row row-gap-4 justify-content-center">
                        <div className="col-md-6 col-lg-4">
                            <div className="blog-wrap shadow-sm mb-0">
                                <div className="blog-img">
                                    <Link to="/blog/static-blog-detail-2">
                                        <ImageWithBasePath
                                            className="img-fluid blog-img-custom-height"
                                            alt="Img"
                                            src="assets_new/images/Home/homeblog1.jpeg"
                                        />
                                    </Link>
                                </div>
                                <div className="blog-content">
                                    <h5 style={{ minHeight: '64px', display: 'flex', alignItems: 'center', lineHeight: 1.3, wordBreak: 'break-word', whiteSpace: 'normal' }}>
                                        <Link to="/blog/static-blog-detail">
                                            Train Like a Pro: How EduQuencher’s AI Communication Coach Helps You Speak with Confidence
                                        </Link>
                                    </h5>
                                    <div className="d-flex align-items-center justify-content-center gap-2">
                                        <Link to="#" onClick={(e) => { e.preventDefault(); window.open(" https://www.facebook.com/people/EduQuencher/61578607291531/", "_blank"); }}>
                                            <ImageWithBasePath
                                                src="assets/img/icons/fb.svg"
                                                alt="facebook"
                                                className="img-fluid"
                                            />
                                        </Link>
                                        <Link to="#" onClick={(e) => { e.preventDefault(); window.open("https://www.instagram.com/eduquencher/", "_blank"); }}>
                                            <ImageWithBasePath
                                                src="assets/img/icons/instagram.svg"
                                                alt="facebook"
                                                className="img-fluid"
                                            />
                                        </Link>

                                        <Link to="#" onClick={(e) => { e.preventDefault(); window.open("https://www.linkedin.com/company/eduquencher/", "_blank"); }}>
                                            <ImageWithBasePath
                                                src="assets/img/icons/linkedin.svg"
                                                alt="linkedin"
                                                className="img-fluid"
                                            />
                                        </Link>
                                        <Link to="#" onClick={(e) => { e.preventDefault(); window.open("https://x.com/eduquencher", "_blank"); }}>
                                            <ImageWithBasePath
                                                src="assets/img/icons/x.svg"
                                                alt="facebook"
                                                className="img-fluid"
                                            />
                                        </Link>
                                        <a href="https://www.youtube.com/@EduQuencher" target="_blank" rel="noopener noreferrer">
                                            <i className="fab fa-youtube" style={{ fontSize: 20, color: '#FF0000' }}></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="col-md-6 col-lg-4">
                            <div className="blog-wrap shadow-sm mb-0">
                                <div className="blog-img">
                                    <Link to="/blog/static-blog-detail">
                                        <ImageWithBasePath
                                            className="img-fluid blog-img-custom-height"
                                            alt="Img"
                                            src="assets_new/images/Home/homeblog2.jpeg"
                                        />
                                    </Link>
                                </div>
                                <div className="blog-content">
                                    <h5 style={{ minHeight: '64px', display: 'flex', alignItems: 'center', lineHeight: 1.3, wordBreak: 'break-word', whiteSpace: 'normal' }}>
                                        <Link to="/blog/static-blog-detail-2">
                                            Launch Your Career with Confidence: How EduQuencher’s Career Studio Sets You Up for Success
                                        </Link>
                                    </h5>
                                    <div className="d-flex align-items-center justify-content-center gap-2">
                                        <Link to="#" onClick={(e) => { e.preventDefault(); window.open(" https://www.facebook.com/people/EduQuencher/61578607291531/", "_blank"); }}>
                                            <ImageWithBasePath
                                                src="assets/img/icons/fb.svg"
                                                alt="facebook"
                                                className="img-fluid"
                                            />
                                        </Link>
                                        <Link to="#" onClick={(e) => { e.preventDefault(); window.open("https://www.instagram.com/eduquencher/", "_blank"); }}>
                                            <ImageWithBasePath
                                                src="assets/img/icons/instagram.svg"
                                                alt="facebook"
                                                className="img-fluid"
                                            />
                                        </Link>

                                        <Link to="#" onClick={(e) => { e.preventDefault(); window.open("https://www.linkedin.com/company/eduquencher/", "_blank"); }}>
                                            <ImageWithBasePath
                                                src="assets/img/icons/linkedin.svg"
                                                alt="linkedin"
                                                className="img-fluid"
                                            />
                                        </Link>
                                        <Link to="#" onClick={(e) => { e.preventDefault(); window.open("https://x.com/eduquencher", "_blank"); }}>
                                            <ImageWithBasePath
                                                src="assets/img/icons/x.svg"
                                                alt="facebook"
                                                className="img-fluid"
                                            />  
                                        </Link>
                                        <a href="https://www.youtube.com/@EduQuencher" target="_blank" rel="noopener noreferrer">
                                            <i className="fab fa-youtube" style={{ fontSize: 20, color: '#FF0000' }}></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Latestblog
