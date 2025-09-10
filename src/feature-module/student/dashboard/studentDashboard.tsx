import React, { useEffect, useState } from 'react'
import Breadcrumb from '../../../core/common/Breadcrumb/breadcrumb'
import ProfileCard from '../common/profileCard'
import StudentSidebar from '../common/CommonSidebar'
import CircleProgress from '../../Instructor/instructor-dashboard/circleProgress'
import { Link } from 'react-router-dom'
import ImageWithBasePath from '../../../core/common/imageWithBasePath'
import { all_routes } from '../../router/all_routes'
import PaymentHistory from '../../Payments/Paymenthistory'
import FeatureTutor from '../../Main/FeatureTutor'
import BrowseTutors from '../../Main/browsetutors'
import Browsetutor from '../../Main/components/Browsetutor'
import { useAuth } from '../../../context/AuthContext'
import { addMonths, format } from 'date-fns'
import apiService from '../../../services/api/api.service'

const StudentDashboard = () => {
  const { idToken } = useAuth();
  const [upcomingSession, setUpcomingSession] = useState<any>(null);
  const [upcomingGroup, setUpcomingGroup] = useState<any>(null);
  const [selectedItems, setSelectedItems] = useState(Array(4).fill(false));
  const handleItemClick = (index: number) => {
    setSelectedItems((prevSelectedItems) => {
      const updatedSelectedItems = [...prevSelectedItems];
      updatedSelectedItems[index] = !updatedSelectedItems[index];
      return updatedSelectedItems;
    });
  };

  useEffect(() => {
      async function fetchUpcomingSession() {
        const today = new Date();
        const start_date = today.toISOString().split("T")[0];
        const end_date = addMonths(today, 2).toISOString().split("T")[0];
  
        try {
          const response = await apiService.getCalendarEvents(
            { start_date, end_date, view: "month" },
            idToken || ""
          );
  
          const apiEvents = response?.data?.events || [];
  
          const mapped = apiEvents.map((ev: any) => ({
            ...ev,
            startDate: ev.start ? new Date(ev.start) : null,
            endDate: ev.end ? new Date(ev.end) : null,
          })).filter((ev: any) => ev.startDate && ev.endDate);
  
          const upcomingAll = mapped
            .filter((ev: any) => ev.startDate > today)
            .sort((a: any, b: any) => a.startDate.getTime() - b.startDate.getTime());

          const upcoming = upcomingAll[0] || null;
          const upcomingGroupSession = upcomingAll.find((ev: any) => ev.session_format === "group") || null;
  
          setUpcomingSession(upcoming || null);
          setUpcomingGroup(upcomingGroupSession || null);
        } catch (err) {
          console.error("Error fetching upcoming session:", err);
          setUpcomingSession(null);
        }
      }
  
      fetchUpcomingSession();
    }, [idToken]);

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
                <div className="col-md-4 d-flex">
                  <div className="card text-white h-100 w-100 bg-secondary">
                    <div className="card-body d-flex flex-column">
                      <h6 className="mb-2 fw-bold text-white">Group Session</h6>

                      {upcomingGroup ? (
                        <>
                          <p className="mb-1 text-white fw-semibold">
                            {upcomingGroup.title || "Untitled Session"}
                          </p>
                          <p className="mb-1 text-white">
                            {format(upcomingGroup.startDate, "MMM d, eee, h:mm a")}
                          </p>
                          <p className="mb-1 text-white">
                            {upcomingSession.session_details?.subject || "No subject"}
                          </p>
                          <Link
                            to={all_routes.groupSession}
                            className="btn btn-primary btn-sm rounded-pill mt-auto"
                          >
                            Join
                          </Link>
                        </>
                      ) : (
                        <p className="text-white">No upcoming group sessions</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-md-4 d-flex">
                  <div className="card text-white h-100 w-100 bg-secondary">
                    <div className="card-body d-flex flex-column">
                      <h6 className="mb-3 fw-bold text-white">My Sessions</h6>
                      {upcomingSession ? (
                        <>
                          <p className="mb-1 text-white">{upcomingSession.title}</p>
                          <p className="mb-2 text-white">
                            {format(upcomingSession.startDate, "MMM d, eee, h:mm a")}
                          </p>
                          <p className="mb-1 text-white">{upcomingSession.session_details?.subject}</p>
                          <p className="mb-2 text-white">
                            {upcomingSession.session_format === "group" ? "Group Session" : "1:1 Session"}
                          </p>
                          <Link
                            to={all_routes.getmylearnerbookings}
                            className="btn btn-primary btn-sm rounded-pill mt-auto"
                          >
                            Join
                          </Link>
                        </>
                      ) : (
                        <p className="mb-0 text-white">No upcoming sessions</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-md-4 d-flex">
                  <div className="card text-white h-100 w-100 bg-secondary">
                    <div className="card-body d-flex flex-column h-100">
                      <h6 className="mb-2 fw-bold text-white">Book a Tutor</h6>
                      <Link
                        to={all_routes.instructorGrid}
                          className="btn btn-primary btn-sm rounded-pill mt-auto"
                      >
                        Book a Tutor
                      </Link>
                    </div>
                  </div>
                </div>
                {/* <div className="col-md-3 d-flex">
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

              {/* //<FeatureTutor / */}
              <h3 className="mb-3">Featured Tutors</h3>
              <Browsetutor title='' />

              <PaymentHistory />

            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default StudentDashboard