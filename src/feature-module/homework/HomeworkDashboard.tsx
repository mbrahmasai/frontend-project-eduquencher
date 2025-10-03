import React, { useState } from 'react'
import Breadcrumb from '../../core/common/Breadcrumb/breadcrumb'
import CircleProgress from '../Instructor/instructor-dashboard/circleProgress'
import { Link } from 'react-router-dom'
import ImageWithBasePath from '../../core/common/imageWithBasePath'
import { all_routes } from '../router/all_routes'
import PaymentHistory from '../Payments/Paymenthistory'
import FeatureTutor from '../Main/FeatureTutor'
import BrowseTutors from '../Main/browsetutors'
import Browsetutor from '../Main/components/Browsetutor'
import { studentSidebarData } from '../../core/common/data/json/student-sidebar'
import ProfileCard from '../student/common/profileCard'
import CommonSidebar from '../student/common/CommonSidebar'
import HomeworkGrid from './HomeworkGrid'




const HomeworkDashboard = () => {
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
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="row mb-4 d-flex align-items-stretch">
                {/* <h4 className="mb-3 w-100">Quick Actions</h4>
                <div className="col-md-3 d-flex">
                  <div className="card text-white h-100 w-100 bg-secondary">
                    <Link to={all_routes.groupSession}>
                    <div className="card-body">
                      <h6 className="mb-2 fw-bold text-white">Group Session</h6>
                      <p className="mb-1 text-white">Advanced React Patterns</p>
                      <p className="mb-1 text-white">Today 3:00 PM</p>
                      <p className="mb-3 text-white">By Sarah Chen</p>
                      <Link
                        to={all_routes.groupSession}
                        className="btn btn-secondary btn-sm rounded-pill"
                      >
                        Join
                      </Link>
                    </div>
                    </Link>
                  </div>
                </div>
                <div className="col-md-3 d-flex">
                  <div className="card text-white h-100 w-100 bg-secondary">
                    <div className="card-body">
                      <h6 className="mb-3 fw-bold text-white">My Sessions</h6>
                      <p className="mb-1 text-white">React 1:1 with Sarah Chen</p>
                      <p className="mb-2 text-white">Today 3:00 PM</p>
                      <p className="mb-1 text-white">UI/UX Live Classes</p>
                      <p className="mb-2 text-white">Tomorrow, 2:00 PM</p>
                      <Link
                        to={all_routes.getmylearnerbookings}
                        className="btn btn-secondary btn-sm rounded-pill"
                      >
                        Join
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 d-flex">
                  <div className="card text-white h-100 w-100 bg-secondary">
                    <div className="card-body d-flex flex-column h-100">
                      <h6 className="mb-2 fw-bold text-white">Book a Tutor</h6>
                      <p className="mb-3 text-white">Find Based on Subject</p>
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        <span className="badge rounded-pill bg-secondary">JavaScript</span>
                        <span className="badge rounded-pill bg-secondary">Design</span>
                        <span className="badge rounded-pill bg-secondary">Business</span>
                      </div>
                      <Link
                        to={all_routes.instructorGrid}
                          className="btn btn-secondary btn-sm rounded-pill"
                      >
                        Book a Tutor
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 d-flex">
                  <div className="card text-white h-100 w-100 bg-secondary">
                    <div className="card-body">
                      <h6 className="mb-2 fw-bold text-white">Explore New Skills</h6>
                      <p className="mb-3 text-white">Popular Tags</p>
                      <div className="d-flex flex-wrap gap-2">
                        <span className="badge bg-secondary">Machine Learning</span>
                        <span className="badge bg-secondary">Photography</span>
                        <span className="badge bg-secondary">Music</span>
                      </div>
                    </div>
                  </div>
                </div> */}
              </div>
              <h3 className="mb-3">Available Homework Sessions</h3>
              <HomeworkGrid />
              </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default HomeworkDashboard;