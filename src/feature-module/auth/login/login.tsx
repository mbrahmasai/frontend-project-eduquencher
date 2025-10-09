import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Slider from "react-slick";
import { all_routes } from "../../router/all_routes";
import ImageWithBasePath from "../../../core/common/imageWithBasePath";
import { loginWithEmail, loginWithGoogle, loginWithMicrosoft, loginWithFacebook } from "../../../services/auth/authService";
import { useAuth } from '../../../context/AuthContext';
import { Alert, Image } from "react-bootstrap";
type PasswordField = "password" | "confirmPassword";

type GoogleUser = {
  data: {
    email: string;
    name: string;
    picture: string;
    subscription_plans: { name: string }[];
  };
};

const Login = () => {
  const loginSLider = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    // autoplay: true, // Uncomment if needed
  };

  const [passwordVisibility, setPasswordVisibility] = useState({
    password: false,
    confirmPassword: false,
  });
  const [isChecked, setIsChecked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


  const togglePasswordVisibility = (field: PasswordField) => {
    setPasswordVisibility((prevState) => ({
      ...prevState,
      [field]: !prevState[field],
    }));
  };

  const route = all_routes;
  const navigate = useNavigate();



  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const { token, user } = await loginWithEmail(email, password) as { token: string, user: GoogleUser };
      const rolesArray = user?.data?.subscription_plans ?? [];
      const roleNames = rolesArray.map((r: any) => (r.name || '').toLowerCase());

      // Check for subscription intent
      if (localStorage.getItem('intentToSubscribe') === 'true') {
        localStorage.removeItem('intentToSubscribe');
        navigate(route.pricingPlan);
        return;
      }
      // Check for homework plan intent
      if (localStorage.getItem('intentToHomeworkplan')) {
        navigate(route.homeworkPlans);
        return;
      }

      console.log("User roles:", roleNames);
      if (roleNames.includes('learner') || roleNames.includes('tutor') || roleNames.includes('professional')) {
        navigate(route.studentDashboard);
      } else {
        navigate(route.about_us);
      }
    } catch (err: any) {
      // Always show error message, never navigate away
      setError(err?.message || "Login failed. Please check your credentials.");
      // Optionally, scroll to error message for visibility
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const googleAuthHandler = async () => {
    // if (!isChecked) return; // Prevent sign-in if not accepted
    try {
      setIsSubmitting(true);
      const { token, user } = await loginWithGoogle() as { token: string, user: GoogleUser };
      // console.log("Google Sign-In Success", user);

      const rolesArray = user?.data?.subscription_plans ?? [];
      const roleNames = rolesArray.map((r: any) => (r.name || '').toLowerCase());
      console.log("User roles:", roleNames);

      // Check for subscription intent
      if (localStorage.getItem('intentToSubscribe') === 'true') {
        localStorage.removeItem('intentToSubscribe');
        navigate(route.pricingPlan);
        return;
      }

      // Check for homework plan intent
      if (localStorage.getItem('intentToHomeworkplan')) {
        navigate(route.homeworkPlans);
        return;
      }  

      if (roleNames.includes('learner') || roleNames.includes('tutor') || roleNames.includes('professional')) {
        navigate(route.studentDashboard);
      } else {
        navigate(route.about_us);
      }
    } catch (error: any) {
      // Alert.name = "Google Sign-In Error";
      // Alert.message = error.message || "An error occurred during Google sign-in.";
    } finally {
      setIsSubmitting(false);
    }
  };

  const facebookAuthHandler = async () => {
    try {
      setIsSubmitting(true);
      if (!loginWithFacebook) return;
      const { token, user } = await loginWithFacebook();
      const rolesArray = user?.data?.subscription_plans ?? [];
      const roleNames = rolesArray.map((r: any) => (r.name || '').toLowerCase());
      // Check for subscription intent
      if (localStorage.getItem('intentToSubscribe') === 'true') {
        localStorage.removeItem('intentToSubscribe');
        navigate(route.pricingPlan);
        return;
      }
       // Check for homework plan intent
      if (localStorage.getItem('intentToHomeworkplan')) {
        navigate(route.homeworkPlans);
        return;
      }  
      if (roleNames.includes('learner') || roleNames.includes('tutor') || roleNames.includes('professional')) {
        navigate(route.studentDashboard);
      } else {
        navigate(route.about_us);
      }
    } catch (error: any) {
      // Handle error if needed
    } finally {
      setIsSubmitting(false);
    }
  };


  const microsoftAuthHandler = async () => {
    try {
      setIsSubmitting(true);
      const { token, user } = await loginWithMicrosoft() as { token: string, user: GoogleUser };
      const rolesArray = user?.data?.subscription_plans ?? [];
      const roleNames = rolesArray.map((r: any) => (r.name || '').toLowerCase());
      console.log("User roles:", roleNames);
      // Check for subscription intent
      if (localStorage.getItem('intentToSubscribe') === 'true') {
        localStorage.removeItem('intentToSubscribe');
        navigate(route.pricingPlan);
        return;
      } 
      // Check for homework plan intent
      if (localStorage.getItem('intentToHomeworkplan')) {
        navigate(route.homeworkPlans);
        return;
      }  
      if (roleNames.includes('learner') || roleNames.includes('tutor') || roleNames.includes('professional')) {
        navigate(route.studentDashboard);
      } else {
        navigate(route.about_us);
      }
    } catch (error: any) {
      // Handle error if needed
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Main Wrapper */}
      <div className="main-wrapper">
        <div className="login-content">
          <div className="row">
            {/* Login Banner */}
            {/* === KEEP ORIGINAL DESKTOP/LAPTOP MARKUP UNCHANGED === */}
            <div className="col-md-6 d-none d-lg-flex">
              <div className="login-carousel">
                <div className="login-carousel-section mb-3">
                  <div className="login-banner position-relative" style={{ width: '50vw', maxWidth: '50vw', height: '100vh', margin: 0, overflow: 'hidden' }}>
                    {/* THIS IS THE ORIGINAL BANNER IMAGE - will be hidden automatically on mobile due to d-none d-lg-flex */}
                    <Image
                      src="assets/img/auth/auth-1.png"
                      alt="Logo"
                      className="border-rounded login-banner-image"
                      style={{ width: '70%', maxWidth: '100vw', objectFit: 'contain', zIndex: 1 }}
                    />
                    <div className="login-banner-text position-absolute text-center" style={{ top: '10%', left: 0, width: '100%', height: '100%', zIndex: 2, color: '#fff', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ maxWidth: '70%', margin: '0 auto' }}>
                        <h3 className="mb-2 text-light">
                          Empower your journey - Learn <br /> or Teach with Ease
                          {/* Dreams<span className="text-secondary">LMS</span> Courses. */}
                        </h3>
                        <p className="text-light">
                          Platform designed to help organizations, educators, and learners manage, deliver, and track learning and training activities.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* /Login Banner */}

            {/* Login Column - keep desktop classes but make it responsive on mobile */}
            <div className="col-md-6 login-wrap-bg">
              {/* Login */}
              {/* Added small utility classes to center & padding on mobile only; desktop layout preserved */}
              <div className="login-wrapper d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
                <div className="loginbox w-100" style={{ maxWidth: 520, padding: 20 }}>
                  <div className="w-100">
                    <div className="d-flex align-items-center justify-content-between login-header">
                      <Image
                        src="assets/img/logo.png"
                        className="img-fluid"
                        alt="Logo"
                        style={{ width: '10%' }}
                      />
                      <Link to={route.homethree} className="link-1">
                        Back to Home
                      </Link>
                    </div>
                    <h1 className="fs-32 fw-bold topic">
                      Sign into Your Account
                    </h1>
                    <form onSubmit={handleSubmit} className="mb-3 pb-3">
                      <div className="mb-3 position-relative">
                        <label className="form-label">
                          Email<span className="text-danger ms-1">*</span>
                        </label>
                        <div className="position-relative">
                          <input
                            type="email"
                            className="form-control form-control-lg"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                          />
                          <span>
                            <i className="isax isax-sms input-icon text-gray-7 fs-14" />
                          </span>
                        </div>
                      </div>
                      <div className="mb-3 position-relative">
                        <label className="form-label">
                          Password <span className="text-danger ms-1">*</span>
                        </label>
                        <div className="position-relative" id="passwordInput">
                          <input
                            type={
                              passwordVisibility.password ? "text" : "password"
                            }
                            className="form-control form-control-lg pass-input"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                          />
                          <span
                            className={`isax toggle-passwords fs-14 ${passwordVisibility.password
                                ? "isax-eye"
                                : "isax-eye-slash"
                              }`}
                            onClick={() => togglePasswordVisibility("password")}
                            style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
                          ></span>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-4">
                        <div className="remember-me d-flex align-items-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            defaultValue=""
                            id="flexCheckDefault"
                          />
                          <label
                            className="form-check-label ms-2"
                            htmlFor="flexCheckDefault"
                          >
                            Remember Me
                          </label>
                        </div>
                        <div className="">
                          <Link to={route.forgotpassword} className="link-2">
                            Forgot Password ?
                          </Link>
                        </div>
                      </div>
                      {error && (
                        <div className="alert alert-danger" role="alert">
                          {error}
                        </div>
                      )}
                      <div className="d-grid">
                        <button
                          className="btn btn-secondary btn-lg"
                          type="submit"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Logging in..." : (<><span>Login</span> <i className="isax isax-arrow-right-3 ms-1" /></>)}
                        </button>
                      </div>
                    </form>
                    <div className="d-flex align-items-center justify-content-center or fs-14 mb-3">
                      Or
                    </div>
                    <div className="d-flex align-items-center justify-content-center mb-3 flex-wrap">
                      <button
                        type="button"
                        className="btn btn-light me-2 d-flex align-items-center justify-content-center"
                        onClick={googleAuthHandler}
                      // disabled={isSubmitting}
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/google.svg"
                          alt="img"
                          className="me-2"
                        />
                        Google
                      </button>
                      <button
                        type="button"
                        className="btn btn-light me-2 d-flex align-items-center justify-content-center"
                        onClick={microsoftAuthHandler}
                      // disabled={isSubmitting}
                      >
                        <Image
                          src="assets/img/icons/microsoft.svg"
                          alt="img"
                          className="me-2"
                          style={{ width: "32px", height: "32px" }}
                        />
                        <span className="d-flex align-items-center">Microsoft</span>
                      </button>
                      {/* <button
                        type="button"
                        className="btn btn-light me-2 d-flex align-items-center justify-content-center"
                        onClick={facebookAuthHandler}
                        // disabled={isSubmitting}
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/facebook.svg"
                          alt="img"
                          className="me-2"
                        />
                        Facebook
                      </button> */}
                    </div>
                    <div className="fs-14 fw-normal d-flex align-items-center justify-content-center">
                      Don't you have an account?
                      <Link to={route.register} className="link-2 ms-1">
                        {" "}
                        Sign up
                      </Link>
                    </div>
                    {/* /Login */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
      {/* /Main Wrapper */}
    </>
  );
};

export default Login;