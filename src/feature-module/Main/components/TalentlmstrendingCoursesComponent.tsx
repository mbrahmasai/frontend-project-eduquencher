import React, { useEffect, useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { apiService } from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router';
import { all_routes } from '../../router/all_routes';
import TalentlmsViewDetailComponent from './TalentlmsViewDetailComponent';

type TalentlmstrendingCoursesProps = {
  categoriesname: string;
};

const TalentlmstrendingCoursesComponent: React.FC<TalentlmstrendingCoursesProps> = ({ categoriesname }) => {
  const [showAccessModal, setShowAccessModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const [categories, setcategories] = useState<any[]>([]);
  const { user, idToken, apiUser } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Fetch categories from API
  useEffect(() => {
    const fetchcategories = async () => {
      try {
        const res = await apiService.getLandingCategories(idToken || '');
        setcategories(res.data || []);
        console.log('Fetched categories:', res.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchcategories();
  }, [idToken]);


  // Fetch courses for all children IDs of the selected parent category
  useEffect(() => {
    const fetchCoursesForCategory = async () => {
      setLoading(true);
      setError('');
      try {
        const parent = categories.find(cat => cat.title?.toLowerCase() === categoriesname?.toLowerCase());
        let childrenIds: string[] = [];
        if (parent && Array.isArray(parent.children) && parent.children.length > 0) {
          childrenIds = parent.children.map((child: any) => child.id);
        } else if (parent) {
          childrenIds = [parent.id];
        }
        let allCourses: any[] = [];
        for (const catId of childrenIds) {
          const res = await apiService.getLandingCourses(idToken || '', { categoryId: catId });
          if (Array.isArray(res.data)) {
            allCourses = allCourses.concat(res.data);
          }
        }
        console.log('new fetch courses:', allCourses);
        setCourses(allCourses);
      } catch (err) {
        setError('Failed to load courses');
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    if (categoriesname && categories.length > 0) {
      fetchCoursesForCategory();
    }
  }, [idToken, categoriesname, categories]);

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
          responsive={[
            { breakpoint: 992, settings: { slidesToShow: 2 } }, 
            { breakpoint: 576, settings: { slidesToShow: 1 } }
          ]}
          dotsClass='slick-dots custom-slider-dots'
          className='custom-slider-arrows'
        >
          {courses.map((course, idx) => (
            <div key={idx} className="slick-slide-wrapper d-flex px-3">
              <div className="course-item course-item-three mx-0 flex-fill aos aos-init aos-animate" data-aos="fade-up">
                <div className="course-img">
                  <a href="#" onClick={(e) => { e.preventDefault(); setSelectedCourse(course); }}>
                    <img 
                      className="img-fluid" 
                      alt={course.title}
                      src={course.big_avatar && course.big_avatar.includes('unknown_small.png')
                        ? 'https://d3j0t7vrtr92dk.cloudfront.net/eduquencher/1755116203_fulllogo_transparent.png'
                        : course.big_avatar}
                        style={{
                        border: '2px solid #e0e0e0',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        borderRadius: '4px'
                      }}
                    />
                  </a>
                  <div className="price" 
                  style={{
                        border: '2px solid #e0e0e0',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        borderRadius: '4px'
                      }}>
                    <h3>${course.price || '0'}</h3>
                  </div>
                </div>
                <div className="course-content">
                  <h3 className="title">
                    <a href="#" onClick={(e) => { e.preventDefault(); setSelectedCourse(course); }}>
                      {course.title || 'Untitled'}
                    </a>
                  </h3>
                  <div className="course-info d-flex align-items-center">
                    <div className="course-lesson d-flex align-items-center">
                      <i className="fas fa-tag me-2"></i>
                      <p>{
                        (() => {
                          // Find category name by course.category_id
                          let catName = 'General';
                          for (const parent of categories) {
                            if (Array.isArray(parent.children)) {
                              const sub = parent.children.find((child: any) => child.id === course.category_id);
                              if (sub) {
                                catName = sub.title;
                                break;
                              }
                            }
                            if (parent.id === course.category_id) {
                              catName = parent.title;
                              break;
                            }
                          }
                          return catName;
                        })()
                      }</p>
                    </div>
                    <div className="course-time d-flex align-items-center ms-3">
                      <i className="fas fa-certificate me-2"></i>
                      <p>{course.certification ? 'Certified' : 'Non-Certified'}</p>
                    </div>
                  </div>
                  <p className="course-description mb-3">
                    {course.description
                      ? (() => {
                        const text = course.description.replace(/<[^>]+>/g, '').replace(/\r?\n/g, ' ');
                        return text.length > 100 ? text.slice(0, 100) + '...' : text || 'No description available';
                      })()
                      : 'No description available'
                    }
                  </p>
                  <div className="d-flex align-items-center justify-content-center">
                    <button 
                      className="btn bg-primary btn-xl d-inline-flex align-items-center" 
                      onClick={() => setSelectedCourse(course)}
                    >
                      <i className="fas fa-eye me-2"></i>View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <div className="alert alert-info">No courses found.</div>
      )}
      {selectedCourse && (
        <TalentlmsViewDetailComponent
          selectedCourse={selectedCourse}
          setSelectedCourse={setSelectedCourse}
          handleclick={handleclick}
        />
      )}
    </div>
  );
};
export default TalentlmstrendingCoursesComponent;