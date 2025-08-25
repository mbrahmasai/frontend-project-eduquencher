import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import ImageWithBasePath from '../../../../core/common/imageWithBasePath'
import Slider from 'react-slick';
import { all_routes } from '../../../router/all_routes';
import Browsetutor from '../../../Main/components/Browsetutor';

const Trendingcourse = () => {

    interface Tutor {
        name: string;
        title: string;
        degree: string;
        experience: string;
        specialties: string;
        image?: string;
    }

    const tutors: Tutor[] = [
        {
            name: "Joshua Cesario",
            title: "Mathematics Expert",
            degree: "Stanford graduate",
            experience: "2+ years experience",
            specialties: "Math, Science",
        },
        {
            name: "Keache Liburd",
            title: "Chemistry & Language Specialist",
            degree: "Stanford Ph.D, Professor",
            experience: "7 years experience",
            specialties: "Chemistry, Math, English language arts",
        },
        {
            name: "Samuel Beckett",
            title: "High School Tutor",
            degree: "Stanford graduate",
            experience: "3+ years experience",
            specialties:
            "English, Math, Science, Social Studies, Chemistry, English Grammar (all ages), SAT/ACT Biology",
        },
        {
            name: "David Paradzik",
            title: "Multi-Subject Mentor",
            degree: "Curriculum designer",
            experience: "30 years of experience",
            specialties:
            "Music, SAT/ACT, Math, History, ESL, TOEFL, CSAT, ISEE, English, History, Curriculum design (except Higher Math)",
        },
    ];

    const route = all_routes;
    const [selectedItems, setSelectedItems] = useState(Array(12).fill(false));
    const handleItemClick = (index: number) => {
      setSelectedItems((prevSelectedItems) => {
        const updatedSelectedItems = [...prevSelectedItems];
        updatedSelectedItems[index] = !updatedSelectedItems[index];
        return updatedSelectedItems;
      });
    };
    const trendingslider = {
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
              infinite: true,
              dots: true,
            },
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      };

      const trendingslider2 = {
        dots: true,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 4,
              slidesToScroll: 1,
              infinite: true,
              dots: true,
            },
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      };

    const getInitials = (fullName: string) => {
        const parts = fullName.split(" ");
        const first = parts[0]?.charAt(0) ?? "";
        const last = parts[1]?.charAt(0) ?? "";
        return (first + last).toUpperCase();
    };

    return (
        <>
            {/* Trending Course */}
            <div className="section trend-course mt-5">
                <div className="home-three-sec-bg">
                    {/* <ImageWithBasePath
                        src="assets/img/bg/bg-3.png"
                        alt="img"
                        className="img-fluid sec-bg-01"
                    />
                    <ImageWithBasePath
                        src="assets/img/bg/bg-4.png"
                        alt="img"
                        className="img-fluid sec-bg-02"
                    /> */}
                </div>
                <div>
                    <div
                        className="d-flex align-items-center justify-content-between flex-wrap gap-3 aos "
                        data-aos="fade-up"
                    >
                        <div className="section-header">
                            <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                What’s New
                            </span>
                            <h2 className="mb-0">Trending Courses</h2>
                        </div>
                        <div>
                            <Link to={route.courseList} className="btn btn-secondary btn-xl">
                                View all Courses
                            </Link>
                        </div>
                    </div>
                    <Slider {...trendingslider}>
                        <div>
                            <div className="course-box trend-box">
                                <div
                                    className="course-item course-item-three mx-0 flex-fill aos"
                                    data-aos="fade-up"
                                >
                                    <div className="course-img">
                                        <Link to={route.courseDetails}>
                                            <ImageWithBasePath
                                                className="img-fluid"
                                                alt="Img"
                                                src="assets/img/course/course-40.jpg"
                                            />
                                        </Link>
                                        <div className="price">
                                            <h3>
                                                $200 <span>$99.00</span>
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="course-content">
                                        <div className="course-user">
                                            <div className="course-user-img">
                                                <Link to={route.instructorProfile}>
                                                    <ImageWithBasePath
                                                        src="assets/img/avatar/avatar-27.jpg"
                                                        alt="Img"
                                                        className="img-fluid"
                                                    />
                                                </Link>
                                                <div className="course-name">
                                                    <h4>
                                                        <Link to={route.instructorProfile}>John Michael</Link>
                                                    </h4>
                                                    <p>Instructor</p>
                                                </div>
                                            </div>
                                            <div className="course-share d-flex align-items-center justify-content-center">
                                                <Link to="#" onClick={() => handleItemClick(12)}>
                                                    <i className={`fa-regular fa-heart ${selectedItems[12] ? 'color-active' : ''}`}/>
                                                </Link>
                                            </div>
                                        </div>
                                        <h3 className="title">
                                            <Link to={route.courseDetails}>
                                                Learn JavaScript and Express to become a professional
                                                JavaScript
                                            </Link>
                                        </h3>
                                        <div className="course-info d-flex align-items-center">
                                            <div className="course-lesson d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-3.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>13+ Lesson</p>
                                            </div>
                                            <div className="course-time d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-4.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>10hr 30min</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="rating m-0">
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star" />
                                                <span className="d-inline-block average-rating">
                                                    <span>4.0</span> (15)
                                                </span>
                                            </div>
                                            <Link
                                                to={route.courseCheckout}
                                                className="btn btn-primary btn-xl d-inline-flex align-items-center"
                                            >
                                                <i className="isax isax-shopping-cart5 me-2" />
                                                Buy Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="course-box trend-box">
                                <div
                                    className="course-item course-item-three mx-0 flex-fill aos"
                                    data-aos="fade-up"
                                >
                                    <div className="course-img">
                                        <Link to={route.courseDetails}>
                                            <ImageWithBasePath
                                                className="img-fluid"
                                                alt="Img"
                                                src="assets/img/course/course-41.jpg"
                                            />
                                        </Link>
                                        <div className="price">
                                            <h3>
                                                $300 <span>$99.00</span>
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="course-content">
                                        <div className="course-user">
                                            <div className="course-user-img">
                                                <Link to={route.instructorProfile}>
                                                    <ImageWithBasePath
                                                        src="assets/img/avatar/avatar-22.jpg"
                                                        alt="Img"
                                                        className="img-fluid"
                                                    />
                                                </Link>
                                                <div className="course-name">
                                                    <h4>
                                                        <Link to={route.instructorProfile}>John Smith</Link>
                                                    </h4>
                                                    <p>Instructor</p>
                                                </div>
                                            </div>
                                            <div className="course-share d-flex align-items-center justify-content-center">
                                                <Link to="#" onClick={() => handleItemClick(11)}>
                                                    <i className={`fa-regular fa-heart ${selectedItems[11] ? 'color-active' : ''}`}/>
                                                </Link>
                                            </div>
                                        </div>
                                        <h3 className="title">
                                            <Link to={route.courseDetails}>
                                                Responsive Web Design Essentials HTML5 CSS3 and Bootstrap
                                            </Link>
                                        </h3>
                                        <div className="course-info d-flex align-items-center">
                                            <div className="course-lesson d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-3.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>10+ Lesson</p>
                                            </div>
                                            <div className="course-time d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-4.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>11hr 30min</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="rating m-0">
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star" />
                                                <span className="d-inline-block average-rating">
                                                    <span>4.2</span> (15)
                                                </span>
                                            </div>
                                            <Link
                                                to={route.courseCheckout}
                                                className="btn btn-primary btn-xl d-inline-flex align-items-center"
                                            >
                                                <i className="isax isax-shopping-cart5 me-2" />
                                                Buy Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="course-box trend-box">
                                <div
                                    className="course-item course-item-three mx-0 flex-fill aos"
                                    data-aos="fade-up"
                                >
                                    <div className="course-img">
                                        <Link to={route.courseDetails}>
                                            <ImageWithBasePath
                                                className="img-fluid"
                                                alt="Img"
                                                src="assets/img/course/course-44.jpg"
                                            />
                                        </Link>
                                        <div className="price">
                                            <h3>
                                                $100 <span>$99.00</span>
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="course-content">
                                        <div className="course-user">
                                            <div className="course-user-img">
                                                <Link to={route.instructorProfile}>
                                                    <ImageWithBasePath
                                                        src="assets/img/avatar/avatar-23.jpg"
                                                        alt="Img"
                                                        className="img-fluid"
                                                    />
                                                </Link>
                                                <div className="course-name">
                                                    <h4>
                                                        <Link to={route.instructorProfile}>Lavern M.</Link>
                                                    </h4>
                                                    <p>Instructor</p>
                                                </div>
                                            </div>
                                            <div className="course-share d-flex align-items-center justify-content-center">
                                                <Link to="#" onClick={() => handleItemClick(10)}>
                                                    <i className={`fa-regular fa-heart ${selectedItems[10] ? 'color-active' : ''}`}/>
                                                </Link>
                                            </div>
                                        </div>
                                        <h3 className="title">
                                            <Link to={route.courseDetails}>
                                                The Complete App Design Course - UX, UI and Design Thinking
                                            </Link>
                                        </h3>
                                        <div className="course-info d-flex align-items-center">
                                            <div className="course-lesson d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-3.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>8+ Lesson</p>
                                            </div>
                                            <div className="course-time d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-4.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>8hr 30min</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="rating m-0">
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star" />
                                                <span className="d-inline-block average-rating">
                                                    <span>4.3</span> (15)
                                                </span>
                                            </div>
                                            <Link
                                                to={route.courseCheckout}
                                                className="btn btn-primary btn-xl d-inline-flex align-items-center"
                                            >
                                                <i className="isax isax-shopping-cart5 me-2" />
                                                Buy Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="course-box d-flex aos">
                                <div
                                    className="course-item course-item-three mx-0 flex-fill aos"
                                    data-aos="fade-up"
                                >
                                    <div className="course-img">
                                        <Link to={route.courseDetails}>
                                            <ImageWithBasePath
                                                className="img-fluid"
                                                alt="Img"
                                                src="assets/img/course/course-42.jpg"
                                            />
                                        </Link>
                                        <div className="price combo">
                                            <h3>Free</h3>
                                        </div>
                                    </div>
                                    <div className="course-content">
                                        <div className="course-user">
                                            <div className="course-user-img">
                                                <Link to={route.instructorProfile}>
                                                    <ImageWithBasePath
                                                        src="assets/img/avatar/avatar-23.jpg"
                                                        alt="Img"
                                                        className="img-fluid"
                                                    />
                                                </Link>
                                                <div className="course-name">
                                                    <h4>
                                                        <Link to={route.instructorProfile}>John Smith</Link>
                                                    </h4>
                                                    <p>Instructor</p>
                                                </div>
                                            </div>
                                            <div className="course-share d-flex align-items-center justify-content-center">
                                                <Link to="#" onClick={() => handleItemClick(9)}>
                                                    <i className={`fa-regular fa-heart ${selectedItems[9] ? 'color-active' : ''}`}/>
                                                </Link>
                                            </div>
                                        </div>
                                        <h3 className="title">
                                            <Link to={route.courseDetails}>
                                                Build Responsive Real World Websites with HTML5 and CSS3
                                            </Link>
                                        </h3>
                                        <div className="course-info d-flex align-items-center">
                                            <div className="rating-img d-flex align-items-center">
                                                <ImageWithBasePath src="assets/img/icons/icon-3.svg" alt="Img" />
                                                <p>13+ Lesson</p>
                                            </div>
                                            <div className="course-view d-flex align-items-center">
                                                <ImageWithBasePath src="assets/img/icons/icon-4.svg" alt="Img" />
                                                <p>10hr 30min</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="rating m-0">
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star" />
                                                <span className="d-inline-block average-rating">
                                                    <span>4.0</span> (15)
                                                </span>
                                            </div>
                                            <Link
                                                to={route.courseCheckout}
                                                className="btn btn-primary btn-xl d-inline-flex align-items-center"
                                            >
                                                <i className="isax isax-shopping-cart5 me-2" />
                                                Buy Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="course-box trend-box">
                                <div
                                    className="course-item course-item-three mx-0 flex-fill aos"
                                    data-aos="fade-up"
                                >
                                    <div className="course-img">
                                        <Link to={route.courseDetails}>
                                            <ImageWithBasePath
                                                className="img-fluid"
                                                alt="Img"
                                                src="assets/img/course/course-44.jpg"
                                            />
                                        </Link>
                                        <div className="price">
                                            <h3>
                                                $300 <span>$99.00</span>
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="course-content">
                                        <div className="course-user">
                                            <div className="course-user-img">
                                                <Link to={route.instructorProfile}>
                                                    <ImageWithBasePath
                                                        src="assets/img/avatar/avatar-22.jpg"
                                                        alt="Img"
                                                        className="img-fluid"
                                                    />
                                                </Link>
                                                <div className="course-name">
                                                    <h4>
                                                        <Link to={route.instructorProfile}>John Smith</Link>
                                                    </h4>
                                                    <p>Instructor</p>
                                                </div>
                                            </div>
                                            <div className="course-share d-flex align-items-center justify-content-center">
                                                <Link to="#" onClick={() => handleItemClick(8)}>
                                                    <i className={`fa-regular fa-heart ${selectedItems[8] ? 'color-active' : ''}`}/>
                                                </Link>
                                            </div>
                                        </div>
                                        <h3 className="title">
                                            <Link to={route.courseDetails}>
                                                Responsive Web Design Essentials HTML5 CSS3 and Bootstrap
                                            </Link>
                                        </h3>
                                        <div className="course-info d-flex align-items-center">
                                            <div className="course-lesson d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-3.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>10+ Lesson</p>
                                            </div>
                                            <div className="course-time d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-4.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>11hr 30min</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="rating m-0">
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star" />
                                                <span className="d-inline-block average-rating">
                                                    <span>4.5</span> (15)
                                                </span>
                                            </div>
                                            <Link
                                                to={route.courseCheckout}
                                                className="btn btn-primary btn-xl d-inline-flex align-items-center"
                                            >
                                                <i className="isax isax-shopping-cart5 me-2" />
                                                Buy Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="course-box trend-box">
                                <div
                                    className="course-item course-item-three mx-0 flex-fill aos"
                                    data-aos="fade-up"
                                >
                                    <div className="course-img">
                                        <Link to={route.courseDetails}>
                                            <ImageWithBasePath
                                                className="img-fluid"
                                                alt="Img"
                                                src="assets/img/course/course-45.jpg"
                                            />
                                        </Link>
                                        <div className="price">
                                            <h3>
                                                $100 <span>$99.00</span>
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="course-content">
                                        <div className="course-user">
                                            <div className="course-user-img">
                                                <Link to={route.instructorProfile}>
                                                    <ImageWithBasePath
                                                        src="assets/img/avatar/avatar-24.jpg"
                                                        alt="Img"
                                                        className="img-fluid"
                                                    />
                                                </Link>
                                                <div className="course-name">
                                                    <h4>
                                                        <Link to={route.instructorProfile}>Lavern M.</Link>
                                                    </h4>
                                                    <p>Instructor</p>
                                                </div>
                                            </div>
                                            <div className="course-share d-flex align-items-center justify-content-center">
                                                <Link to="#" onClick={() => handleItemClick(7)}>
                                                    <i className={`fa-regular fa-heart ${selectedItems[7] ? 'color-active' : ''}`}/>
                                                </Link>
                                            </div>
                                        </div>
                                        <h3 className="title">
                                            <Link to={route.courseDetails}>
                                                The Complete App Design Course - UX, UI and Design Thinking
                                            </Link>
                                        </h3>
                                        <div className="course-info d-flex align-items-center">
                                            <div className="course-lesson d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-3.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>8+ Lesson</p>
                                            </div>
                                            <div className="course-time d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-4.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>8hr 30min</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="rating m-0">
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star" />
                                                <span className="d-inline-block average-rating">
                                                    <span>4.0</span> (15)
                                                </span>
                                            </div>
                                            <Link
                                                to={route.courseCheckout}
                                                className="btn btn-primary btn-xl d-inline-flex align-items-center"
                                            >
                                                <i className="isax isax-shopping-cart5 me-2" />
                                                Buy Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="course-box trend-box">
                                <div
                                    className="course-item course-item-three mx-0 flex-fill aos"
                                    data-aos="fade-up"
                                >
                                    <div className="course-img">
                                        <Link to={route.courseDetails}>
                                            <ImageWithBasePath
                                                className="img-fluid"
                                                alt="Img"
                                                src="assets/img/course/course-44.jpg"
                                            />
                                        </Link>
                                        <div className="price">
                                            <h3>
                                                $200 <span>$99.00</span>
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="course-content">
                                        <div className="course-user">
                                            <div className="course-user-img">
                                                <Link to={route.instructorProfile}>
                                                    <ImageWithBasePath
                                                        src="assets/img/avatar/avatar-21.jpg"
                                                        alt="Img"
                                                        className="img-fluid"
                                                    />
                                                </Link>
                                                <div className="course-name">
                                                    <h4>
                                                        <Link to={route.instructorProfile}>John Michael</Link>
                                                    </h4>
                                                    <p>Instructor</p>
                                                </div>
                                            </div>
                                            <div className="course-share d-flex align-items-center justify-content-center">
                                                <Link to="#" onClick={() => handleItemClick(6)}>
                                                    <i className={`fa-regular fa-heart ${selectedItems[6] ? 'color-active' : ''}`}/>
                                                </Link>
                                            </div>
                                        </div>
                                        <h3 className="title">
                                            <Link to={route.courseDetails}>
                                                Learn JavaScript and Express to become a professional
                                                JavaScript
                                            </Link>
                                        </h3>
                                        <div className="course-info d-flex align-items-center">
                                            <div className="course-lesson d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-3.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>13+ Lesson</p>
                                            </div>
                                            <div className="course-time d-flex align-items-center">
                                                <ImageWithBasePath
                                                    src="assets/img/icons/icon-4.svg"
                                                    alt="Img"
                                                    className="img-fluid"
                                                />
                                                <p>10hr 30min</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="rating m-0">
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star filled" />
                                                <i className="fas fa-star" />
                                                <span className="d-inline-block average-rating">
                                                    <span>4.0</span> (15)
                                                </span>
                                            </div>
                                            <Link
                                                to={route.courseCheckout}
                                                className="btn btn-primary btn-xl d-inline-flex align-items-center"
                                            >
                                                <i className="isax isax-shopping-cart5 me-2" />
                                                Buy Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Slider>
                    {/* Feature Instructors */}
                    <div className="feature-instructors mt-5">
                        <div className="section-header text-center aos" data-aos="fade-up">
                            <h2>Featured Tutors</h2>
                            <p className="mb-0">
                                {" "}
                                Our team combines cutting-edge design with robust development
                            </p>
                        </div>
                        {/* <Slider {...trendingslider2} data-aos="fade-up"> */}
                            <Browsetutor />
                        {/* </Slider> */}

                        {/* <Slider {...trendingslider2} data-aos="fade-up">
                            {tutors.map((tutor, index) => {
                                const initials = tutor.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase();

                                return ( */}
                                 {/* <div className="border rounded-xl p-3 shadow-sm hover:shadow-md transition"> */}
                                    {/* Avatar + Name in same row */}
                                    {/* <div className="d-flex align-items-start"> */}
                                        {/* Avatar */}
                                        {/* {tutor.image ? (
                                        <img
                                            src={tutor.image}
                                            alt={tutor.name}
                                            className="rounded-circle me-3"
                                            style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                        />
                                        ) : (
                                        <div
                                            className="rounded-circle bg-secondary text-white d-flex justify-content-center align-items-center me-3"
                                            style={{ width: "50px", height: "50px", fontWeight: "bold" }}
                                        >
                                            <span className='p-4'>{initials}</span>
                                        </div>
                                        )} */}

                                        {/* Tutor name */}
                                        {/* <div>
                                            <div>
                                                <h5 className="mb-0 fw-bold">{tutor.name}</h5>
                                            </div>
                                            <div>
                                                <div>
                                                    <small className="mt-2 mb-1">{tutor.title}</small>
                                                </div>
                                                <div>
                                                    <small className="mb-1">{tutor.degree}</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div> */}

                                    {/* Other details below */}
                                    {/* <p className="mb-1">{tutor.experience}</p>
                                    <p className="mb-0">
                                        <strong>Specialties:</strong> {tutor.specialties}
                                    </p>
                                </div>
                                );
                            })}
                        </Slider> */}
                        
                    </div>
                    {/* /Feature Instructors */}
                </div>
            </div>
            {/* /Trending Course */}
        </>

    )
}

export default Trendingcourse
