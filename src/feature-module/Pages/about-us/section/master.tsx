import React from "react";
import ImageWithBasePath from "../../../../core/common/imageWithBasePath";
import { Link } from "react-router-dom";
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
                  <div className="col-12" data-aos="fade-up">
                    <div className="mb-4 text-center">
                      <h1>About EduQuencher </h1>
                      <h2>Learn, Teach, and Grow on Your Own Terms </h2>
                    </div>

                    <p>
                      EduQuencher is a modern online learning platform. We serve
                      students, professionals, educators, and families through
                      one accessible and flexible education platform. You can
                      study, teach, upskill, or explore new ideas with tools
                      that work for your goals and schedule.
                      <br />
                      <br />
                      We offer live classes, recorded content, group learning,
                      and skill-based certification courses. The platform works
                      across age groups and learning levels. Whether you're
                      looking to support your child, earn new credentials, or
                      find a tutor online, EduQuencher has what you need.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* What We Stand For - Content Only Section */}
            <div className="skills-item  mt-5">
              <div className="skills-wrap">
                <div className="row align-items-center">
                  <div className="col-12" data-aos="fade-up">
                    <h2>Why EduQuencher Exists </h2>
                    <p>
                      Access to quality education is still out of reach for many
                      people. Students struggle to find the help they need.
                      Working adults face high costs for upskilling. Families
                      often rely on multiple apps or services to support
                      learning.
                      <br />
                      <br />
                      We built EduQuencher to solve those problems. We believe
                      you should be able to learn and teach in one place. We
                      created a single education platform that supports real
                      learning without high costs or complex systems.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="skills-item  mt-5 mb-3">
              <div className="skills-wrap">
                <div className="row align-items-center">
                  <div className="col-12" data-aos="fade-up">
                    <h2>Who We Serve </h2>
                    <p>
                      EduQuencher was built for people at different stages of
                      learning. We support:
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Course Info*/}
          <div className="course-info-two">
            <div className="skills-item bg-light rounded-4 p-5">
              <div className="skills-wrap">
                <div className="row row-gap-4 align-items-center justify-content-center text-center">
                  {/* Master skills Content */}
                  <div
                    className="col-xl-5 col-lg-6 col-md-12 order-lg-0 order-md-0 order-0 d-flex flex-column justify-content-center align-items-start"
                    data-aos="fade-up"
                  >
                    <h2>Students </h2>
                    <p className="text-start" style={{ fontSize: '1.5rem' }}>
                      You can use our e-learning app for academics to find help with school subjects. Take live or recorded lessons, complete practice activities, and work with verified educators. The platform supports school success across grades and topics.
                    </p>
                  </div>
                  {/* /Master skills Content */}
                  {/* Master skills Image */}
                  <div
                    className="col-xl-7 col-lg-6 col-md-12 order-lg-1 order-md-1 order-1 d-flex justify-content-center align-items-center"
                    data-aos="fade-up"
                  >
                    <div className="join-mentor-img d-flex justify-content-center align-items-center">
                      <ImageWithBasePath
                        src="assets_new/images/aboutus/AboutUsImg1.png"
                        alt="Img"
                        className="img-fluid rounded-4"
                        width={550}
                      />
                    </div>
                  </div>
                  {/* /Master skills Image */}
                </div>
              </div>
            </div>
            <hr className="border my-5" />
            <div className="skills-item bg-light rounded-4 p-5">
              <div className="skills-wrap">
                <div className="row row-gap-4 align-items-center justify-content-center text-center">
                  {/* Master skills Image */}
                  <div
                    className="col-xl-7 col-lg-6 col-md-12 order-lg-0 order-md-0 order-0 d-flex justify-content-center align-items-center"
                    data-aos="fade-up"
                  >
                    <div className="join-mentor-img d-flex justify-content-center align-items-center">
                      <ImageWithBasePath
                        src="assets_new/images/aboutus/AboutUsImg2.png"
                        alt="Img"
                        className="img-fluid rounded-4"
                        width={550}
                      />
                    </div>
                  </div>
                  {/* /Master skills Image */}
                  {/* Master skills Content */}
                  <div
                    className="col-xl-5 col-lg-6 col-md-12 order-lg-1 order-md-1 order-1 d-flex flex-column justify-content-center align-items-start"
                    data-aos="fade-up"
                  >
                    <h2>Professionals </h2>
                    <p className="text-start" style={{ fontSize: '1.5rem' }}>
                      Use our e-learning application for professional courses to learn new skills for your career. Our platform includes self-paced classes, live sessions, and skill-based certification courses across business, coding, design, and more.
                    </p>
                  </div>
                  {/* /Master skills Content */}
                </div>
              </div>
            </div>
            <hr className="border my-5" />
            <div className="skills-item bg-light rounded-4 p-5">
              <div className="skills-wrap">
                <div className="row row-gap-4 align-items-center justify-content-center text-center">
                  {/* Master skills Content */}
                  <div
                    className="col-xl-5 col-lg-6 col-md-12 order-lg-0 order-md-0 order-0 d-flex flex-column justify-content-center align-items-start"
                    data-aos="fade-up"
                  >
                    <h2>Families </h2>
                    <p className="text-start" style={{ fontSize: '1.5rem' }}>
                      With our family subscription education plan, you get access for children and adults in one account. You don't need to juggle different platforms or payments. We make it easy to manage learning at home.
                    </p>
                  </div>
                  {/* /Master skills Content */}
                  {/* Master skills Image */}
                  <div
                    className="col-xl-7 col-lg-6 col-md-12 order-lg-1 order-md-1 order-1 d-flex justify-content-center align-items-center"
                    data-aos="fade-up"
                  >
                    <div className="join-mentor-img d-flex justify-content-center align-items-center">
                      <ImageWithBasePath
                        src="assets_new/images/aboutus/AboutUsImg3.png"
                        alt="Img"
                        className="img-fluid rounded-4"
                        width={550}
                      />
                    </div>
                  </div>
                  {/* /Master skills Image */}
                </div>
              </div>
            </div>
            <hr className="border my-5" />
            <div className="skills-item bg-light rounded-4 p-5">
              <div className="skills-wrap">
                <div className="row row-gap-4 align-items-center justify-content-center text-center">
                  {/* Master skills Image */}
                  <div
                    className="col-xl-7 col-lg-6 col-md-12 order-lg-0 order-md-0 order-0 d-flex justify-content-center align-items-center"
                    data-aos="fade-up"
                  >
                    <div className="join-mentor-img d-flex justify-content-center align-items-center">
                      <ImageWithBasePath
                        src="assets_new/images/aboutus/AboutUsImg4.png"
                        alt="Img"
                        className="img-fluid rounded-4"
                        width={550}
                      />
                    </div>
                  </div>
                  {/* /Master skills Image */}
                  {/* Master skills Content */}
                  <div
                    className="col-xl-5 col-lg-6 col-md-12 order-lg-1 order-md-1 order-1 d-flex flex-column justify-content-center align-items-start"
                    data-aos="fade-up"
                  >
                    <h2>Tutors and Educators </h2>
                    <p className="text-start" style={{ fontSize: '1.5rem' }}>
                      Our marketplace for tutors helps you list classes, find learners, and earn income. You control your schedule, set your prices, and build your teaching profile. Whether you want to tutor part-time or offer full courses, you can grow here.
                    </p>
                  </div>
                  {/* /Master skills Content */}
                </div>
              </div>
            </div>
            <hr className="border my-5" />
            {/* What EduQuencher Offers - Content Section */}
            <div className="skills-item bg-light rounded-4 p-5 mt-5">
              <div className="skills-wrap">
                <div className="row align-items-center">
                  <div className="col-12" data-aos="fade-up">
                    <h2>What EduQuencher Offers</h2>

                    {/* Academics Section */}
                    <h4 className="mt-4 mb-2">Academics:</h4>

                    <div className="row">
                      {/* Marketplace Model */}
                      <div className="col-md-6 mb-4">
                        <h6 className="d-flex align-items-center mb-2">
                          <i className="isax isax-tick-circle5 text-success fs-2o me-2" />
                          Marketplace Model for Tutors & Classes
                        </h6>
                        <ul className="ms-4" style={{ listStyle: 'disc' }}>
                          <li>Users sign up either as learners or educators.</li>
                          <li>Educators can list courses, live sessions, or tutoring options.</li>
                          <li>Students browse, enroll, and pay through the platform.</li>
                        </ul>
                      </div>

                      {/* Community-Powered Learning */}
                      <div className="col-md-6 mb-4">
                        <h6 className="d-flex align-items-center mb-2">
                          <i className="isax isax-tick-circle5 text-success fs-2o me-2" />
                          Community-Powered Learning
                        </h6>
                        <ul className="ms-4" style={{ listStyle: 'disc' }}>
                          <li>Discussion forums or Q&A boards where tutors and learners can collaborate.</li>
                          <li>Peer-to-peer learning with student-led discussions and projects.</li>
                          <li>Educators get upvoted based on quality and engagement.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Professionals Section */}
                    <h4 className="mt-4 mb-2">Professionals:</h4>
                    <div className="row">
                      {/* Skill-based learning */}
                      <div className="col-md-6 mb-4">
                        <div className="card h-100 p-4 shadow-sm">
                          <h6 className="d-flex align-items-center mb-2">
                            <i className="isax isax-tick-circle5 text-success fs-2o me-2" />
                            Skill-based Learning Options
                          </h6>
                          <ul className="mb-0 ps-3" style={{ listStyle: 'disc' }}>
                            <li><h6>Interactive Lessons:</h6> Videos, quizzes, and activities that keep you engaged.</li>
                            <li><h6>AI-Powered Learning:</h6> Personalized content that adapts to your progress and goals.</li>
                            <li><h6>Learning Paths:</h6> Follow structured journeys that guide you step-by-step toward mastery.</li>
                            <li><h6>Job Path Finder:</h6> See how you fit your ideal role and find ways to improve your skills.</li>
                          </ul>
                        </div>
                      </div>

                      {/* Job Pathfinder */}
                      <div className="col-md-6 mb-4">
                        <div className="card h-100 p-4 shadow-sm">
                          <h6 className="d-flex align-items-center mb-2">
                            <i className="isax isax-tick-circle5 text-success fs-2o me-2" />
                            Skill-based Learning Options
                          </h6>
                          {/* <p className="mb-0">
                            The Job Pathfinder feature helps users evaluate their progress toward the skills required for a specific job role.
                          </p> */}
                          <ul className="mb-0 ps-3" style={{ listStyle: 'disc' }}>
                            <li><h6>Gamification:</h6> Earn points, badges, and climb leaderboards as you learn.</li>
                            <li><h6>Progress Tracking:</h6> See how far you’ve come and what’s next on your path.</li>
                            <li><h6>Certificates:</h6> Get recognized for your achievements with official course certificates.</li>
                          </ul>
                        </div>
                      </div>

                      {/* Gamification */}
                      <div className="col-md-6 mb-4">
                        <div className="card h-100 p-4 shadow-sm">
                          <h6 className="d-flex align-items-center mb-2">
                            <i className="isax isax-tick-circle5 text-success fs-2o me-2" />
                            AI Communication Coach (need subscription)
                          </h6>
                          {/* <p className="mb-0">
                            Learning paths for prepping the learner for their next role.
                          </p> */}
                          <ul className="mb-0 ps-3" style={{ listStyle: 'disc' }}>
                            <li><h6>Practice Tools:</h6> Unlimited Simulate interviews, pitches, and impromptu speaking scenarios.</li>
                            <li><h6>Real-Time Speech Feedback:</h6> Get instant insights on your pace, filler words, eye contact, and more.</li>
                            <li><h6>Personalized Coaching:</h6> AI-generated tips tailored to your unique speaking style.</li>
                            <li><h6>Progress Tracking:</h6> See how your communication improves over time with detailed analytics.</li>
                          </ul>
                        </div>
                      </div>

                      {/* Certification Prep */}
                      <div className="col-md-6 mb-4">
                        <div className="card h-100 p-4 shadow-sm">
                          <h6 className="d-flex align-items-center mb-2">
                            <i className="isax isax-tick-circle5 text-success fs-2o me-2" />
                            Career Builder
                          </h6>
                          {/* <ul className="mb-0 ps-3" style={{ listStyle: 'disc' }}>
                            <li>AI - Powered Interview simulation and public speech coaching</li>
                            <li>Career building studio (resume writing and interview tips) with personal coach</li>
                          </ul> */}
                          <ul className="mb-0 ps-3" style={{ listStyle: 'disc' }}>
                                <li><h6>1:1 Coaching:</h6> for resume writing and interview preparation</li>
                                <li><h6>Tailored Resume Templates:</h6> designed for specific roles and industries</li>
                                <li><h6>Career Transition Guidance:</h6> with insights into evolving industry trends</li>
                                <li><h6>End-to-End Support Programs:</h6> including personalized workshops and multi-week coaching to help you confidently navigate your job search</li>

                          </ul>
                        </div>
                      </div>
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
                    <h2 className="text-center">A Simple Way to Learn or Teach </h2>
                    <p>EduQuencher gives you direct access to expert tutors and flexible learning content. You don’t need to browse different apps or wait for responses. Just use our tools to search, connect, and learn. </p>
                    {/* Added Table Section */}
                    <div className="table-responsive mb-4">
                      <table className=" table-bordered align-middle text-center ">
                        <tbody>
                          <tr>
                            <td className="px-3 py-4">
                              <h4>Find a Tutor Online</h4> <br />
                              Use filters to find a tutor by subject, price, or
                              time. Connect through our tutoring platform and
                              start right away.
                            </td>
                            <td className="px-3 py-4">
                              <h4>Online Tutoring</h4>
                              <br />
                              Work one-on-one with a tutor who understands your
                              goals. You can prepare for tests, review
                              assignments, or explore new subjects.
                            </td>
                            <td className="px-3 py-4">
                              <h4>Skill-Based Learning</h4> <br />
                              Choose from dozens of practical learning paths.
                              Our courses help you gain real-world skills that
                              apply to work, business, and everyday life.
                            </td>
                            <td className="px-3 py-4">
                              <h4>Skill-Based Certification Courses</h4> <br />
                              Each course includes lessons, exercises, and a
                              final test. When you finish, you earn a
                              certificate that proves what you’ve learned. Use
                              it for jobs, promotions, or personal growth.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    {/* End Table Section */}

                    <div className="features-item bg-light rounded-4 p-5 mt-5">
                      <div className="features-wrap">
                        <div className="row">
                          <div className="col-12" data-aos="fade-up">
                            <h2 className="mb-3">Features That Support You</h2>
                            <p className="mb-5">
                              EduQuencher is designed to make learning feel personal, productive, and community-driven.
                            </p>

                            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-2 g-4">
                              {[
                                {
                                  title: "Hybrid Learning Platform",
                                  desc: "We combine live teaching, on-demand content, and social tools in one place. You get flexibility without losing structure.",
                                  icon: "isax isax-monitor-mobbile"
                                },
                                {
                                  title: "Community-Powered Learning Platform",
                                  desc: "Our platform encourages group discussions, student-led feedback, and collaborative learning. You don’t have to learn alone.",
                                  icon: "isax isax-people"
                                },
                                {
                                  title: "Family Subscription Education",
                                  desc: "We offer one plan that covers multiple learners. Adults and kids can both use the same platform, with access to different tools.",
                                  icon: "isax isax-home-wifi"
                                },
                                {
                                  title: "Marketplace for Tutors",
                                  desc: "Educators can reach students, set their own prices, and grow on their terms. Learners can browse profiles, see reviews, and choose sessions that work for them.",
                                  icon: "isax isax-shop"
                                }
                              ].map((item, index) => (
                                <div className="col" key={index}>
                                  <div className="p-4 h-100 bg-white border rounded-4 shadow-sm">
                                    <div className="d-flex align-items-start mb-3">
                                      <i className={`${item.icon} text-secondary fs-24 me-3`} />
                                      <h5 className="mb-0">{item.title}</h5>
                                    </div>
                                    <p className="mb-0 text-muted">{item.desc}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            <section id="our-values">
              <hr className="border my-5" />
              {/* What We Stand For - Content Only Section */}
              <div className="skills-item bg-light rounded-4 p-5 mt-5">
                <div className="skills-wrap">
                  <div className="row align-items-center">
                    <div className="col-12" data-aos="fade-up">
                      <h2 className="mb-3">Our Values</h2>
                      <p className="mb-5">
                        EduQuencher is more than an online learning platform. Every feature, decision, and update is guided by values that support real people and real learning. These principles shape how we serve students, professionals, tutors, and families.
                      </p>

                      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                        {[
                          {
                            title: "Learner First",
                            desc: "Your goals come first. We build tools to support your growth, not distract from it. Every feature is designed to help you learn with focus and purpose. Whether you're using our e-learning app for academics or our professional courses, we prioritize a learning experience that adapts to your pace and needs.",
                          },
                          {
                            title: "Inclusivity",
                            desc: "Learning should be easy to reach. We design our education platform for all users, across age, background, and ability. You can use our tools on any device, from any location, without needing special access or software. Everyone belongs here.",
                          },
                          {
                            title: "Built on Trust",
                            desc: "We believe that trust builds strong learning communities. You deserve clear terms, honest communication, and strong data privacy. Whether you're a tutor listing a course or a student booking a session, you can count on a safe, stable, and respectful platform.",
                          },
                          {
                            title: "Continuous Growth",
                            desc: "Feedback helps us grow. We listen to your reviews, questions, and ideas and use them to improve. EduQuencher supports your long-term goals by building features that reflect real needs. This mindset shapes our hybrid learning platform and every new course we add.",
                          },
                          {
                            title: "Stronger Together",
                            desc: "We support shared learning. You can join discussions, vote for helpful tutors, and collaborate with others in live sessions. Our community-powered learning platform helps users connect and support one another through open learning.",
                          },
                          {
                            title: "Empowerment Through Education",
                            desc: "Learning helps you move forward. Whether you're studying to pass a test, preparing for a job, or teaching others what you know, education gives you control. EduQuencher gives you the tools to turn effort into progress and progress into confidence.",
                          },
                        ].map((item, index) => (
                          <div className="col" key={index}>
                            <div className="p-4 h-100 bg-white border rounded-4 shadow-sm">
                              <h5 className="mb-2 text-primary">{item.title}</h5>
                              <p className="mb-0 text-muted">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>





            <hr className="border my-5" />
            {/* What We Stand For - Content Only Section */}
            <div className="skills-item bg-light rounded-4 p-5 mt-5">
              <div className="skills-wrap">
                <div className="row align-items-center">
                  <div className="col-12" data-aos="fade-up">


                    <h2 className=" mb-3">
                      A Platform That Adapts to You
                    </h2>
                    <p>
                      You can use EduQuencher on your own time, from your own space. Learn in short sessions or long courses. Teach live or through recorded lessons. There’s no fixed schedule, no limits, and no pressure.
                      <br />
                      <br />
                      We support online learning platforms for students who need school support. We also support online learning platforms for professionals who want to grow at work. You can choose what works for your pace and goals.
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

                    <h1 className="text-center mb-3">Sign Up Today </h1>
                    <p>
                      EduQuencher will keep growing. We're adding more courses, more teachers, and more tools. Your feedback helps shape every update. <br /><br />

                      Our goal is to remain one of the best education apps for learners who value clarity, choice, and results. <br /><br />

                      You can start small or aim high. You can teach, learn, or do both. EduQuencher gives you the space and tools to make it happen.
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
                      <Link
                        to={{
                          pathname: all_routes.pricingPlan,
                        }}
                        className="btn btn-primary btn-xl"
                        title="Subscribe to Tutor Subscription"
                      >
                        Become a Tutor
                      </Link>
                      {/* <Link
                        to="/dummy-category"
                        className="btn btn-secondary btn-xl"
                      >
                        Browse Courses
                      </Link>
                      <Link
                        to="/dummy-category"
                        className="btn btn-primary btn-xl"
                      >
                        Explore Certification Paths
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
