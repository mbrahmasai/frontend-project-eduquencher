import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { all_routes } from "../../router/all_routes";
import { useAuth } from '../../../context/AuthContext';
import ImageWithBasePath from "../../../core/common/imageWithBasePath";
import Slider from "react-slick";
import { Image } from "react-bootstrap";

const ForgortPassword = () => {
  const route = all_routes;
  const navigate = useNavigate();
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!email) {
      setError("Please enter your email.");
      return;
    }
    setIsSubmitting(true);
    try {
      await forgotPassword(email);
      setSuccess("Password reset email sent! Please check your inbox.");
      // Optionally navigate to set password page
      // navigate(route.setpassowrd);
    } catch (err: any) {
      setError(err?.message || "Failed to send reset email. Try again.");
    } finally {
      setIsSubmitting(false);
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

  return (
    <>
      {/* Main Wrapper */}
      <div className="main-wrapper">
        <div className="login-content">
          <div className="row">
            {/* Login Banner - exactly same desktop markup, unchanged */}
            <div className="col-md-6 d-none d-lg-flex">
              <div className="login-carousel">
                <div className="login-carousel-section mb-3">
                  <div
                    className="login-banner position-relative"
                    style={{
                      width: '50vw',
                      maxWidth: '50vw',
                      height: '100vh',
                      margin: 0,
                      overflow: 'hidden'
                    }}
                  >
                    <img
                      src="assets/img/auth/auth-1.png"
                      alt="Logo"
                      className="border-rounded login-banner-image"
                      style={{
                        width: '70%',
                        maxWidth: '100vw',
                        objectFit: 'contain',
                        zIndex: 1
                      }}
                    />
                    <div
                      className="login-banner-text position-absolute text-center"
                      style={{
                        top: '10%',
                        left: 0,
                        width: '100%',
                        height: '100%',
                        zIndex: 2,
                        color: '#fff',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                      }}
                    >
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


            {/* Login Column - desktop classes preserved; responsive helpers added for mobile */}
            <div className="col-md-6 login-wrap-bg">
              {/* Make the form centered & vertically aligned on small screens; desktop layout stays same */}
              <div
                className="login-wrapper d-flex align-items-center justify-content-center"
                style={{ minHeight: '100vh' }}
              >
                <div
                  className="loginbox w-100"
                  style={{ maxWidth: 520, padding: 20 }}
                >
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

                    <div className="topic">
                      <h1 className="fs-32 fw-bold mb-3">Forgot Password</h1>
                      <p className="fs-14 fw-normal mb-0">
                        Enter your email to reset your password.
                      </p>
                    </div>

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

                      {error && (
                        <div className="alert alert-danger" role="alert">
                          {error}
                        </div>
                      )}
                      {success && (
                        <div className="alert alert-success" role="alert">
                          {success}
                        </div>
                      )}

                      <div className="d-grid">
                        <button
                          className="btn btn-secondary btn-lg"
                          type="submit"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            "Submitting..."
                          ) : (
                            <>
                              <span>Submit</span>{" "}
                              <i className="isax isax-arrow-right-3 ms-1" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>

                    <p className="fs-14 fw-normal d-flex align-items-center justify-content-center">
                      Remember Password?
                      <Link to={route.login} className="link-2 ms-1">
                        {" "}
                        Sign In
                      </Link>
                    </p>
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

export default ForgortPassword;
