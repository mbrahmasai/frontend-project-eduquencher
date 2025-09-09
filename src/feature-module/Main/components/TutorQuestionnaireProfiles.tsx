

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
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState<number | null>(null);
  const limit = 20; // You can adjust this page size
  const navigate = useNavigate();

    // You can adjust these params as needed, e.g. from props, state, or UI controls
    const params = {
      status: 'completed',
      limit: String(limit),
      offset: String(offset),
      // template_type: 'tutor',
    };

    const fetchProfiles = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await apiService.gettutorquestionnaireprofiles(params);
        setProfiles(res.profiles || []);
        if (typeof res.total === 'number') setTotal(res.total);
      } catch (err) {
        setError('Failed to load tutor profiles');
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      fetchProfiles();
    }, [offset]);

    
  const sliderArrowStyle = `
    .custom-slider-arrows .slick-prev {
      left: -60px !important;
      z-index: 2;
    }
    .custom-slider-arrows .slick-next {
      right: -60px !important;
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
          <>
            <div style={{ padding: 100}}>
              <Slider
                dots={true}
                infinite={true}
                speed={500}
                slidesToShow={3}
                slidesToScroll={1}
                responsive={[
                  { breakpoint: 992, settings: { slidesToShow: 2 } },
                  { breakpoint: 576, settings: { slidesToShow: 1 } }
                ]}
                dotsClass='slick-dots custom-slider-dots'
                className='custom-slider-arrows'
                arrows={true}
                centerMode={true}
              >
                {profiles.map((profile) => (
                  <div key={profile.user_id}>
                    <div
                      className="card h-100 shadow-sm"
                      style={{ minHeight: 370, display: 'flex', flexDirection: 'column', maxHeight: 450, cursor: 'pointer' }}
                      onClick={() => navigate(all_routes.tutorDetails.replace(':id', profile.user_id))}
                      title="View Details"
                    >
                      <img
                        src={profile.photo_url || 'assets/img/user/user.png'}
                        alt={profile.display_name}
                        className="card-img-top"
                        style={{ objectFit: 'contain', maxHeight: 180 }}
                      />
                      <div className="card-body d-flex flex-column" style={{ flex: 1 }}>
                        <h5 className="mb-2">{profile.display_name || 'Anonymous'}</h5>
                        <p className="mb-1"><b>Education:</b> {profile.extracted_info.education || '-'}</p>
                        <p className="mb-1"><b>Graduation:</b> {profile.extracted_info.graduation || '-'}</p>
                        <p className="mb-1"><b>Experience Years:</b> {profile.extracted_info.experience_years || '-'}</p>
                        <p className="mb-1"><b>Reviews Experience:</b> {profile.extracted_info.reviews_experience || '-'}</p>
                        <p className="mb-1"><b>Subjects to Teach:</b> {profile.extracted_info.subjects_to_teach?.join(', ') || '-'}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
            {/* <div className="d-flex justify-content-center align-items-center mt-4 gap-3">
              <button className="btn btn-outline-primary" disabled={offset === 0} onClick={() => setOffset(Math.max(0, offset - limit))}>
                Previous
              </button>
              <span>
                Page {Math.floor(offset / limit) + 1}
                {total ? ` / ${Math.ceil(total / limit)}` : ''}
              </span>
              <button
                className="btn btn-outline-primary"
                disabled={profiles.length < limit || (total !== null && offset + limit >= total)}
                onClick={() => setOffset(offset + limit)}
              >
                Next
              </button>
            </div> */}
          </>
        ) : (
          <div className="alert alert-info">No tutor profiles found.</div>
        )
      )}
    </div>
  );

};

export default TutorQuestionnaireProfiles;
