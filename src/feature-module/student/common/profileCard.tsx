import React from 'react'
import { Link } from 'react-router-dom'
import { all_routes } from '../../router/all_routes'
import ImageWithBasePath from '../../../core/common/imageWithBasePath'
import { Image } from 'react-bootstrap'
import { useAuth } from '../../../context/AuthContext'

const ProfileCard = () => {
  const { apiUser } = useAuth(); // Assuming you have a useAuth hook to get the user data
  return (
    <div className="profile-card overflow-hidden bg-blue-gradient2 mb-5 p-5">
    {/* <div className="profile-card-bg">
      <Image
        src={apiUser?.data?.photo_url || "assets/img/bg/card-bg-01.png"}
        className="profile-card-bg-1"
        alt=""
      />
    </div> */}
    <div className="row align-items-center row-gap-3">
      <div className="col-lg-6">
        <div className="d-flex align-items-center">
          <span className="avatar avatar-xxl avatar-rounded me-3 border border-white border-2 position-relative">
            {/* <ImageWithBasePath src="assets/img/user/user-02.jpg" alt="" /> */}
            <Image src={apiUser?.data?.photo_url || "assets/img/user/user-01.jpg"} alt="img" />
            
            <span className="verify-tick">
              <i className="isax isax-verify5" />
            </span>
          </span>
          <div>
            <h5 className="mb-1 text-white d-inline-flex align-items-center">
              <Link to={all_routes.studentsDetails}>{apiUser?.data?.display_name || "Student Name"}</Link>
              <Link
                to={all_routes.studentProfile}
                className="link-light fs-16 ms-2"
              >
                <i className="isax isax-edit-2" />
              </Link>
            </h5>
            <p className="text-light">Student</p>
          </div>
        </div>
      </div>
      <div className="col-lg-6">
        <div className="d-flex align-items-center justify-content-lg-end flex-wrap gap-2">
          <Link
            to={all_routes.pricingPlan}
            className="btn btn-white rounded-pill me-3"
          >
            Become an Instructor
          </Link>
          {Array.isArray(apiUser?.data?.roles) && apiUser.data.roles.some((role:any) => role.name?.toLowerCase() === 'tutor') && (
            <Link
              to={all_routes.instructorDashboard}
              className="btn btn-secondary rounded-pill"
            >
              Instructor Dashboard
            </Link>
          )}
        </div>
      </div>
    </div>
  </div>
  )
}

export default ProfileCard