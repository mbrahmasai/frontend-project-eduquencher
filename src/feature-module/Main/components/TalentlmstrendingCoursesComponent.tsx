import React, { useEffect, useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { apiService } from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router';
import { all_routes } from '../../router/all_routes';

const TalentlmstrendingCoursesComponent: React.FC = () => {
  const [showAccessModal, setShowAccessModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const { user, idToken, apiUser } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await apiService.getLandingCourses(idToken || '', { categoryId: 'f3cc3ceb-67b4-4f62-9896-8c88e5e14229' });
        console.log('Fetched courses:', res.data);
        setCourses(res.data || []);
      } catch (err) {
        setError('Failed to load courses');
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [idToken]);

  const handleclick = () => {
    if ((apiUser) && selectedCourse) {
      // Check for active professional subscription
        const hasProfessional = Array.isArray(apiUser?.data.subscription_plans)
          ? apiUser.data.subscription_plans.some(
              (plan: { name: string; is_active: boolean }) => plan.name === "Professional" && plan.is_active === true
            )
          : false;
      console.log('has professional:', hasProfessional);
      if (hasProfessional) {
        window.open(`https://eduquencher.talentlms.com/index`, '_blank');
      } else {
        setSelectedCourse(null);
        setShowAccessModal(true);
      }
    } else {
      setSelectedCourse(null);
      setShowAccessModal(true);
        // navigate(all_routes.login);
    }
  };

  return (
    <div className="container py-4">
      {/* Access Modal for non-professional users */}
      {showAccessModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger">Access Restricted</h5>
                <button type="button" className="btn-close" onClick={() => setShowAccessModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>You need to buy a <b>Professional Subscription</b> to access these courses.</p>
              </div>
              <div className="modal-footer gap-4">
                <button type="button" className="btn bg-primary" onClick={() => { setShowAccessModal(false); navigate(all_routes.pricingPlan); }}>View Subscription Plans</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAccessModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
      <h2 className="mb-4 text-center bottom-border-2">Trending Courses</h2>
      {loading ? (
        <div className="text-center py-5">
          <span className="spinner-border" role="status" aria-hidden="true"></span>
          <span className="ms-2">Loading...</span>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : courses.length > 0 ? (
        <Slider
          dots={true}
          infinite={false}
          speed={500}
          slidesToShow={3}
          slidesToScroll={1}
          responsive={[{ breakpoint: 992, settings: { slidesToShow: 2 } }, { breakpoint: 576, settings: { slidesToShow: 1 } }]}
          dotsClass='slick-dots custom-slider-dots'
          className='custom-slider-arrows'
        >
          {courses.map((course, idx) => (
            <div key={idx}>
            <div className="card h-100 shadow-sm">
              <img
                src={course.big_avatar}
                alt={course.title}
                className="card-img-top"
                style={{ objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="mb-2">{course.title || 'Untitled'}</h5>
                {/* <p className="mb-1"><b>Category:</b> {course.category || course.category_id || '-'}</p> */}
                {/* <p className="mb-1"><b>Level:</b> {course.level || '-'}</p> */}
                <p className="mb-1"><b>Price:</b> ${course.price || '-'}</p>
                <p className="mb-1"><b>Certification:</b> {course.certification ? 'Yes' : 'No'}</p>
                {/* <p className="mb-1"><b>Duration:</b> {course.certification_duration || '-'}</p> */}
                {/* <p className="mb-1"><b>Code:</b> {course.code || '-'}</p> */}
                {/* <p className="mb-1"><b>Provider:</b> {course.lms_provider || '-'}</p> */}
                <p className="mb-1"><b>Description:</b> {
                  course.description
                    ? (() => {
                        const text = course.description.replace(/<[^>]+>/g, '').replace(/\r?\n/g, ' ');
                        return text.length > 80 ? text.slice(0, 80) + '...' : text || '-';
                      })()
                    : '-'
                }</p>
                <button className="btn btn-secondary mt-auto" onClick={() => setSelectedCourse(course)}>View Details</button>
              </div>
            </div>
            </div>
          ))}
        </Slider>
      ) : (
        <div className="alert alert-info">No courses found.</div>
      )}
      {/* Modal for full details */}
        {selectedCourse && (
          <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header flex-column align-items-start">
                  {selectedCourse.thumbnail_url || selectedCourse.big_avatar ? (
                    <img
                      src={selectedCourse.big_avatar}
                      alt={selectedCourse.title}
                      style={{ width: '100%',  objectFit: 'cover', borderRadius: 8, marginBottom: 12 }}
                    />
                  ) : null}
                  <h5 className="modal-title">{selectedCourse.title || 'Course Details'}</h5>
                  <button type="button" className="btn-close position-absolute end-0 top-0 m-3" onClick={() => setSelectedCourse(null)}></button>
                </div>
                <div className="modal-body">
                  {/* <p><b>Category:</b> {selectedCourse.category || '-'}</p> */}
                  {/* <p><b>Level:</b> {selectedCourse.level || '-'}</p> */}
                  <p><b>Price:</b> {selectedCourse.price || '-'}</p>

                  <div><b>Description:</b> {selectedCourse.description ? <span dangerouslySetInnerHTML={{ __html: selectedCourse.description }} /> : '-'}</div>
                  {/* Add more fields as needed */}
                </div>
              <div className="modal-footer">
                  <button type="button" className="btn bg-secondary text-white" onClick={() => handleclick()}>Go to course</button>
                </div>
              </div>
            </div>
          </div>
        )}
    </div>
  );
};
export default TalentlmstrendingCoursesComponent;