import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { all_routes } from '../../../router/all_routes'
import PaymentHistory from '../../../Payments/Paymenthistory'
import FeatureTutor from '../../../Main/FeatureTutor'
import { useAuth } from '../../../../context/AuthContext'
import { addMonths, differenceInMinutes, format } from 'date-fns'
import apiService from '../../../../services/api/api.service'

const TutorDashboard = () => {
  const { idToken, apiUser, activeRole } = useAuth();
  const navigate = useNavigate();
  const [upcomingSession, setUpcomingSession] = useState<any>(null);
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

        const upcoming = mapped
          .filter((ev: any) => ev.startDate > today)
          .sort((a: any, b: any) => a.startDate.getTime() - b.startDate.getTime())[0];

        setUpcomingSession(upcoming || null);
      } catch (err) {
        console.error("Error fetching upcoming session:", err);
        setUpcomingSession(null);
      }
    }

    fetchUpcomingSession();
  }, [idToken]);

  const handleJoin = (session: any) => {
    if (!session?.session_details?.zoom_join_url) return;

    const params = new URLSearchParams({
      sessionName: session.session_details?.zoom_meeting_id || "",
      userName: apiUser?.data.display_name || "",
      isHost: (activeRole === "Tutor" || activeRole === "instructor") ? "1" : "0",
      bookingId: session.id,
      tutorId: session.tutor_id || "",
    });

    navigate(`/session?${params.toString()}`);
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
                
                {/* Desktop Layout */}
                <div className="col-12 d-none d-md-flex gap-4">
                  <div className="card text-white h-100 flex-fill bg-secondary">
                    <Link to={all_routes.groupSession}>
                      <div className="card-body">
                        <h6 className="mb-2 fw-bold text-white">Schedule Session</h6>
                        <p className="mb-1 text-white">Choose Format</p>
                        <Link
                          to={all_routes.CreateGroupSession}
                          className="btn btn-white btn-sm rounded-pill"
                        >
                          GROUP
                        </Link>
                        <Link
                          to={all_routes.createtutoravailability}
                          className="btn btn-white btn-sm rounded-pill ms-1"
                        >
                          1:1
                        </Link>
                      </div>
                    </Link>
                  </div>
                  <div className="card text-white h-100 flex-fill bg-secondary">
                    <div className="card-body d-flex flex-column">
                      <h6 className="mb-3 fw-bold text-white">My Sessions</h6>

                      {upcomingSession ? (
                        <>
                          <p className="mb-1 text-white fw-semibold">
                            {upcomingSession.title || "Untitled Session"}
                          </p>
                          <p className="mb-2 text-white">
                            {format(upcomingSession.startDate, "MMM d, eee, h:mm a")}
                          </p>
                          <p className="mb-1 text-white">
                            {upcomingSession.session_details?.subject || "No subject"}
                          </p>
                          <p className="mb-2 text-white">
                            {upcomingSession.session_format === "group" ? "Group Session" : "1:1 Session"}
                          </p>
                          {upcomingSession.session_details?.zoom_join_url && (
                            <button
                              onClick={() => handleJoin(upcomingSession)}
                              className="btn btn-white btn-sm rounded-pill mt-auto"
                              disabled={differenceInMinutes(new Date(upcomingSession.startDate), new Date()) > 5}
                            >
                              Join Session
                            </button>
                          )}
                        </>
                      ) : (
                        <p className="text-white">No upcoming sessions</p>
                      )}
                    </div>
                  </div>
                  <div className="card text-white h-100 flex-fill bg-secondary">
                    <div className="card-body d-flex flex-column h-100">
                      <h6 className="mb-2 fw-bold text-white">Earnings Summary</h6>
                      <p className="mb-3 text-white">N/A</p>
                    </div>
                  </div>
                </div>

                {/* Mobile Layout */}
                <div className="col-12 d-md-none">
                  <div className="row g-3">
                    <div className="col-12">
                      <div className="card text-white bg-secondary">
                        <div className="card-body">
                          <h6 className="mb-2 fw-bold text-white">Schedule Session</h6>
                          <p className="mb-3 text-white">Choose Format</p>
                          <div className="d-flex gap-2 justify-content-center">
                            <Link
                              to={all_routes.CreateGroupSession}
                              className="btn btn-white btn-sm rounded-pill flex-fill"
                            >
                              GROUP
                            </Link>
                            <Link
                              to={all_routes.createtutoravailability}
                              className="btn btn-white btn-sm rounded-pill flex-fill"
                            >
                              1:1
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-12">
                      <div className="card text-white bg-secondary">
                        <div className="card-body">
                          <h6 className="mb-3 fw-bold text-white">My Sessions</h6>
                          {upcomingSession ? (
                            <>
                              <p className="mb-1 text-white fw-semibold">
                                {upcomingSession.title || "Untitled Session"}
                              </p>
                              <p className="mb-2 text-white">
                                {format(upcomingSession.startDate, "MMM d, eee, h:mm a")}
                              </p>
                              <p className="mb-1 text-white">
                                {upcomingSession.session_details?.subject || "No subject"}
                              </p>
                              <p className="mb-3 text-white">
                                {upcomingSession.session_format === "group" ? "Group Session" : "1:1 Session"}
                              </p>
                              {upcomingSession.session_details?.zoom_join_url && (
                                <button
                                  onClick={() => handleJoin(upcomingSession)}
                                  className="btn btn-white btn-sm rounded-pill w-100"
                                  disabled={differenceInMinutes(new Date(upcomingSession.startDate), new Date()) > 5}
                                >
                                  Join Session
                                </button>
                              )}
                            </>
                          ) : (
                            <p className="text-white">No upcoming sessions</p>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-12">
                      <div className="card text-white bg-secondary">
                        <div className="card-body text-center">
                          <h6 className="mb-2 fw-bold text-white">Earnings Summary</h6>
                          <p className="mb-0 text-white">N/A</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div className="col-md-3 d-flex">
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
                </div> */}
              </div>

              {/* <FeatureTutor /> */}

              <PaymentHistory />

            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default TutorDashboard