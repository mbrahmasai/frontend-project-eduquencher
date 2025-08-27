import React, { useState } from 'react'
import Breadcrumb from '../../../core/common/Breadcrumb/breadcrumb'
import ProfileCard from '../common/profileCard'
import StudentSidebar from '../common/CommonSidebar'
import CircleProgress from '../../Instructor/instructor-dashboard/circleProgress'
import { Link } from 'react-router-dom'
import ImageWithBasePath from '../../../core/common/imageWithBasePath'
import { all_routes } from '../../router/all_routes'
import PaymentHistory from '../../Payments/Paymenthistory'
import FeatureTutor from '../../Main/FeatureTutor'
import Browsetutor from '../../Main/components/Browsetutor'

const StudentDashboard = () => {
  const [selectedItems, setSelectedItems] = useState(Array(4).fill(false));
  const handleItemClick = (index: number) => {
    setSelectedItems((prevSelectedItems) => {
      const updatedSelectedItems = [...prevSelectedItems];
      updatedSelectedItems[index] = !updatedSelectedItems[index];
      return updatedSelectedItems;
    });
  };
  return (
    <>
      {/* <Breadcrumb title='Dashboard'/> */}
      <div className="content">
        <div className="container">
          {/* profile box */}
          {/* <ProfileCard/> */}
          {/* profile box */}

          <div className="row">
            {/* sidebar */}
            {/* <CommonSidebar/> */}
            {/* <StudentSidebar/> */}

            {/* sidebar */}
            <div className="col-lg-12">

              {/* quick actions card without stretch */}
              {/* <div className="row mb-4">
                <h4>Quick Actions</h4>
          
                <div className="col-md-3">
                  <div className="card text-white" style={{ background: "#43A593" }}>
                    <div className="card-body">
                      <h6 className="mb-2 fw-bold text-white">Live Session</h6>
                      <p className="mb-1 text-white">Advanced React Patterns</p>
                      <p className="mb-1 text-white">Today 3:00 PM</p>
                      <p className="mb-3 text-white">By Sarah Chen</p>
                      <button className="btn btn-dark">Join</button>
                    </div>
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="card text-white" style={{ background: "#435BA5" }}>
                    <div className="card-body">
                      <h6 className="mb-3 fw-bold text-white">Upcoming Sessions</h6>
                      <p className="mb-1 text-white">React 1:1 with Sarah Chen</p>
                      <p className="mb-2 text-white">Today 3:00 PM</p>
                      <p className="mb-1 text-white">UI/UX Live Classes</p>
                      <p className="mb-2 text-white">Tomorrow, 2:00 PM</p>
                      <button className="btn btn-dark btn-sm">Join</button>
                    </div>
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="card text-white" style={{ background: "#a57b43" }}>
                    <div className="card-body">
                      <h6 className="mb-2 fw-bold text-white">Book a Tutor</h6>
                      <p className="mb-3 text-white">Find Based on Subject</p>
                      <div className="d-flex flex-wrap gap-2">
                        <span className="badge rounded-pill bg-primary">JavaScript</span>
                        <span className="badge rounded-pill bg-pink">Design</span>
                        <span className="badge rounded-pill bg-danger">Business</span>
                      </div>
                    </div>
                  </div>
                </div>

          
                <div className="col-md-3">
                  <div className="card text-white" style={{ background: "#a5436f" }}>
                    <div className="card-body">
                      <h6 className="mb-2 fw-bold text-white">Explore New Skills</h6>
                      <p className="mb-3 text-white">Popular Tags</p>
                      <div className="d-flex flex-wrap gap-2">
                        <span className="badge bg-info text-dark text-white">Machine Learning</span>
                        <span className="badge bg-secondary text-white">Photography</span>
                        <span className="badge bg-danger text-white">Music</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}

              <div className="row mb-4 d-flex align-items-stretch">
                <h4 className="mb-3 w-100">Quick Actions</h4>
                <div className="col-md-3 d-flex">
                  <div className="card text-white h-100 w-100" style={{ background: "#43A593" }}>
                    <Link to={all_routes.groupSession}>
                    <div className="card-body">
                      <h6 className="mb-2 fw-bold text-white">Group Session</h6>
                      <p className="mb-1 text-white">Advanced React Patterns</p>
                      <p className="mb-1 text-white">Today 3:00 PM</p>
                      <p className="mb-3 text-white">By Sarah Chen</p>
                      <Link
                        to={all_routes.groupSession}
                        className="btn btn-dark btn-sm rounded-pill"
                      >
                        Join
                      </Link>
                    </div>
                    </Link>
                  </div>
                </div>
                <div className="col-md-3 d-flex">
                  <div className="card text-white h-100 w-100" style={{ background: "#435BA5" }}>
                    <div className="card-body">
                      <h6 className="mb-3 fw-bold text-white">My Sessions</h6>
                      <p className="mb-1 text-white">React 1:1 with Sarah Chen</p>
                      <p className="mb-2 text-white">Today 3:00 PM</p>
                      <p className="mb-1 text-white">UI/UX Live Classes</p>
                      <p className="mb-2 text-white">Tomorrow, 2:00 PM</p>
                      <Link
                        to={all_routes.getmylearnerbookings}
                        className="btn btn-dark btn-sm rounded-pill"
                      >
                        Join
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 d-flex">
                  <div className="card text-white h-100 w-100" style={{ background: "#a57b43" }}>
                    <div className="card-body d-flex flex-column h-100">
                      <h6 className="mb-2 fw-bold text-white">Book a Tutor</h6>
                      <p className="mb-3 text-white">Find Based on Subject</p>
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        <span className="badge rounded-pill bg-primary">JavaScript</span>
                        <span className="badge rounded-pill bg-pink">Design</span>
                        <span className="badge rounded-pill bg-danger">Business</span>
                      </div>
                      <Link
                        to={all_routes.instructorGrid}
                          className="btn btn-dark btn-sm rounded-pill"
                      >
                        book a tutor
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 d-flex">
                  <div className="card text-white h-100 w-100" style={{ background: "#a5436f" }}>
                    <div className="card-body">
                      <h6 className="mb-2 fw-bold text-white">Explore New Skills</h6>
                      <p className="mb-3 text-white">Popular Tags</p>
                      <div className="d-flex flex-wrap gap-2">
                        <span className="badge bg-info text-dark">Machine Learning</span>
                        <span className="badge bg-secondary">Photography</span>
                        <span className="badge bg-danger">Music</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
      <h2 className="mb-4" style={{ color: "#435BA5", fontWeight: 700 }}>Featured Tutors</h2>


                <Browsetutor />
              {/* <FeatureTutor /> */}

              <PaymentHistory />

            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default StudentDashboard