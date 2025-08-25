import React from 'react';
import Breadcrumb from '../../../core/common/Breadcrumb/breadcrumb';
import { Link } from 'react-router-dom';

const Careers = () => {
  return (
    <>
      {/* <Breadcrumb title="Careers" /> */}

      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 mx-auto">

              {/* Job Description */}
              <div className="mb-4">
                <h1 className="fw-bold mb-3 text-dark">Job Description</h1>
                <p className="text-muted">
                  EduQuencher is a new online learning platform designed to make education accessible,
                  affordable, and empowering for all. We’re looking for passionate Academic Tutors and
                  Professional Instructors to join us in shaping the future of learning.
                </p>
              </div>

              {/* Roles Available */}
              <div className="mb-4">
                <h2 className="fw-semibold h5 text-dark mb-3">Roles Available</h2>
                <ul className="text-muted ps-3" style={{ listStyleType: 'disc' }}>
                  <li className="mb-2">
                    <strong>Academic Tutors:</strong> Support K–12 and college students in subjects like math, science, English, and more.
                  </li>
                  <li>
                    <strong>Professional Instructors:</strong> Teach skill-based courses in areas such as business, design, technology, and career development.
                  </li>
                </ul>
              </div>

              {/* Why Choose EduQuencher */}
              <div className="mb-4">
                <h2 className="fw-semibold h5 text-dark mb-3">
                  Why Choose EduQuencher? Unlocking a World of Learning Possibilities
                </h2>
                <p className="text-muted mb-3">
                  At EduQuencher, we understand that every learner is unique. That's why we've designed a
                  platform that adapts to your needs, goals, and learning style.
                </p>
                <ul className="ps-3 text-muted" style={{ listStyleType: 'disc' }}>
                  <li className="mb-2">
                    <strong>AI Powered Communication Coaching: Your Personalized Learning Navigator</strong><br />
                    Our revolutionary AI coaching system goes beyond traditional methods. This powerful AI
                    communication feature helps you improve your speaking skills through roleplay speech
                    practice, real-time communication feedback, and goal-based sessions. It's built for
                    professionals, job seekers, students, and anyone who wants to speak clearly and
                    confidently.
                  </li>
                  <li className="mb-2">
                    <strong>Dual Focus: Bridging the Gap Between Academia and Career</strong><br />
                    Whether your ambition lies in climbing the corporate ladder, mastering a new skill for
                    professional advancement, or pursuing academic excellence and higher education,
                    EduQuencher has you covered. Our diverse range of programs and resources is meticulously
                    designed to meet the demands of both the professional and academic worlds, providing a
                    seamless learning experience that prepares you for success in any arena.
                  </li>
                  <li className="mb-2">
                    <strong>Affordable & Flexible Plans: Education for Every Family, Every Life Stage</strong><br />
                    We believe that financial barriers should never stand in the way of learning. EduQuencher
                    offers flexible pricing plans, including highly beneficial family subscriptions, making
                    high-quality education accessible and affordable for individuals and families at every
                    stage of life. Invest in your future without compromise.
                  </li>
                </ul>
              </div>

              {/* Educator Opportunities */}
              <div className="mb-4">
                <h2 className="fw-semibold h5 text-dark mb-3">Empowering Learners: Our Educator Opportunities</h2>
                <p className="text-muted">
                  We are actively seeking dedicated and passionate individuals to join our growing team as
                  Tutors and Instructors. This is a rewarding contract, remote role that offers the
                  flexibility to make a significant impact on students' lives from anywhere.
                </p>
              </div>

              {/* Role Descriptions */}
              <div className="mb-4">
                <h3 className="fw-bold h6 text-dark mb-2">Role Description:</h3>
                <p className="fw-semibold mb-1">Academic Tutor: As a Tutor at EduQuencher, you will be instrumental in fostering academic growth and confidence in our users. Your responsibilities will include</p>
                <ul className="ps-3 text-muted mb-3"  style={{ listStyleType: 'disc' }}>
                  <li>Personalized Instruction: Conducting engaging one-on-one or small group tutoring sessions, adapting your approach to meet the unique needs of each student.</li>
                  <li>Curriculum Development: Developing custom lesson plans and selecting appropriate learning materials that align with student goals and educational standards.</li>
                  <li>Progress Monitoring & Feedback: Meticulously tracking student progress, providing constructive feedback, and adjusting strategies to ensure optimal learning outcomes.</li>
                  <li>Academic Support: Guiding students through challenging concepts, building foundational knowledge, and fostering critical thinking skills.</li>
                  <li>Virtual Classroom Expertise: Effectively utilizing our online tutoring tools and platforms to create an interactive and dynamic virtual learning environment.</li>
                </ul>

                <p className="fw-semibold mb-1">Professional Instructor: We’re seeking experienced and passionate instructors to create and deliver engaging online courses tailored to adult learners. Whether you're an expert in business, technology, design, financial advisory, or personal development, we want you to help learners gain real-world skills and advance their careers. </p>
                <ul className="ps-3 text-muted"  style={{ listStyleType: 'disc' }}>
                  <li>Personalized Instruction: Design and deliver live or recorded online classes, conduct workshops or bootcamps, webinars for adult learners</li>
                  <li>Course Development: Develop course materials, including presentations, assignments, and assessments. Create skill-based certification paths aligned with industry standards</li>
                  <li>Conduct interactive sessions: Facilitate interactive learning experiences, such as group discussions or project-based activities</li>
                  <li>Mentoring: Provide feedback and mentorship to learners to support their growth Stay current with trends in adult education and e-learning best practices</li>
                </ul>
              </div>

              {/* Ideal Candidates */}
              <div className="mb-4">
                <h2 className="fw-semibold h5 text-dark mb-3">Ideal Candidates Will Have:</h2>
                <ul className="ps-3 text-muted" style={{ listStyleType: 'disc' }}>
                  <li>Proven experience teaching or training adult learners (online or in-person)</li>
                  <li>Subject matter expertise in one or more areas: business, tech, design, healthcare, etc.</li>
                  <li>Strong communication and instructional design skills</li>
                  <li>Comfort with online teaching tools and platforms</li>
                  <li>A learner-centered mindset and commitment to educational equity</li>
                </ul>
              </div>

              {/* Flexible Work */}
              <div className="mb-4">
                <h2 className="fw-semibold h5 text-dark mb-3">Flexible Work Environment & Innovative Culture</h2>
                <span className="text-muted">At EduQuencher, we believe in supporting our team members as much as we support our learners.</span>
                <ul className="ps-3 text-muted" style={{ listStyleType: 'disc' }}>
                  <li><strong>Location:</strong> Enjoy the flexibility of remote work, with potential hybrid opportunities in select areas.</li>
                  <li><strong>Flexible Hours:</strong> Design a work schedule that fits your lifestyle, allowing for a healthy work-life balance.</li>
                  <li><strong>Nationwide Team:</strong> Join a collaborative and supportive team of passionate educators from across the country.</li>
                  <li><strong>Innovative Culture:</strong> Be part of a forward-thinking company that embraces technology and new methodologies to redefine education.</li>
                </ul>
              </div>

              {/* Call To Action */}
              <div className="mb-4">
                <h2 className="fw-semibold h5 text-dark mb-3">Ready to Shape the Future of Education?</h2>
                <p className="text-muted">
                  If you are an enthusiastic and dedicated educator ready to make a profound difference in
                  the lives of learners, we encourage you to apply now and become a vital part of the
                  EduQuencher mission.
                </p>
                <p className="text-dark fw-semibold">
                  Apply today: <a href="mailto:careers@eduquencher.com" className="text-primary text-decoration-underline">careers@eduquencher.com</a>
                </p>
              </div>

              {/* Qualifications */}
              <div className="row mb-4">
                <div className="col-md-6">
                  <h3 className="text-dark fw-semibold mb-3">Must Have Qualifications:</h3>
                  <ul className="ps-3 text-muted"style={{ listStyleType: 'disc' }}>
                    <li>Bachelor's degree in a relevant field</li>
                    <li>Proven track record of success in a similar role, demonstrating significant achievements and contributions.</li>
                    <li>Excellent communication and interpersonal skills, capable of effectively collaborating with diverse teams and stakeholders.</li>
                    <li>In-depth knowledge and experience with industry best practices and emerging technologies.</li>
                    <li>Ability to adapt quickly to changing priorities and work effectively in a fast-paced, dynamic environment.</li>
                    <li>A strong commitment to continuous learning and professional development.</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <h3 className="text-dark fw-semibold mb-3">Preferred Qualifications:</h3>
                  <ul className="ps-3 text-muted" style={{ listStyleType: 'disc' }}>
                    <li>Subject Matter Mastery</li>
                    <li>Pedagogical Skills</li>
                    <li>Technological Fluency</li>
                    <li>Diversity & Inclusion Mindset</li>
                    <li>Educational Foundation</li>
                    <li>Prior Experience (A Plus!)</li>
                    <li>Independent & Proactive</li>
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <p>If you are interested, send your resume to <strong><Link to="mailto:careers@eduquencher.com">careers@eduquencher.com</Link></strong></p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Careers;
