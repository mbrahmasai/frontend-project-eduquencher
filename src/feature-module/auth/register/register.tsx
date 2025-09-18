import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import ImageWithBasePath from "../../../core/common/imageWithBasePath";
import Slider from "react-slick";
import { all_routes } from "../../router/all_routes";
import { useAuth } from '../../../context/AuthContext';
import { registerWithEmail, loginWithFacebook, loginWithGoogle, loginWithMicrosoft } from "../../../services/auth/authService";
import { Image } from "react-bootstrap";

const hasNumber = (value: string): boolean => {
  return /[0-9]/.test(value);
};

const hasMixed = (value: string): boolean => {
  return /[a-z]/.test(value) && /[A-Z]/.test(value);
};

const hasSpecial = (value: string): boolean => {
  return /[!#@$%^&*)(+=._-]/.test(value);
};

const strengthColor = (count: number): string => {
  if (count < 1) return "poor";
  if (count < 2) return "weak";
  if (count < 3) return "strong";
  if (count < 4) return "heavy";
  return "poor"; // Default return to ensure it's always a string
};

const Register: React.FC = () => {
  const [eye, setEye] = useState<boolean>(true);
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [validationError, setValidationError] = useState<number>(0);
  const [strength, setStrength] = useState<string>("");
  const [eyeConfirmPassword, setEyeConfirmPassword] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [verificationSent, setVerificationSent] = useState("");



  const route = all_routes;
  const navigate = useNavigate();
  const { sendVerificationEmail, setJustRegistered } = useAuth();



  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setVerificationSent("");
    if (!email || !password || !confirmPassword) {
      setError("Please fill all required fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setIsSubmitting(true);
    try {
      const { token, user } = await registerWithEmail(email, password);
      setJustRegistered(true); // Set flag BEFORE navigation or any state change
      await sendVerificationEmail();
      setVerificationSent("Verification email sent! Please check your inbox.");
      navigate(all_routes.successpage);
    } catch (err: any) {
      // Firebase and many backends return a specific error code for existing email
      if (err?.code === 'auth/email-already-in-use' || /email.*exist/i.test(err?.message)) {
        setError("This email is already registered. Please try to login instead.");
      } else {
        setError(err?.message || "Registration failed. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Removed manual send verification handler, now sent automatically after registration
  const onEyeClick = () => {
    setEye((prev) => !prev);
  };


    const facebookAuthHandler = async () => {
  try {
    setIsSubmitting(true);
    const { token, user } = await loginWithFacebook();
    const rolesArray = user?.data?.subscription_plans ?? [];
    const roleNames = rolesArray.map((r: any) => r.name?.toLowerCase());

    //  Check intentToSubscribe first
    if (localStorage.getItem('intentToSubscribe') === 'true') {
      localStorage.removeItem('intentToSubscribe');
      navigate(route.pricingPlan);
      return;
    }

    if (
      roleNames.includes('learner') ||
      roleNames.includes('tutor') ||
      roleNames.includes('professional')
    ) {
      navigate(route.studentDashboard);
    } else {
      navigate('/pages/about-us');
    }
  } catch (error: any) {
    setError(error?.message || 'Facebook registration failed.');
  } finally {
    setIsSubmitting(false);
  }
};

const googleAuthHandler = async () => {
  try {
    setIsSubmitting(true);
    const { token, user } = await loginWithGoogle();
    const rolesArray = user?.data?.subscription_plans ?? [];
    const roleNames = rolesArray.map((r: any) => r.name?.toLowerCase());

    //  Check intentToSubscribe first
    if (localStorage.getItem('intentToSubscribe') === 'true') {
      localStorage.removeItem('intentToSubscribe');
      navigate(route.pricingPlan);
      return;
    }

    if (
      roleNames.includes('learner') ||
      roleNames.includes('tutor') ||
      roleNames.includes('professional')
    ) {
      navigate(route.studentDashboard);
    } else {
      navigate('/pages/about-us');
    }
  } catch (error: any) {
    setError(error?.message || 'Google registration failed.');
  } finally {
    setIsSubmitting(false);
  }
};

const microsoftAuthHandler = async () => {
  try {
    setIsSubmitting(true);
    const { token, user } = await loginWithMicrosoft();
    const rolesArray = user?.data?.subscription_plans ?? [];
    const roleNames = rolesArray.map((r: any) => r.name?.toLowerCase());

    //  Check intentToSubscribe first
    if (localStorage.getItem('intentToSubscribe') === 'true') {
      localStorage.removeItem('intentToSubscribe');
      navigate(route.pricingPlan);
      return;
    }

    if (
      roleNames.includes('learner') ||
      roleNames.includes('tutor') ||
      roleNames.includes('professional')
    ) {
      navigate(route.studentDashboard);
    } else {
      navigate('/pages/about-us');
    }
  } catch (error: any) {
    setError(error?.message || 'Microsoft registration failed.');
  } finally {
    setIsSubmitting(false);
  }
};
  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = event.target.value;
    setPassword(newPassword);
    validatePassword(newPassword);
  };

  const validatePassword = (value: string) => {
    if (!value) {
      setValidationError(1);
    } else if (value.length < 8) {
      setValidationError(2);
    } else if (!/[0-9]/.test(value)) {
      setValidationError(3);
    } else if (!/[!@#$%^&*()]/.test(value)) {
      setValidationError(4);
    } else {
      setValidationError(5);
    }
  };

  const loginSLider = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    // autoplay: true, // Uncomment if needed
  };

  const messages = () => {
    switch (validationError) {
      case 2:
        return (
          <span
            id="poor"
            className="active mt-2"
            style={{ fontSize: 14, color: "#DC3545", marginTop: "8px" }}
          >
            <ImageWithBasePath
              src="assets/img/icon/angry.svg"
              className="me-2"
              alt=""
            />{" "}
            Weak. Must contain at least 8 characters
          </span>
        );
      case 3:
        return (
          <span
            id="weak"
            className="active  mt-2"
            style={{ fontSize: 14, color: "#FFC107", marginTop: "8px" }}
          >
            <ImageWithBasePath
              src="assets/img/icon/anguish.svg"
              className="me-2"
              alt=""
            />{" "}
            Average. Must contain at least 1 letter or number
          </span>
        );
      case 4:
        return (
          <span
            id="strong"
            className="active  mt-2"
            style={{ fontSize: 14, color: "#0D6EFD", marginTop: "8px" }}
          >
            <ImageWithBasePath
              src="assets/img/icon/smile.svg"
              className="me-2"
              alt=""
            />{" "}
            Almost. Must contain special symbol
          </span>
        );
      case 5:
        return (
          <span
            id="heavy"
            className="active  mt-2"
            style={{ fontSize: 14, color: "#4BB543", marginTop: "8px" }}
          >
            <ImageWithBasePath
              src="assets/img/icon/smile.svg"
              className="me-2"
              alt=""
            />{" "}
            Awesome! You have a secure password.
          </span>
        );
      default:
        return null;
    }
  };

  const strengthIndicator = (value: string): number => {
    let strengths = 0;
    if (value.length >= 8) strengths = 1;
    if (hasNumber(value) && value.length >= 8) strengths = 2;
    if (hasSpecial(value) && value.length >= 8 && hasNumber(value))
      strengths = 3;
    if (
      hasMixed(value) &&
      hasSpecial(value) &&
      value.length >= 8 &&
      hasNumber(value)
    )
      strengths = 3;
    return strengths;
  };

  useEffect(() => {
    if (password) {
      let strengthValue = strengthIndicator(password);
      let color = strengthColor(strengthValue);
      setStrength(color);
    } else {
      setStrength("");
    }
  }, [password]);

  return (
    <>
      {/* Main Wrapper */}
      <div className="main-wrapper">
        <div className="login-content">
          <div className="row">
            {/* Login Banner */}
            <div className="col-md-6 d-none d-lg-flex">
              <div className="login-carousel">
                  <div className="login-carousel-section mb-3">
                    <div className="login-banner position-relative" style={{ width: '50vw', maxWidth: '50vw', height: '100vh', margin: 0, overflow: 'hidden' }}>
                      <img
                        src="assets/img/auth/auth-1.png"
                        alt="Logo"
                        className="border-rounded login-banner-image"
                        style={{ width: '70%', maxWidth: '100vw', objectFit: 'contain', zIndex: 1 }}
                      />
                      <div className="login-banner-text position-absolute text-center" style={{ top: '10%', left: 0, width: '100%', height: '100%', zIndex: 2, color: '#fff', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ maxWidth: '70%', margin: '0 auto' }}>
                          <h3 className="mb-2 text-light">
                            Empower your journey - Learn <br /> or Teach with Ease 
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
            <div className="col-md-6 login-wrap-bg">
              {/* Login */}
              <div className="login-wrapper">
                <div className="loginbox">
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
                    <h1 className="fs-32 fw-bold topic">Sign up</h1>
                    <form onSubmit={handleSubmit} className="mb-3 pb-3">
                      <div className="mb-3 position-relative">
                        <label className="form-label">
                          Full Name<span className="text-danger ms-1">*</span>
                        </label>
                        <div className="position-relative">
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            value={fullName}
                            onChange={e => setFullName(e.target.value)}
                          />
                          <span>
                            <i className="isax isax-user input-icon text-gray-7 fs-14" />
                          </span>
                        </div>
                      </div>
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
                          New Password <span className="text-danger"> *</span>
                        </label>
                        <div className="position-relative" id="passwordInput">
                          <input
                            className="form-control pass-input"
                            type={eye ? "password" : "text"}
                            value={password}
                            onChange={handlePasswordChange}
                            required
                          />
                          <span
                            onClick={onEyeClick}
                            className={`toggle-passwords text-gray-7 fs-14 isax isax-eye-slash" ${
                              eye ? "isax-eye-slash" : "isax-eye"
                            }`}
                          />
                        </div>
                        <div
                          id="passwordStrength"
                          style={{ display: "flex" }}
                          className={`password-strength ${
                            strength === "poor"
                              ? "poor-active"
                              : strength === "weak"
                              ? "avg-active"
                              : strength === "strong"
                              ? "strong-active"
                              : strength === "heavy"
                              ? "heavy-active"
                              : ""
                          }`}
                        >
                          <span id="poor" className="active"></span>
                          <span id="weak" className="active"></span>
                          <span id="strong" className="active"></span>
                          <span id="heavy" className="active"></span>
                        </div>
                        <div id="passwordInfo">{messages()}</div>
                      </div>
                      <div className="mb-3 position-relative">
                        <label className="form-label">
                          Confirm Password{" "}
                          <span className="text-danger"> *</span>
                        </label>
                        <div className="position-relative">
                          <input
                            type={eyeConfirmPassword ? "password" : "text"}
                            className="pass-inputa form-control form-control-lg"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                          />
                          <span
                            className={`isax toggle-passworda ${
                              eyeConfirmPassword ? "isax-eye-slash" : "isax-eye"
                            } text-gray-7 fs-14`}
                            onClick={() =>
                              setEyeConfirmPassword((prev) => !prev)
                            }
                            style={{
                              cursor: "pointer",
                              position: "absolute",
                              right: "10px",
                              top: "50%",
                              transform: "translateY(-50%)",
                            }}
                          />
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-4">
                        <div className="remember-me d-flex align-items-center">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            defaultValue=""
                            id="flexCheckDefault"
                            required
                          />
                          <label
                            className="form-check-label mb-0 d-inline-flex remember-me fs-14"
                            htmlFor="flexCheckDefault"
                          >
                            I agree with{" "}
                            <Link to={route.termsConditions} className="link-2 mx-2">
                              Terms of Service
                            </Link>{" "}
                            and{" "}
                            <Link to={route.privacyPolicy} className="link-2 mx-2">
                              Privacy Policy
                            </Link>
                          </label>
                        </div>
                      </div>
                      {error && (
                        <div className="alert alert-danger" role="alert">
                          {error}
                        </div>
                      )}
                      {verificationSent && (
                        <div className="alert alert-success" role="alert">
                          {verificationSent}
                        </div>
                      )}
                      <div className="d-grid">
                        <button
                          className="btn btn-secondary btn-lg"
                          type="submit"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Signing up..." : (<><span>Sign Up</span> <i className="isax isax-arrow-right-3 ms-1" /></>)}
                        </button>
                      </div>
                      {/* Removed manual send verification button, now sent automatically after registration */}
                    </form>
                    <div className="d-flex align-items-center justify-content-center or fs-14 mb-3">
                      Or
                    </div>
                    <div className="d-flex align-items-center justify-content-center mb-3">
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
                        Microsoft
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
                      Already you have an account?
                      <Link to={route.login} className="link-2 ms-1">
                        {" "}
                        Login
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

export default Register;
