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
import HomeworkStatsCard from './HomeworkStats'
import HomeworkMyBookings from './HomeworkMybookings'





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
                <HomeworkStatsCard />
              </div>
              <h3 className="mb-3">Available Homework Sessions</h3>
              <HomeworkGrid />
              </div>
              <div>
                <PaymentHistory />
              </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default HomeworkDashboard;