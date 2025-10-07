import React, { useEffect, useState } from "react";
import ImageWithBasePath from "../imageWithBasePath";
import { header } from "../data/json/header";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { all_routes } from "../../../feature-module/router/all_routes";
import { setDataTheme } from "../../redux/themeSettingSlice";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../services/auth/authService";
import { useAuth } from "../../../context/AuthContext";
import { Image } from "react-bootstrap";
import Explore from "../../../feature-module/Main/megamenu/exploreheader";
const DashboardHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMegaMenu, setIsMegaMenu] = useState(false);
  const [subOpen, setSubopen] = useState<any>("");
  const [subsidebar, setSubsidebar] = useState("");
  const [subsidebar2, setSubsidebar2] = useState("");
  const [basePath, setBasePath] = useState('');
  const dispatch = useDispatch();
  const location = useLocation();
  const dataTheme = useSelector((state: any) => state.themeSetting.dataTheme);
  const navigate = useNavigate();
  const { apiUser, activeRole, setActiveRole, refreshUserData } = useAuth();

  const handleDataThemeChange = (theme: string) => {
    dispatch(setDataTheme(theme));
  };
  const onHandleMobileMenu = () => {
    const root = document.getElementsByTagName("html")[0];
    root.classList.add("menu-opened");
  };
  const onhandleCloseMenu = () => {
    const root = document.getElementsByTagName("html")[0];
    root.classList.remove("menu-opened");
    // Don't prevent navigation or API calls when closing menu
  };

  const toggleSidebar = (title: any) => {
    localStorage.setItem("menuOpened", title);
    if (title === subOpen) {
      setSubopen("");
    } else {
      setSubopen(title);
    }
  };
  const toggleSubsidebar = (subitem: any) => {
    if (subitem === subsidebar) {
      setSubsidebar("");
    } else {
      setSubsidebar(subitem);
    }
  };
  const toggleSubsidebar2 = (subitem: any) => {
    if (subitem === subsidebar2) {
      setSubsidebar2("");
    } else {
      setSubsidebar2(subitem);
    }
  };
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    // Add event listener
    window.addEventListener("scroll", handleScroll);

    // Cleanup on unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute("class", dataTheme);
  }, [dataTheme])
  useEffect(() => {
    const path = location.pathname;
    const pathArray = path.split("/").filter(Boolean); // Removes empty strings from the split result
    setBasePath(pathArray[0])
  }, [location.pathname])

    // Listen for subscription plan updates
  useEffect(() => {
    const handleSubscriptionUpdate = () => {
      console.log('Subscription plans updated, refreshing user data...');
      if (refreshUserData) {
        refreshUserData();
      }
    };
    // Listen for custom events for subscription updates
    window.addEventListener('subscriptionPlansUpdated', handleSubscriptionUpdate);
    // Listen for storage changes in case subscription status is updated elsewhere
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'subscriptionUpdated' && e.newValue === 'true') {
        handleSubscriptionUpdate();
        localStorage.removeItem('subscriptionUpdated'); // Clean up flag
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('subscriptionPlansUpdated', handleSubscriptionUpdate);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [refreshUserData])


  const handleLogout = async () => {
    await logout();
        // Remove specific localStorage items
  localStorage.removeItem('activeRole');
  localStorage.removeItem('betaNoticeHidden');
  localStorage.removeItem('questionnaireCompleted_learner');
  localStorage.removeItem('questionnaireCompleted_tutor');
    navigate(all_routes.homethree);
    console.log("User logged out");
  };  
  const DarkButton = () => {
    return (
      <div className={`icon-btn  ${location.pathname === '/index' ? '' : 'me-2'}`}>
            <Link
              to="#"
              id="dark-mode-toggle"
              className={`theme-toggle ${dataTheme === 'light' && 'activate'}`}
              onClick={() => handleDataThemeChange("dark-mode")}
            >
              <i className="isax isax-sun-15" />
            </Link>
            <Link
              to="#"
              id="light-mode-toggle"
              className={`theme-toggle ${dataTheme === 'dark-mode' && 'activate'}`}
              onClick={() => handleDataThemeChange("light")}
            >
              <i className="isax isax-moon" />
            </Link>
      </div>
      
    )
  }
  return (
<>
 
  
  {/* /Header Topbar*/}
  {/* Header */}
  <header className={`${location.pathname === '/index' ? 'header-one': location.pathname === '/index-3' || location.pathname === '/index-6' ? 
   'header-three':location.pathname === '/index-4' ?'header-four':location.pathname === '/index-5' ?'header-five header-two': 'header-two'} ${scrolled ? "fixed" : ""}`}>
    <div className="container">
      <div className="header-nav">
        <div className="navbar-header d-flex align-items-center position-relative">
          <Link id="mobile_btn" to="#" onClick={() => onHandleMobileMenu()}>
            <span className="bar-icon">
              <i className="isax isax-menu"></i>
            </span>
          </Link>
          
          <div className="navbar-logo d-flex align-items-center flex-grow-1">
            <Link className="logo-white header-logo" to={all_routes.homethree}>
            {location.pathname === '/index'  ?
                <ImageWithBasePath src="assets/img/logo-white.svg" className="logo" alt="Logo" width={200}/> :
                <ImageWithBasePath src="assets/img/logo.png" className="logo" alt="Logo" />
              }
            </Link>
            
            <Link className="logo-dark header-logo" to={all_routes.homethree}>
              <ImageWithBasePath
                src="assets/img/logo-white.svg"
                className="logo"
                alt="Logo"
              />
            </Link>
            <div className="d-none d-lg-block" style={{ marginLeft: '2rem' }}>
              <Explore />
            </div>
          </div>
          
          {/* Mobile Profile - positioned 90% from left (40% right of center) */}
          <div className="d-lg-none position-absolute" style={{ left: '85%', transform: 'translateX(-50%)' }}>
            <div className="dropdown profile-dropdown">
              <Link
                to="#"
                className="d-flex align-items-center"
                data-bs-toggle="dropdown"
              >
                <span className="avatar">
                  <Image
                    src={apiUser?.data?.photo_url || "assets/img/user/user-02.jpg"}
                    alt="Img"
                    className="img-fluid rounded-circle"
                  />
                </span>
              </Link>
              <div className="dropdown-menu dropdown-menu-end">
                <div className="profile-header d-flex align-items-center">
                  <div className="avatar">
                    <Image
                      src={apiUser?.data?.photo_url || "assets/img/user/user-01.jpg"}
                      alt="Img"
                      className="img-fluid rounded-circle"
                    />
                  </div>
                  <div>
                    <h6>{apiUser?.data?.display_name || "User Name"}</h6>
                    <p>{apiUser?.data?.email || "user@example.com"}</p>
                  </div>
                </div>
                <ul className="profile-body">
                  {Array.isArray(apiUser?.data.subscription_plans) && apiUser?.data.subscription_plans.length > 1 && (
                    <>
                      <li><hr /></li>
                      <li className="dropdown-header">Switch Dashboard</li>
                      {apiUser.data.subscription_plans
                        .filter((roleObj: any) => roleObj?.name?.toLowerCase() !== 'user')
                        .map((roleObj: any) => {
                          const roleName = roleObj?.name || '';
                          const isActive = activeRole === roleName;

                          return (
                            <li key={roleObj.id || roleName} className="px-1 py-1">
                              <div className="form-check form-switch d-flex align-items-center">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  role="switch"
                                  id={`mobile-switch-${roleName}`}
                                  checked={isActive}
                                  onChange={() => {
                                    setActiveRole(roleName);
                                    localStorage.setItem('activeRole', roleName);
                                    if (roleName.toLowerCase() === 'learner') {
                                      navigate(all_routes.studentDashboard);
                                    } else if (roleName.toLowerCase() === 'tutor') {
                                      navigate(all_routes.tutordashboard);
                                    } else if (roleName.toLowerCase() === 'professional') {
                                      navigate(all_routes.professionalDashboard);
                                    } else {
                                      navigate(all_routes.homethree);
                                    }
                                  }}
                                />
                                <label
                                  className="form-check-label ms-2"
                                  htmlFor={`mobile-switch-${roleName}`}
                                >
                                  {roleName.charAt(0).toUpperCase() + roleName.slice(1)}
                                </label>
                              </div>
                            </li>
                          );
                        })}
                    </>
                  )}
                </ul>
                <div className="profile-footer">
                  <button
                    className="btn btn-secondary d-inline-flex align-items-center justify-content-center w-100"
                    onClick={handleLogout}
                  >
                    <i className="isax isax-logout me-2" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`main-menu-wrapper ${isMegaMenu ? 'active' : ''}`} style={{ zIndex: 1050 }}>
          <div className="menu-header d-flex justify-content-between align-items-center p-3 d-lg-none">
            <Link to={all_routes.homethree} className="menu-logo">
              {location.pathname === '/index'  ?
                <ImageWithBasePath src="assets/img/logo-white.svg" className="logo" alt="Logo" width={120}/> : 
                <ImageWithBasePath src="assets/img/logo.png" className="logo" alt="Logo" width={120} />
              }
            </Link>
            <Link
              id="menu_close"
              className="menu-close"
              to="#"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onhandleCloseMenu();
              }}
            >
              <i className="fas fa-times" />
            </Link>
          </div>

          <div className="d-lg-none mb-4 mx-3 mt-3">
            <div onClick={(e) => {
              // Check if this is a navigation action (link click)
              const target = e.target as HTMLElement;
              const isNavigationAction = target.closest('a') || target.closest('[role="button"]');
              
              if (isNavigationAction) {
                // Allow API call to start, then close menu after brief delay
                setTimeout(() => {
                  onhandleCloseMenu();
                }, 200);
              }
            }}>
              <Explore />
            </div>
          </div>
          <ul className={`main-nav ${isMegaMenu ? 'active' : ''}`}>
            {header.map((mainMenus: any, mainIndex: number) => (
              <React.Fragment key={mainIndex}>
                {mainMenus.separateRoute ? (
                  <>
                  <li key={mainIndex}>
                    <Link to={mainMenus.route}>{mainMenus.tittle}</Link>
                  </li>

                  </>
                ) : (
                  <li
                    className={`has-submenu ${mainMenus?.menu?.some((item:any) => item?.route?.includes(location.pathname)) || basePath === mainMenus.base || basePath === mainMenus.base2 ? "active" : ""}`}
                  >
                    <Link  to="#" onClick={()=>toggleSidebar(mainMenus.tittle)}>
                      {mainMenus.tittle}{" "}
                      <i className={` ${basePath === 'instructor' || basePath === 'student' ? "isax isax-add" : "fas fa-chevron-down"}`}></i>
                    </Link>
                    <ul
                      className={`submenu ${subOpen === mainMenus.tittle ? "d-block" : ""}`}
                    >
                      {mainMenus.menu?.map((menu:any, menuIndex:any) => (
                        <React.Fragment key={`${mainIndex}-${menuIndex}`}>
                          {menu.hasSubRoute ? (
                            <li
                              key={`${mainIndex}-${menuIndex}`}
                              className={`${menu.hasSubRoute ? "has-submenu" : ""} ${menu?.subMenus?.some((item:any) => item?.route?.includes(location.pathname)) || basePath === menu.base ? "active" : ""}`}
                            >
                              <Link to="#" className={`hideonmob`} onClick={()=>{toggleSubsidebar(menu.menuValue)}}>{menu.menuValue}</Link>
                              <ul
                                className={`submenu showonmob ${subsidebar === menu.menuValue  ? "d-block" : ""}`}
                              >
                                {menu.subMenus?.map((subMenu:any, subMenuIndex:any) => (
                                  <React.Fragment key={`${mainIndex}-${menuIndex}-${subMenuIndex}`}>
                                  {subMenu.hasSubRoute ? 
                                    <li className={`${menu.hasSubRoute ? "has-submenu" : ""} ${subMenu?.subMenus?.some((item:any) => item?.route?.includes(location.pathname))  ? "active" : ""}`}>
                                    <Link to="#" onClick={()=>{toggleSubsidebar2(subMenu.menuValue)}}>{subMenu.menuValue}</Link>
                                    <ul className={`submenu ${subsidebar2 === subMenu.menuValue ? "d-block" : ""}`}>
                                    {subMenu.subMenus?.map((menu:any, menuIndex2:any) => (
                                      <li key={menuIndex2} className={location.pathname === menu.route ? 'active':''}><Link to={menu.route}>{menu.menuValue}</Link></li>
                                      ))}
                                    </ul>
                                  </li>
                                    : 
                                    <li className={location.pathname === subMenu.route ? 'active':''}  key={`${mainIndex}-${menuIndex}-${subMenuIndex}`}>
                                    <Link to={subMenu.route}>
                                      {subMenu.menuValue}
                                    </Link>
                                  </li>
                              }
                                 </React.Fragment>
                                ))}
                              </ul>
                            </li>
                          ) : (
                            <li
                              key={`${mainIndex}-${menuIndex}`}
                              className={
                                location.pathname.includes(menu.route || "")
                                  ? "active"
                                  : ""
                              }
                            >
                              <Link to={menu.route}>{menu.menuValue}</Link>
                            </li>
                          )}
                        </React.Fragment>
                      ))}
                    </ul>
                  </li>
                )}
              </React.Fragment>
            ))}
           
          </ul>
        </div>
            {/* <Explore /> */}
          {/* <div className="header-btn d-flex align-items-center">
            <DarkButton/>
            <div className="dropdown flag-dropdown me-3">
              <Link
                to="#"
                className="dropdown-toggle d-inline-flex align-items-center"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <ImageWithBasePath src="assets/img/flags/us-flag.svg" className="me-2" alt="flag" />
                ENG
              </Link>
              <ul className="dropdown-menu p-2 mt-2">
                <li>
                  <Link
                    className="dropdown-item rounded d-flex align-items-center"
                    to="#"
                  >
                    <ImageWithBasePath src="assets/img/flags/us-flag.svg" className="me-2" alt="flag" />
                    ENG
                  </Link>
                </li>
                <li>
                  <Link
                    className="dropdown-item rounded d-flex align-items-center"
                    to="#"
                  >
                    <ImageWithBasePath
                      src="assets/img/flags/arab-flag.svg"
                      className="me-2"
                      alt="flag"
                    />
                    ARA
                  </Link>
                </li>
                <li>
                  <Link
                    className="dropdown-item rounded d-flex align-items-center"
                    to="#"
                  >
                    <ImageWithBasePath
                      src="assets/img/flags/france-flag.svg"
                      className="me-2"
                      alt="flag"
                    />
                    FRE
                  </Link>
                </li>
              </ul>
            </div>
            <div className="dropdown me-3">
              <Link
                to="#"
                className="dropdown-toggle"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                USD
              </Link>
              <ul className="dropdown-menu p-2 mt-2" style={{}}>
                <li>
                  <Link className="dropdown-item rounded" to="#">
                    USD
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item rounded" to="#">
                    YEN
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item rounded" to="#">
                    EURO
                  </Link>
                </li>
              </ul>
            </div>
          </div> */}

         
         <div className="dropdown profile-dropdown d-none d-lg-block">
              <Link
                to="#"
                className="d-flex align-items-center"
                data-bs-toggle="dropdown"
              >
                <span className="avatar">
                  <Image
                    src={apiUser?.data?.photo_url || "assets/img/user/user-02.jpg"}
                    alt="Img"
                    className="img-fluid rounded-circle"
                  />
                </span>
              </Link>
              <div className="dropdown-menu dropdown-menu-end">
                <div className="profile-header d-flex align-items-center">
                  <div className="avatar">
                    <Image
                      src={apiUser?.data?.photo_url || "assets/img/user/user-01.jpg"}
                      alt="Img"
                      className="img-fluid rounded-circle"
                    />
                  </div>
                  <div>
                    <h6>{apiUser?.data?.display_name || "User Name"}</h6>
                    <p>{apiUser?.data?.email || "user@example.com"}</p>
                  </div>
                </div>
                <ul className="profile-body">
                  {/* ...existing profile links... */}
                  {/* <li>
                    <Link className="dropdown-item d-inline-flex align-items-center rounded fw-medium" to={all_routes.studentProfile}>
                      <i className="isax isax-security-user me-2" /> My Profile
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item d-inline-flex align-items-center rounded fw-medium" to={all_routes.studentCourses}>
                      <i className="isax isax-teacher me-2" /> Courses
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item d-inline-flex align-items-center rounded fw-medium2" to={all_routes.instructorEarning}>
                      <i className="isax isax-dollar-circle me-2" /> Earnings
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item d-inline-flex align-items-center rounded fw-medium" to={all_routes.instructorPayout}>
                      <i className="isax isax-coin me-2" /> Payouts
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item d-inline-flex align-items-center rounded fw-medium" to={all_routes.message}>
                      <i className="isax isax-messages-3 me-2" /> Messages<span className="message-count">2</span>
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item d-inline-flex align-items-center rounded fw-medium" to={all_routes.studentSettings}>
                      <i className="isax isax-setting-2 me-2" /> Settings
                    </Link>
                  </li> */}
                  {/* Role Switcher: show if user has multiple roles */}
                  {Array.isArray(apiUser?.data.subscription_plans) && apiUser?.data.subscription_plans.length > 1 && (
                    <>
                      <li><hr /></li>
                      <li className="dropdown-header">Switch Dashboard</li>
                      {apiUser.data.subscription_plans
                        // .filter((roleObj: any) => roleObj?.name?.toLowerCase() !== 'user')
                        .map((roleObj: any) => {
                          const roleName = roleObj?.name || '';
                          const isActive = activeRole === roleName;

                          return (
                            <li key={roleObj.id || roleName} className="px-1 py-1">
                              <div className="form-check form-switch d-flex align-items-center">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  role="switch"
                                  id={`switch-${roleName}`}
                                  checked={isActive}
                                  onChange={() => {
                                    // if (hasActiveSubscription) {
                                      setActiveRole(roleName);
                                      localStorage.setItem('activeRole', roleName);
                                      if (roleName.toLowerCase() === 'learner') {
                                        navigate(all_routes.studentDashboard);
                                      } else if (roleName.toLowerCase() === 'tutor') {
                                        navigate(all_routes.tutordashboard);
                                      } else if (roleName.toLowerCase() === 'professional') {
                                        navigate(all_routes.professionalDashboard);
                                      } else if (roleName.toLowerCase() === 'user') {
                                        navigate(all_routes.homeworkDashboard);
                                      } else {
                                        navigate(all_routes.homethree); // fallback
                                      }
                                    // }
                                  }}
                                />
                                <label
                                  className="form-check-label ms-2"
                                  htmlFor={`switch-${roleName}`}
                                >
                                  {roleName.charAt(0).toUpperCase() + roleName.slice(1)}
                                </label>
                              </div>
                            </li>
                          );
                        })}
                    </>
                  )}
                </ul>
                <div className="profile-footer">
                  {/* <Link
                    className="dropdown-item d-inline-flex align-items-center rounded fw-medium"
                    to={all_routes.login}
                  >
                    <i className="isax isax-arrow-2 me-2" />
                    Log in as Student
                  </Link> */}
                  {/* <Link
                    to={all_routes.homeone}
                    className="btn btn-secondary d-inline-flex align-items-center justify-content-center w-100"
                  >
                    <i className="isax isax-logout me-2" />
                    Logout
                  </Link> */}
                  <button
                    className="btn btn-secondary d-inline-flex align-items-center justify-content-center w-100"
                    onClick={handleLogout}
                  >
                    <i className="isax isax-logout me-2" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
        
      </div>
    </div>
  </header>
  {/* /Header */}
</>



  )
}

export default DashboardHeader