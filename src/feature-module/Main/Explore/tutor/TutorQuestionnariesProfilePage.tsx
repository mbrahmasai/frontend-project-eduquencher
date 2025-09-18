import React, { useEffect, useState } from 'react';
import { apiService } from '../../../../services/api/api.service';
import { useNavigate, useLocation } from 'react-router-dom';
import { all_routes } from '../../../router/all_routes';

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

const TutorQuestionnaireProfilesPages: React.FC<TutorQuestionnaireProfilesProps> = ({ title = "Tutor Profiles" }) => {
  const [profiles, setProfiles] = useState<TutorProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchProfiles = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await apiService.gettutorquestionnaireprofiles();
        setProfiles(res.profiles || []);
      } catch (err) {
        setError('Failed to load tutor profiles');
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

  const params = new URLSearchParams(location.search);
  const selectedSubject = params.get('subject');

  const completedProfiles = profiles.filter(
    (profile) => profile.questionnaire_status && profile.questionnaire_status.toLowerCase() === 'completed'
  );

  const filteredProfiles = selectedSubject
    ? completedProfiles.filter(profile =>
      Array.isArray(profile.extracted_info.subjects_to_teach) &&
      profile.extracted_info.subjects_to_teach.some(
        subject => subject.toLowerCase().includes(selectedSubject.toLowerCase())
      )
    )
    : completedProfiles;

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center">{title}</h2>
      {loading ? (
        <div className="text-center py-5">
          <span className="spinner-border" role="status" aria-hidden="true"></span>
          <span className="ms-2">Loading...</span>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        filteredProfiles.length > 0 ? (
          <div className="row g-4">
            {filteredProfiles.map((profile) => (
              <div key={profile.user_id} className="col-12 col-sm-6 col-lg-4">
                <div
                  className="card h-100 shadow-sm"
                  style={{ height: 'clamp(240px, 38vh, 400px)', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
                  title="View Details"
                >
                  <img
                    src={profile.photo_url || '/assets/img/user/user.png'}
                    alt={profile.display_name}
                    className="card-img-top"
                    style={{ objectFit: 'contain', maxHeight: '22vh' }}
                  />
                  <div className="card-body d-flex flex-column" style={{ flex: 1 }}>
                    <h5
                      className="mb-2 text-primary"
                      style={{ cursor: 'pointer', textDecoration: 'underline' }}
                      onClick={() => navigate(all_routes.tutorDetails.replace(':id', profile.user_id))}
                    >
                      {profile.display_name || 'Anonymous'}
                    </h5>
                    <p className="mb-1"><b>Education:</b> {profile.extracted_info.education || '-'}</p>
                    <p className="mb-1"><b>Graduation:</b> {profile.extracted_info.graduation || '-'}</p>
                    <p className="mb-1"><b>Experience Years:</b> {profile.extracted_info.experience_years || '-'}</p>
                    <p className="mb-1"><b>Reviews:</b> {profile.extracted_info.reviews_experience || '-'}</p>
                    {/* <p className="mb-1"><b>Subjects to Teach:</b> {profile.extracted_info.subjects_to_teach?.join(', ') || '-'}</p> */}
                      <p className="mb-1">
                          <b>Subjects to Teach:</b>{" "}
                          {profile.extracted_info.subjects_to_teach?.length
                            ? profile.extracted_info.subjects_to_teach.join(", ").length > 40
                              ? profile.extracted_info.subjects_to_teach.join(", ").substring(0, 40) + "... (more)"
                              : profile.extracted_info.subjects_to_teach.join(", ")
                            : "-"}
                        </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="alert alert-info">No tutor profiles found for this subject.</div>
            <div className="btn btn-secondary mt-3" onClick={() => navigate(all_routes.contactUs)}>
              Contact US for more tutors
            </div>
          </>
        )
      )}
    </div>
  );
};

export default TutorQuestionnaireProfilesPages;
