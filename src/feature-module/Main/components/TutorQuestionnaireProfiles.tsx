import React, { useEffect, useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { apiService } from '../../../services/api/api.service';
import { useNavigate } from 'react-router-dom';
import { all_routes } from '../../router/all_routes';

interface TutorQuestionnaireProfilesProps {
  title?: string;
}
interface TutorProfile {
  user_id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  display_name: string;
  photo_url: string;
  user_created_at: string;
  user_questionnaire_id: string;
  started_at: string;
  completed_at: string;
  questionnaire_status: string;
  template_id: string;
  template_name: string;
  template_type: string;
  subscription_plan_id: string;
  total_questions_answered: string;
  questions_with_answers: string;
  completion_percentage: string;
  last_activity: string;
  extracted_info: {
    education: string;
    graduation: string;
    experience_years: string | null;
    hourly_rate: string | null;
    reviews_experience: string;
    subjects_to_teach: string[];
  };
}



const TutorQuestionnaireProfiles: React.FC<TutorQuestionnaireProfilesProps> = ({ title = "Tutor Questionnaire Profiles" }) => {
  const [profiles, setProfiles] = useState<TutorProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfiles = async () => {
      setLoading(true);
      setError('');
      try {
        // Fetch all profiles without pagination limit to get completed ones
        const res = await apiService.gettutorquestionnaireprofiles({ limit: 100 }); // Increase limit to get more profiles
        console.log('TutorQuestionnaireProfiles - Fetched profiles:', res.profiles);
        console.log('TutorQuestionnaireProfiles - All questionnaire statuses:', res.profiles?.map((p:any) => p.questionnaire_status));
        
        // Filter to show only completed questionnaire profiles
        const completedProfiles = (res.profiles || []).filter(
          (profile :any) => {
            const isCompleted = profile.questionnaire_status && 
            (profile.questionnaire_status.toLowerCase() === 'completed' || profile.questionnaire_status === 'Completed');
            console.log(`Profile ${profile.email}: status="${profile.questionnaire_status}", isCompleted=${isCompleted}`);
            return isCompleted;
          }
        );
        
        console.log('TutorQuestionnaireProfiles - Completed profiles count:', completedProfiles.length);
        setProfiles(completedProfiles);
      } catch (err) {
        setError('Failed to load tutor profiles');
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

 

  const sliderSettings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3, arrows: true, centerMode: true, centerPadding: '10px' } },
      { breakpoint: 768, settings: { slidesToShow: 2, arrows: true, centerMode: true, centerPadding: '10px' } },
      { breakpoint: 576, settings: { slidesToShow: 1, arrows: true, centerMode: true, centerPadding: '10px' } }
    ]
  };

  return (
    <div className="feature-instructors">
      <div className="section-header text-center aos aos-init aos-animate" data-aos="fade-up">
        <h2>{title}</h2>
      </div>
      {loading ? (
        <div className="text-center py-5">
          <span className="spinner-border" role="status" aria-hidden="true"></span>
          <span className="ms-2">Loading...</span>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        profiles.length > 0 ? (
          <div className="instructors-course aos aos-init aos-animate" data-aos="fade-up">
            <Slider 
              {...sliderSettings}
              className="custom-slider-arrows"
              dotsClass="slick-dots custom-slider-dots"
            >
              {profiles.map((profile) => {
                return (
                  <div key={profile.user_id}>
                    <div className="instructor-item instructor-item-two">
                      <div className="instructors-img">
                        <a 
                          href="#" 
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(all_routes.tutorDetails.replace(':id', profile.user_id));
                          }}
                        >
                          <img 
                            className="img-fluid" 
                            alt={profile.display_name}
                            src={profile.photo_url || 'assets/img/user/user.png'}
                          />
                        </a>
                        <div className="position-absolute start-0 top-0 d-flex align-items-start w-100 z-index-2 p-3">
                          <span className="verify">
                            <i className="isax isax-verify5"></i>
                          </span>
                          <span className="course-count ms-auto">
                            {profile.extracted_info.subjects_to_teach?.length || 0} Subjects
                          </span>
                        </div>
                      </div>
                      <div className="instructor-content">
                        <h3 className="title">
                          <a 
                            href="#" 
                            onClick={(e) => {
                              e.preventDefault();
                              navigate(all_routes.tutorDetails.replace(':id', profile.user_id));
                            }}
                          >
                            {profile.display_name || 'Anonymous'}
                          </a>
                        </h3>
                        <span className="designation">
                          {profile.extracted_info.education || 'Educator'}
                        </span>
                        
                        {/* Education & Graduation */}
                        <div className="course-info d-flex align-items-center mb-2">
                          <div className="course-lesson d-flex align-items-center">
                            <i className="fas fa-graduation-cap me-2 text-primary"></i>
                            <p className="mb-0 small">
                              {profile.extracted_info.graduation 
                                ? (profile.extracted_info.graduation.length > 20 
                                    ? profile.extracted_info.graduation.substring(0, 20) + "..." 
                                    : profile.extracted_info.graduation)
                                : 'Graduate'
                              }
                            </p>
                          </div>
                        </div>

                        {/* Experience & Rating */}
                        <div className="course-info d-flex align-items-center mb-2">
                          <div className="course-lesson d-flex align-items-center me-3">
                            <i className="fas fa-clock me-2 text-success"></i>
                            <p className="mb-0 small">{profile.extracted_info.experience_years || '0'} Years</p>
                          </div>
                          <div className="course-time d-flex align-items-center">
                            <i className="fas fa-star me-2 text-warning"></i>
                            <p className="mb-0 small">{profile.extracted_info.reviews_experience || 'New'}</p>
                          </div>
                        </div>

                        {/* Subjects */}
                        <div className="student-count">
                          <i className="isax isax-book me-2 text-info"></i>
                          <span className="small">
                            {profile.extracted_info.subjects_to_teach?.length
                              ? profile.extracted_info.subjects_to_teach.slice(0, 2).join(", ") +
                                (profile.extracted_info.subjects_to_teach.length > 2 ? ` +${profile.extracted_info.subjects_to_teach.length - 2} more` : "")
                              : "General Subjects"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Slider>
          </div>
        ) : (
          <div className="alert alert-info">No tutor profiles found.</div>
        )
      )}
    </div>
  );
};

export default TutorQuestionnaireProfiles;
