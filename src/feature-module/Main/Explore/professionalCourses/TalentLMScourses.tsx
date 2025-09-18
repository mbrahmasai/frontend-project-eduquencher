
import React, { useEffect, useState } from 'react';
import { apiService } from '../../../../services/api/api.service';
import { useAuth } from '../../../../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { all_routes } from '../../../router/all_routes';

const TalentlmsCourses: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const [showAccessModal, setShowAccessModal] = useState(false);
  const { user, apiUser, idToken } = useAuth();
  // const { idToken } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState<any[]>([]);
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const categoryId = searchParams.get('categoryId') || undefined;
  console.log('Category ID:', categoryId);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await apiService.getLandingCategories(idToken || '');
        setCategories(res.data || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, [idToken]);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError('');
      try {
        let res;
        if (categoryId) {
          res = await apiService.getLandingCourses(idToken || '', { categoryId: categoryId });
        } else {
          res = await apiService.getLandingCourses(idToken || '');
        }
        console.log("Landing Courses Response:", res);
        setCourses(res.data || []);
      } catch (err) {
        setError('Failed to load courses');
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [idToken, categoryId]);

  const handleclick = () => {
    if ((apiUser) && selectedCourse) {
      console.log('User:', apiUser?.data.subscription_plans);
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
                <p>You need to buy a professional subscription to access these courses.</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-primary" onClick={() => { setShowAccessModal(false); navigate(all_routes.pricingPlan); }}>View Subscription Plans</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAccessModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
      <h2 className="mb-4">Professional Courses
        {(() => {
          if (categoryId && categories.length > 0) {
            let catName = '';
            for (const parent of categories) {
              if (Array.isArray(parent.children)) {
                const sub = parent.children.find((child: any) => child.id === categoryId);
                if (sub) {
                  catName = sub.title;
                  break;
                }
              }
              if (parent.id === categoryId) {
                catName = parent.title;
                break;
              }
            }
            if (catName) {
              return <span className="ms-2 text-primary" style={{ fontSize: '1.2rem', fontWeight: 'normal' }}>({catName})</span>;
            }
          }
          return null;
        })()}
      </h2>
      {loading ? (
        <div className="text-center py-5">
          <span className="spinner-border" role="status" aria-hidden="true"></span>
          <span className="ms-2">Loading...</span>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <div className="row g-3">
          {courses.length > 0 ? courses.map((course, idx) => (
            <div key={idx} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={course.big_avatar && course.big_avatar.includes('unknown_small.png')
                    ? 'https://d3j0t7vrtr92dk.cloudfront.net/eduquencher/1755116203_fulllogo_transparent.png'
                    : course.big_avatar}
                  alt={course.title}
                  className="card-img-top"
                  style={{ objectFit: 'contain' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="mb-2">{course.title || 'Untitled'}</h5>
                  {/* <p className="mb-1"><b>Category:</b> {course.category || '-'}</p> */}
                  <p className="mb-1"><b>Price:</b>${course.price || '-'}</p>
                  <p className="mb-1"><b>Certification:</b> {course.certification ? 'Yes' : 'No'}</p>

                  <p className="mb-1"><b>Description:</b> {
                    course.description
                      ? (() => {
                        // Remove HTML tags for preview
                        const text = course.description.replace(/<[^>]+>/g, '').replace(/\r?\n/g, ' ');
                        return text.length > 80 ? text.slice(0, 80) + '...' : text || '-';
                      })()
                      : '-'
                  }</p>
                  <button className="btn btn-secondary mt-auto" onClick={() => setSelectedCourse(course)}>View Details</button>
                </div>
              </div>
            </div>
          )) : (
            <div className="col-12">
              <div className="alert alert-info">No courses found.</div>
            </div>
          )}
        </div>
      )}
      {/* Modal for full details */}
      {selectedCourse && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header flex-column align-items-start">
                {selectedCourse.big_avatar ? (
                  // <img
                  //   src={selectedCourse.big_avatar}
                  //   alt={selectedCourse.title}
                  //   style={{ width: '100%', objectFit: 'cover', borderRadius: 8, marginBottom: 12 }}
                  // />
                   <img
                  src={selectedCourse.big_avatar && selectedCourse.big_avatar.includes('unknown_small.png')
                    ? 'https://d3j0t7vrtr92dk.cloudfront.net/eduquencher/1755116203_fulllogo_transparent.png'
                    : selectedCourse.big_avatar}
                  alt={selectedCourse.title}
                  className="card-img-top"
                  style={{ objectFit: 'contain' }}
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

export default TalentlmsCourses;
