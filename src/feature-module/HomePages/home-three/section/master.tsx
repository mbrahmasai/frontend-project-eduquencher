import React from "react";
import ImageWithBasePath from "../../../../core/common/imageWithBasePath";
import { Link } from "react-router-dom";
import ALLRoutes from "../../../router/router";
import { all_routes } from "../../../router/all_routes";

const Master = () => {
    return (
        <>
            {/* Master Skills */}
            <section className="master-skills-sec pt-5">
                <div className="container">
                    <div className="row">

                        {/* What We Stand For - Content Only Section */}
                        <div className="skills-item  mt-5">
                            <div className="skills-wrap">
                                <div className="row align-items-center">
                                    <div className="col-lg-6 col-12" data-aos="fade-up">
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            What Makes EduQuencher Different
                                        </span>
                                        <h2>One Education Platform for All Learners</h2>
                                        <p>
                                            EduQuencher is designed to support academic, professional, and family learners. It seamlessly combines live classes, on-demand content, certification courses, and community learning.
                                            <br />
                                            <br />
                                            Unlike other education platforms, we do more than just host content. We help you stay engaged, motivated, and moving forward.
                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Live and recorded classes
                                            </li>
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Affordable plans, including family subscription education
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Verified educators across subjects and industries
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Options to learn or teach on the same platform
                                            </li>
                                        </ul>
                                        <p>
                                            Whether you're new to online education or looking for something more flexible, EduQuencher delivers value, quality, and convenience.
                                        </p>
                                        <div className="d-flex gap-3">
                                            {/* <Link
                                                to={all_routes.courseList}
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Explore Skill-Based Courses
                                            </Link> */}
                                            <Link
                                                to={all_routes.pricingPlan}
                                                className="btn btn-secondary btn-xl"
                                            >
                                                View Subscription Plans
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 d-flex align-items-center justify-content-center">
                                        <div className="banner-image aos" data-aos="fade-up">
                                            <ImageWithBasePath src="assets_new/images/Home/herosection-3.jpg" alt="Img" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* What We Stand For - Content Only Section */}
                        <div className="skills-item  mt-5">
                            <div className="skills-wrap">
                                <div className="row align-items-center">
                                    <div className="col-lg-6 col-12" data-aos="fade-up">
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Who It's For
                                        </span>
                                        <h2>
                                            Students, Professionals, Tutors, and Families</h2>
                                        <p>
                                            K–12 students get structured support through our e-learning app for academics. Professionals can advance their careers using our e-learning application for professional training. Families benefit from a family subscription education plan that supports learning for children and adults.
                                            <br />
                                            <br />
                                            Every user gets access to tools designed for their stage and goals. EduQuencher removes the need to manage multiple platforms or pay for several subscriptions.
                                            <br />
                                            <br />
                                            Start in one place and keep progressing.
                                        </p>
                                        <div className="d-flex gap-3">
                                            <Link
                                                to={{
                                                    pathname: all_routes.pricingPlan,
                                                }}
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Start Learning Now
                                            </Link>
                                            {/* <Link
                                                to="/dummy-category"
                                                className="btn btn-primary btn-xl"
                                            >
                                                Browse Courses
                                            </Link> */}
                                        </div>
                                    </div>
                                    <div className="col-lg-6 d-flex align-items-center justify-content-center">
                                        <div className="banner-image aos" data-aos="fade-up">
                                            <ImageWithBasePath src="assets_new/images/Home/herosection-4.jpg" alt="Img" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-10 mx-auto mt-5 mb-4" data-aos="fade-up">
                            <div className="section-header text-center">
                                <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                    Our Mission
                                </span>
                                <h2>What EduQuencher Does</h2>
                                <p>
                                    At EduQuencher, we believe knowledge should be accessible,
                                    inclusive, and empowering. Everything we build is designed to
                                    help learners grow academically, professionally, and
                                    personally.
                                    <br /> <br />
                                    We’re driven by values like putting learners first, creating a
                                    barrier-free experience, and building a supportive community.
                                    These principles shape every feature and decision on our
                                    platform.
                                </p>
                                <div>
                                    <Link
                                        to={{
                                            pathname: all_routes.about_us,
                                        }}
                                        className="btn btn-secondary btn-xl m-3"
                                    >
                                        Learn More About Us
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Course Info*/}
                    <div className="course-info-two">
                        <div className="skills-item bg-light rounded-4 p-5">
                            <div className="skills-wrap">
                                <div className="row row-gap-4 align-items-center">
                                    {/* Master skills Content */}
                                    <div
                                        className="col-xl-5 col-lg-6 col-md-12 order-lg-0 order-md-0 order-0"
                                        data-aos="fade-up"
                                    >
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Teach and Earn on Your Terms
                                        </span>
                                        <h3>Turn What You Know Into What You Earn</h3>
                                        <p>
                                            EduQuencher lets learners become tutors, turning knowledge into income. Through our marketplace for tutors, users can list sessions, offer live classes, or build full certification courses.
                                            <br />
                                            <br />
                                            If you know a subject well and can guide others, you can teach on your own schedule and grow your audience at your pace.
                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Verified profiles to build trust
                                            </li>
                                            <li className="d-flex mb-3 aos-init aos-animate">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Global visibility with local tools

                                            </li>
                                            <li className="d-flex mb-3 aos-init aos-animate">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Simple pricing and flexible scheduling

                                            </li>
                                            <li className="d-flex mb-3 aos-init aos-animate">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Minimal platform fee so tutors can earn more
                                            </li><li className="d-flex mb-3 aos-init aos-animate">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Learners can request a tutor based on the need
                                            </li>
                                        </ul>
                                        <div className="d-flex gap-3">
                                            <Link
                                                to={{
                                                    pathname: all_routes.pricingPlan,
                                                }}
                                                className="btn btn-secondary btn-xl"
                                                title="Subscribe to Tutor Subscription"
                                            >
                                                Become a Tutor
                                            </Link>
                                            {/* <Link
                                                to="/dummy-category"
                                                className="btn btn-primary btn-xl"
                                            >
                                                List Your Course
                                            </Link> */}
                                        </div>
                                    </div>
                                    {/* /Master skills Content */}
                                    {/* Master skills Image */}
                                    <div
                                        className="col-xl-7 col-lg-6 col-md-12 order-lg-1 order-md-1 order-1"
                                        data-aos="fade-up"
                                    >
                                        <div className="join-mentor-img">
                                            <ImageWithBasePath
                                                src="assets_new/images/Home/img1.png"
                                                alt="Img"
                                                className="img-fluid rounded-4"
                                            />
                                        </div>
                                    </div>
                                    {/* /Master skills Image */}
                                </div>
                            </div>
                        </div>
                        <hr className="border my-5" />
                        <div className="skills-item bg-light rounded-4 p-5">
                            <div className="skills-wrap skill-center">
                                <div className="row  row-gap-4 align-items-center">
                                    {/* Master skills Content */}
                                    <div
                                        className="col-xl-7 col-lg-7 col-md-12 order-lg-2 order-md-3 order-3"
                                        data-aos="fade-up"
                                    >
                                        <div className="join-mentor-img">
                                            <ImageWithBasePath
                                                src="assets_new/images/Home/img2.png"
                                                alt="Img"
                                                className="img-fluid rounded-4"
                                            />
                                        </div>
                                    </div>

                                    {/* /Master skills Content */}
                                    {/* Master skills Image */}
                                    <div
                                        className="col-xl-5 col-lg-5 col-md-12 order-lg-3 order-md-2 order-2"
                                        data-aos="fade-up"
                                    >
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Find a Tutor Online Quickly
                                        </span>
                                        <h3>Find a Tutor Online Quickly</h3>
                                        <p>
                                            EduQuencher simplifies online tutoring by giving learners
                                            immediate access to expert support. Use search filters to
                                            match with tutors based on subject, price, availability,
                                            and style.
                                            <br />
                                            <br />
                                            Book sessions directly through the platform, message your
                                            tutor, and use in-session tools to get the most from your
                                            time. <br />
                                            <br />
                                            This process saves time, reduces stress, and helps you
                                            stay focused on results.
                                        </p>
                                        <div className="d-flex gap-3">
                                            {/* <Link
                                                to="/dummy-category"
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Find a Tutor Online
                                            </Link> */}
                                            <Link
                                                to={{
                                                    pathname: all_routes.instructorGrid,
                                                }}
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Browse Tutors
                                            </Link>
                                        </div>
                                    </div>
                                    {/* /Master skills Image */}
                                </div>
                            </div>
                        </div>
                        <hr className="border my-5" />
                        <div className="skills-item bg-light rounded-4 p-5">
                            <div className="skills-wrap">
                                <div className="row row-gap-4 align-items-center">
                                    {/* Master skills Content */}
                                    <div
                                        className="col-xl-5 col-lg-7 col-md-12 order-lg-4 order-md-4 order-4"
                                        data-aos="fade-up"
                                    >
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Skill-Based Learning That Pays Off
                                        </span>
                                        <h3>Certification Courses for Career Growth</h3>
                                        <p>
                                            EduQuencher provides skill-based certification courses to
                                            help professionals gain practical expertise. Courses are
                                            created by subject experts and are designed to deliver
                                            results you can apply in the real world.
                                            <br />
                                            <br />
                                            Each course includes interactive lessons, assignments, and
                                            a certificate of completion. Categories include business,
                                            coding, design, finance, and other high-demand fields.{" "}
                                            <br />
                                            <br />
                                            These skill-based learning paths support job seekers,
                                            career changers, and working professionals who want to
                                            stay competitive
                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Learn on your own schedule
                                            </li>
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Build your resume
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Gain verified credentials
                                            </li>
                                        </ul>
                                        {/* <div className="d-flex gap-3">
                                            <Link
                                                to="/dummy-category"
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Explore Skill-Based Courses
                                            </Link>
                                            <Link
                                                to="/dummy-category"
                                                className="btn btn-primary btn-xl"
                                            >
                                                Get Certified
                                            </Link>
                                        </div> */}
                                    </div>
                                    {/* /Master skills Content */}
                                    {/* Master skills Image */}
                                    <div
                                        className="col-xl-7 col-lg-5 col-md-12 order-lg-5 order-md-5 order-5"
                                        data-aos="fade-up"
                                    >
                                        <div className="join-mentor-img">
                                            <ImageWithBasePath
                                                src="assets_new/images/Home/img3.png"
                                                alt="Img"
                                                className="img-fluid rounded-4"
                                            />
                                        </div>
                                    </div>
                                    {/* /Master skills Image */}
                                </div>
                            </div>
                        </div>
                        <hr className="border my-5" />
                        <div className="skills-item bg-light rounded-4 p-5">
                            <div className="skills-wrap skill-center">
                                <div className="row  row-gap-4 align-items-center">
                                    {/* Master skills Content */}
                                    <div
                                        className="col-xl-7 col-lg-7 col-md-12 order-lg-2 order-md-3 order-3"
                                        data-aos="fade-up"
                                    >
                                        <div className="join-mentor-img">
                                            <ImageWithBasePath
                                                src="assets_new/images/Home/img4.png"
                                                alt="Img"
                                                className="img-fluid rounded-4"
                                            />
                                        </div>
                                    </div>

                                    {/* /Master skills Content */}
                                    {/* Master skills Image */}
                                    <div
                                        className="col-xl-5 col-lg-5 col-md-12 order-lg-3 order-md-2 order-2"
                                        data-aos="fade-up"
                                    >
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Flexible Learning for Every Style
                                        </span>
                                        <h3>Hybrid Learning Platform Features</h3>
                                        <p>
                                            EduQuencher offers more than traditional online courses.
                                            Our hybrid learning platform includes features that help
                                            learners of all types stay engaged and on track.
                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Live interactive classes with real-time support
                                            </li>
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                On-demand content for flexible access
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Gamification tools like badges and leaderboards
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Group activities to encourage peer collaboration
                                            </li>
                                        </ul>
                                        <p>
                                            These tools help students stay accountable and motivated
                                            from start to finish.
                                        </p>
                                        <div className="d-flex gap-3">
                                            {/* <Link
                                                to="/dummy-category"
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Browse Courses
                                            </Link> */}
                                            <Link
                                                to={{
                                                    pathname: all_routes.register,
                                                }}
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Join Our Community
                                            </Link>
                                        </div>
                                    </div>
                                    {/* /Master skills Image */}
                                </div>
                            </div>
                        </div>
                        <hr className="border my-5" />
                        <div className="skills-item  bg-light rounded-4 p-5">
                            <div className="skills-wrap ">
                                <div className="row row-gap-4 align-items-center  ">
                                    {/* Master skills Content */}
                                    <div
                                        className="col-xl-5 col-lg-7 col-md-12 order-lg-4 order-md-4 order-4"
                                        data-aos="fade-up"
                                    >
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Community-Powered Learning Platform
                                        </span>
                                        <h3>Learn With and From Others</h3>
                                        <p>
                                            At EduQuencher, learning is not a solo experience. Our
                                            community-powered learning platform allows users to
                                            connect, share ideas, and collaborate.
                                            <br />
                                            <br />
                                            Students can join peer-led discussions, educators can
                                            share best practices, and everyone can contribute to
                                            building a better learning environment.
                                            <br />
                                            <br />
                                            Key community features include:
                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Learner groups by topic or skill
                                            </li>
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Upvoting system for educator visibility
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Feedback channels to improve course quality
                                            </li>
                                        </ul>
                                        <p>
                                            This collaborative setup increases engagement and learning
                                            outcomes.
                                        </p>
                                        <div className="d-flex gap-3">
                                            {/* <Link
                                                to="/dummy-category"
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Join Our Community
                                            </Link> */}
                                            <Link
                                                to={{
                                                    pathname: all_routes.blogDetailsRightSidebar,
                                                }}
                                                className="btn btn-secondary btn-xl"
                                            >
                                                See What’s New
                                            </Link>
                                        </div>
                                    </div>
                                    {/* /Master skills Content */}
                                    {/* Master skills Image */}
                                    <div
                                        className="col-xl-7 col-lg-5 col-md-12 order-lg-5 order-md-5 order-5"
                                        data-aos="fade-up"
                                    >
                                        <div className="join-mentor-img">
                                            <ImageWithBasePath
                                                src="assets_new/images/Home/img5.png"
                                                alt="Img"
                                                className="img-fluid rounded-4"
                                            />
                                        </div>
                                    </div>
                                    {/* /Master skills Image */}
                                </div>
                            </div>
                        </div>
                        <hr className="border my-5" />
                        <div className="skills-item bg-light rounded-4 p-5">
                            <div className="skills-wrap skill-center">
                                <div className="row  row-gap-4 align-items-center">
                                    {/* Master skills Content */}
                                    <div
                                        className="col-xl-7 col-lg-7 col-md-12 order-lg-2 order-md-3 order-3"
                                        data-aos="fade-up"
                                    >
                                        <div className="join-mentor-img">
                                            <ImageWithBasePath
                                                src="assets_new/images/Home/img6.png"
                                                alt="Img"
                                                className="img-fluid rounded-4"
                                            />
                                        </div>
                                    </div>

                                    {/* /Master skills Content */}
                                    {/* Master skills Image */}
                                    <div
                                        className="col-xl-5 col-lg-5 col-md-12 order-lg-3 order-md-2 order-2"
                                        data-aos="fade-up"
                                    >
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Family Subscription Plan
                                        </span>
                                        <h3>One Plan. One Platform. Full Support for the Whole Family.</h3>
                                        <p>
                                            Tired of managing separate tools for school help and career learning? EduQuencher offers a flexible family subscription education plan that brings everything together.
                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Children get help with homework, test prep, and core subjects


                                            </li>
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Adults gain access to skill-based certification courses and career tools

                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                One account, one affordable monthly plan, zero complexity
                                            </li>

                                        </ul>
                                        <p>
                                            This is the smartest way for families to learn together, grow together, and save time and money.
                                        </p>
                                        <div className="d-flex gap-3">
                                            <Link
                                                to={{
                                                    pathname: all_routes.pricingPlan,
                                                }}
                                                className="btn btn-secondary btn-xl"
                                            >
                                                View Family Plans
                                            </Link>
                                            <Link
                                                to={{
                                                    pathname: all_routes.pricingPlan,
                                                }}
                                                className="btn btn-primary btn-xl"
                                            >
                                                Start Free Trial
                                            </Link>
                                        </div>
                                    </div>
                                    {/* /Master skills Image */}
                                </div>
                            </div>
                        </div>


                        <hr className="border my-5" />
                        {/* What We Stand For - Content Only Section */}
                        {/* <div className="skills-item bg-light rounded-4 p-5 mt-5">
                            <div className="skills-wrap">
                                <div className="row align-items-center">
                                    <div className="col-12" data-aos="fade-up">
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            What We Stand For
                                        </span>
                                        <h2>Understand Our Core Values at EduQuencher</h2>
                                        <p>
                                            EduQuencher was built with more than just learning in
                                            mind. Our core values guide every choice we make, from how
                                            we design our features to how we serve every student,
                                            educator, and family.
                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                <span>
                                                    <strong>Learner First: </strong> We place learners at
                                                    the heart of everything we do. Every feature is built
                                                    to support personal goals, growth, and success.
                                                </span>
                                            </li>
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                <strong>Inclusivity: </strong> Education should be for
                                                everyone. Our platform welcomes users of all
                                                backgrounds, abilities, and locations without barriers.
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                <strong>Built on Trust: </strong> We’re committed to
                                                transparency, honesty, and top-tier privacy standards in
                                                every interaction.
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                <strong>Continuous Growth: </strong> Lifelong learning
                                                drives everything we do. Curiosity, feedback, and
                                                progress keep us moving forward.
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                <strong>Stronger Together: </strong> We believe in the
                                                power of community. Students, educators, and creators
                                                thrive when they connect and support each other.
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                <strong>Empowerment Through Education: </strong>
                                                Knowledge gives people power. We’re here to equip every
                                                learner with the tools to succeed in school, work, and
                                                life.
                                            </li>
                                        </ul>
                                        <div className="d-flex gap-3">
                                            <Link
                                                to="/dummy-category"
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Learn More About Our Values
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                        <div className="skills-item bg-light rounded-4 p-5 mt-5">
                            <div className="skills-wrap">
                                <div className="row">
                                    <div className="col-12" data-aos="fade-up">
                                        <span className="text-secondary fs-18 fw-bold d-inline-block mb-2">
                                            What We Stand For
                                        </span>
                                        <h2 className="mb-3">Understand Our Core Values at EduQuencher</h2>
                                        <p className="mb-4">
                                            EduQuencher was built with more than just learning in mind.
                                            Our core values guide every choice we make, from how we design
                                            our features to how we serve every student, educator, and family.
                                        </p>

                                        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
                                            {[
                                                {
                                                    title: 'Learner First',
                                                    desc: 'We place learners at the heart of everything we do. Every feature is built to support personal goals, growth, and success.'
                                                },
                                                {
                                                    title: 'Inclusivity',
                                                    desc: 'Education should be for everyone. Our platform welcomes users of all backgrounds, abilities, and locations without barriers.'
                                                },
                                                {
                                                    title: 'Built on Trust',
                                                    desc: 'We’re committed to transparency, honesty, and top-tier privacy standards in every interaction.'
                                                },
                                                {
                                                    title: 'Continuous Growth',
                                                    desc: 'Lifelong learning drives everything we do. Curiosity, feedback, and progress keep us moving forward.'
                                                },
                                                {
                                                    title: 'Stronger Together',
                                                    desc: 'We believe in the power of community. Students, educators, and creators thrive when they connect and support each other.'
                                                },
                                                {
                                                    title: 'Empowerment Through Education',
                                                    desc: 'Knowledge gives people power. We’re here to equip every learner with the tools to succeed in school, work, and life.'
                                                },
                                            ].map((item, index) => (
                                                <div className="col" key={index}>
                                                    <div className="p-4 h-100 border rounded-3 bg-white shadow-sm">
                                                        <div className="d-flex align-items-start mb-2">
                                                            <i className="isax isax-tick-circle5 text-success fs-24 me-3" />
                                                            <h5 className="mb-0">{item.title}</h5>
                                                        </div>
                                                        <p className="mb-0 text-muted">{item.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="d-flex justify-content-start">
                                            <Link
                                                to={`${all_routes.about_us}#our-values`}
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Learn More About Our Values
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <hr className="border my-5" />
                        {/* What We Stand For - Content Only Section */}
                        <div className="skills-item bg-light rounded-4 p-5 mt-5">
                            <div className="skills-wrap">
                                <div className="row align-items-center">
                                    <div className="col-12" data-aos="fade-up">
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Career Tools That Go Beyond Courses
                                        </span>
                                        <h2>Build Skills. Build Confidence. Build Your Career.</h2>
                                        <p>
                                            Learning is just one part of getting ahead. That’s why EduQuencher gives professionals more than just content. We provide tools that help you apply what you’ve learned and prepare for real success.

                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">

                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                <strong>	Resume Templates: </strong> Build a standout resume with guided templates and expert-designed layouts
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                <strong>AI Interview Simulations:  </strong>  Practice for job interviews in real time with smart feedback and tips

                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                <strong>Gamified Learning: </strong>


                                                Stay engaged with points, badges, and progress tracking built into every course

                                            </li>
                                        </ul>
                                        <p>
                                            These tools will help you feel ready, confident, and competitive in the workplace.
                                        </p>

                                    </div>
                                </div>
                            </div>
                        </div>


                        <hr className="border my-5" />
                        {/* What We Stand For - Content Only Section */}
                        <div className="skills-item bg-light rounded-4 p-5 mt-5">
                            <div className="skills-wrap">
                                <div className="row align-items-center">
                                    <div className="col-12" data-aos="fade-up">
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Why EduQuencher Works
                                        </span>
                                        <h2>More Than an Education Platform</h2>
                                        <p>
                                            EduQuencher brings together features that support lifelong
                                            learning. The platform removes the usual barriers that
                                            prevent people from continuing their education. It helps
                                            people learn, teach, earn, and grow, all within one
                                            platform.
                                            <br />
                                            <br />
                                            Benefits include:
                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Simple onboarding for learners and tutors
                                            </li>
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Affordable pricing plans that fit individuals and
                                                families
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Support across academic, career, and creative fields
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Access to one of the most inclusive online learning
                                                platforms for students and online learning platforms for
                                                professionals
                                            </li>
                                        </ul>
                                        <p>
                                            EduQuencher combines ease of use with quality education so
                                            users spend more time learning and less time managing
                                            logistics.
                                        </p>
                                        {/* <div className="d-flex gap-3">
                                            <Link
                                                to="/dummy-category"
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Sign Up for Free
                                            </Link>
                                            <Link
                                                to="/dummy-category"
                                                className="btn btn-primary btn-xl"
                                            >
                                                View Subscription Plans
                                            </Link>
                                            <Link
                                                to="/dummy-category"
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Explore Professional Tools
                                            </Link>
                                            <Link
                                                to="/dummy-category"
                                                className="btn btn-primary btn-xl"
                                            >
                                                Get Certified
                                            </Link>
                                        </div> */}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <hr className="border my-5" />
                    </div>
                </div>




                {/* faq */}
                <div className="faq-section">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 mx-auto">
                                <div className="faq-content" style={{ fontSize: '1.2rem' }}>
                                    <div className="section-header" data-aos="fade-up">
                                        <span className="fw-medium text-secondary text-decoration-underline mb-2 d-inline-block">
                                            Your Questions are Answered
                                        </span>
                                        <h2 className="mb-1">Frequently Asked Questions</h2>

                                    </div>
                                    <div
                                        className="accordion accordion-customicon1 accordions-items-seperate"
                                        id="accordioncustomicon1Example"
                                    >
                                        <div className="accordion-item" data-aos="fade-up">
                                            <h2 className="accordion-header" id="headingcustomicon1One">
                                                <Link
                                                    to="#"
                                                    className="accordion-button"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1One"
                                                    aria-expanded="true"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    How does EduQuencher work?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1One"
                                                className="accordion-collapse collapse show"
                                                aria-labelledby="headingcustomicon1One"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        EduQuencher is an online learning platform that supports students, professionals, tutors, and families. You can sign up to learn, teach, or both. The platform includes live classes, recorded content, skill-based certification courses, and tools for collaboration. You choose how you want to learn and at what pace.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Two">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Two"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    Who can use EduQuencher?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Two"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Two"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        We welcome all learners. K–12 students, college learners, working professionals, and families can all use the platform. Tutors and educators can also join to teach, list sessions, or run courses. If you're looking for flexible, high-quality education, EduQuencher is built for you.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Three">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Three"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    Can learners become tutors?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Three"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Three"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        Yes. Learners can apply to become tutors once they meet the basic requirements. This helps users grow in confidence, reinforce their knowledge, and earn income by sharing what they know. You can teach part-time or create your own full course offerings through our marketplace for tutors.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Four">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Four"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    What types of courses are available?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Four"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Four"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        We offer academic support, skill-based learning, and professional development. Course topics include math, science, writing, coding, design, business, and finance. Users can take live classes, watch on-demand lessons, and complete certification paths. Every course is designed by a verified educator.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Five">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Five"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    What is the family subscription plan?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Five"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Five"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        Our family subscription education plan allows one account to support both children and adults. This plan offers full access to academic tutoring and professional courses. Families save time and money by managing learning in one place. It's ideal for parents who want to help their kids with school and grow their own skills.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Six">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Six"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    How do I find a tutor online?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Six"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Six"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        Use our search filters to browse tutor profiles by subject, price, availability, and reviews. Once you find a match, you can book a session, send a message, and meet directly through the platform. Tutors are verified, and every session includes tools to support learning.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>


                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Seven">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Seven"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    Is online tutoring available for all subjects?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Seven"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Seven"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        Yes. Our tutoring platform includes support across a wide range of academic and professional subjects. Whether you need help with algebra, coding, writing, or public speaking, you'll find qualified educators ready to help.


                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Eight">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Eight"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    What are skill-based certification courses?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Eight"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Eight"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        These courses are built to help professionals gain job-ready skills. Each one includes structured lessons, quizzes, and a final exam or project. When you finish, you earn a certificate of completion that shows what you've learned. These courses work well for job seekers, career changers, or anyone wanting to grow.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Nine">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Nine"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    What tools are available for professionals?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Nine"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Nine"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        Professionals can access resume-building templates, AI-powered interview simulations, and gamified content to make learning more engaging. These tools help users stay motivated and prepare for real-world job opportunities.


                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Ten">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Ten"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    Is there a free trial or demo available?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Ten"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Ten"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        We offer a free account option where users can explore courses, see available tutors, and access select materials. Full access is available through affordable subscription plans. You can upgrade at any time based on your needs.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Eleven">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Eleven"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    What is gamification and how does it work on EduQuencher?{" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Eleven"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Eleven"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        Gamification refers to features like points, badges, leaderboards, and rewards that make learning more interactive. Professionals using our platform can earn badges and track progress while completing key tasks. It adds motivation and makes the learning process more enjoyable.


                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Twelve">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Twelve"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    Do I need to install software to use EduQuencher?
                                                    {" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Twelve"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Twelve"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        No. EduQuencher works in your browser. You can access the platform on a laptop, tablet, or phone. There’s no need to install anything.


                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Theirteen">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Theirteen"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    Can I cancel my subscription at any time? {" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Theirteen"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Theirteen"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        Yes. You can cancel your subscription anytime through your account settings. There are no long-term commitments. We believe learning should be flexible and pressure-free.


                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Fourteen">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Fourteen"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    How are tutors verified?
                                                    {" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Fourteen"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Fourteen"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        All tutors are screened before being listed on the platform. We review qualifications, subject knowledge, and prior teaching experience. You can also check user reviews and ratings before booking a session.


                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Fivteen">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Fivteen"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    Can professionals use EduQuencher for career growth?
                                                    {" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Fivteen"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Fivteen"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        Absolutely. EduQuencher offers skill-based certification courses, resume tools, interview practice, and flexible learning formats that support professional goals. It’s designed for all the people who want practical learning that they can use immediately.


                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className="accordion-item"
                                            data-aos="fade-up"
                                            data-aos-delay={250}
                                        >
                                            <h2 className="accordion-header" id="headingcustomicon1Sixteen">
                                                <Link
                                                    to="#"
                                                    className="accordion-button collapsed"
                                                    data-bs-toggle="collapse"
                                                    data-bs-target="#collapsecustomicon1Sixteen"
                                                    aria-expanded="false"
                                                    aria-controls="collapsecustomicon1One"
                                                >
                                                    How does EduQuencher protect my data?
                                                    {" "}
                                                    <i className="isax isax-add fs-20 fw-semibold ms-1" />
                                                </Link>
                                            </h2>
                                            <div
                                                id="collapsecustomicon1Sixteen"
                                                className="accordion-collapse collapse"
                                                aria-labelledby="headingcustomicon1Sixteen"
                                                data-bs-parent="#accordioncustomicon1Example"
                                            >
                                                <div className="accordion-body pt-0">
                                                    <p>
                                                        Your data and activity are protected with strong security measures. We follow strict privacy guidelines and never sell your information. We believe in trust and transparency for all users.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* faq */}
                <div className="container">
                    <div className="row">
                        <hr className="border my-5" />
                        {/* What We Stand For - Content Only Section */}
                        <div className="skills-item bg-light rounded-4 p-5 mt-5">
                            <div className="skills-wrap">
                                <div className="row align-items-center">
                                    <div className="col-12" data-aos="fade-up">
                                        <span className="fw-medium text-secondary fs-18 fw-bold mb-2 d-inline-block">
                                            Start Today
                                        </span>
                                        <h2>Your Learning Journey Begins Here</h2>
                                        <p>
                                            EduQuencher helps students find clarity, professionals
                                            build skills, tutors grow income, and families stay
                                            connected through shared learning. Everything is built
                                            into one easy-to-use online learning platform that
                                            delivers results.
                                        </p>
                                        <ul className="list-unstyled heading-color mb-4">
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Improve grades and test scores
                                            </li>
                                            <li className="d-flex mb-3">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Upskill for better job opportunities
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Earn money by teaching what you know
                                            </li>
                                            <li className="d-flex mb-3 aos-init">
                                                <i className="isax isax-tick-circle5 text-success fs-24 me-2" />
                                                Support your family's learning through a single plan
                                            </li>
                                        </ul>
                                        <div className="mb-4">
                                            <div className="mb-4 text-center">
                                                <p>
                                                    Start learning. Start teaching. Start reaching your
                                                    goals.
                                                </p>
                                            </div>
                                        </div>
                                        <div className="d-flex gap-3">
                                            <Link
                                                to={{
                                                    pathname: all_routes.pricingPlan,
                                                }}
                                                className="btn btn-secondary btn-xl"
                                            >
                                                Start Learning Now
                                            </Link>
                                            {/* <Link
                                                to="/dummy-category"
                                                className="btn btn-primary btn-xl"
                                            >
                                                Become a Tutor
                                            </Link>{" "} */}
                                            <Link
                                                to={{
                                                    pathname: all_routes.instructorGrid,
                                                }}
                                                className="btn btn-primary btn-xl"
                                            >
                                                Find a Tutor Online
                                            </Link>
                                            {/* <Link
                                                to="/dummy-category"
                                                className="btn btn-primary btn-xl"
                                            >
                                                Explore Courses
                                            </Link> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* /Course Info */}
                </div>
            </section>
            {/* /Master Skills */}
        </>
    );
};

export default Master;
