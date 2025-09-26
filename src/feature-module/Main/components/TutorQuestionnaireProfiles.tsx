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

const CARD_HEIGHT = 430;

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
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    centerMode: true,
    swipeToSlide: true,
    focusOnSelect: true,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2, centerMode: false } },
      { breakpoint: 576, settings: { slidesToShow: 1, centerMode: false } }
    ]
  };

  const sliderArrowStyle = `
    .custom-slider-arrows .slick-prev {
      left: -40px !important;
      z-index: 2;
    }
    .custom-slider-arrows .slick-next {
      right: -40px !important;
      z-index: 2;
    }
  `;

  return (
    <div className="container py-4">
      <style>{sliderArrowStyle}</style>
      <h2 className="mb-4 text-center">{title}</h2>
      {loading ? (
        <div className="text-center py-5">
          <span className="spinner-border" role="status" aria-hidden="true"></span>
          <span className="ms-2">Loading...</span>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        profiles.length > 0 ? (
          <div style={{ padding: '0 10px' }}>
            <Slider {...sliderSettings} className="custom-slider-arrows">
              {profiles.map((profile) => {
                return (
                  <div key={profile.user_id} className="p-2" style={{ display: 'flex', justifyContent: 'center' }}>
                    <div
                      className="card h-100 shadow-sm"
                      style={{
                        minHeight: CARD_HEIGHT,
                        maxHeight: CARD_HEIGHT,
                        height: CARD_HEIGHT,
                        width: '100%',
                        maxWidth: 400,
                        margin: '0 auto',
                        display: 'flex',
                        flexDirection: 'column',
                        cursor: 'pointer'
                      }}
                      onClick={() => navigate(all_routes.tutorDetails.replace(':id', profile.user_id))}
                      title="View Details"
                    >
                      <img
                        src={profile.photo_url || '/assets/img/user/user.png'}
                        alt={profile.display_name || 'Tutor Profile'}
                        className="card-img-top"
                        style={{ objectFit: 'contain', height: 180 }}
                      />
                      <div className="card-body d-flex flex-column flex-grow-1 justify-content-between">
                        <h5 className="mb-2 text-primary" style={{ cursor: 'pointer', textDecoration: 'underline' }}>
                          {profile.display_name || 'Anonymous'}
                        </h5>

                        <p className="mb-1">
                          <b>Education:</b>{" "}
                          {profile.extracted_info.education
                            ? profile.extracted_info.education.length > 40
                              ? profile.extracted_info.education.substring(0, 40) + "... (more)"
                              : profile.extracted_info.education
                            : "-"}
                        </p>
                        <p className="mb-1">
                          <b>Graduation:</b>{" "}
                          {profile.extracted_info.graduation
                            ? profile.extracted_info.graduation.length > 30
                              ? profile.extracted_info.graduation.substring(0, 30) + "... (more)"
                              : profile.extracted_info.graduation
                            : "-"}
                        </p>
                        <p className="mb-1"><b>Experience Years:</b> {profile.extracted_info.experience_years || '-'}</p>
                        <p className="mb-1"><b>Ratings:</b> {profile.extracted_info.reviews_experience || '-'}</p>
                        <p className="mb-1">
                          <b>Subjects to Teach:</b>{" "}
                          {profile.extracted_info.subjects_to_teach?.length
                            ? profile.extracted_info.subjects_to_teach.join(", ").length > 30
                              ? profile.extracted_info.subjects_to_teach.join(", ").substring(0, 30) + "... (more)"
                              : profile.extracted_info.subjects_to_teach.join(", ")
                            : "-"}
                        </p>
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
