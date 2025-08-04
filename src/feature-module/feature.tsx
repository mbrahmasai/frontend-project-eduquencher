import { Outlet, useLocation, useNavigate } from "react-router";
import { useEffect } from "react";
import Header from "../core/common/header/header";
import BackToTop from "../core/common/backtotop/backToTop";
// import Footer from "../core/common/footer/footer";
import Footer from "../feature-module/HomePages/home-three/footer";
import CommonSidebar from "./student/common/CommonSidebar"; // your sidebar component
import ProfileCard from "./student/common/profileCard";
import { useAuth } from "../context/AuthContext";
import DashboardHeader from "../core/common/dashboardHeader/header";


const Feature = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  console.log("User in Feature:", user);

  // useEffect(() => {
  //   if (location.pathname === "/") {
  //     navigate("/index-3", { replace: true });
  //   }
  //   window.scrollTo(0, 0);
  // }, [location.pathname, navigate]);

  

  return (
    <>
      <div className="main-wrapper">
        {user? (
          <>
            <DashboardHeader />
          </>
        ) : (
          <Header />
        )}
        <div className="container">
          {user? <ProfileCard />:<></>}
          
          <div className="row">
            <CommonSidebar />
            <div className="col-lg-9">
              <Outlet />
            </div>
          </div>
        </div>
        <Footer />
        <BackToTop />
      </div>
    </>
  );
};

export default Feature;
