import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Slider, SliderSingleProps } from "antd";
import { all_routes } from "../../../router/all_routes";
import apiService from "../../../../services/api/api.service";
import { useAuth } from "../../../../context/AuthContext";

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

const InstructorGrid = () => {
  const formatter: NonNullable<SliderSingleProps["tooltip"]>["formatter"] = (
    value
  ) => `$${value}`;
  const { idToken } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [profiles, setProfiles] = useState<TutorProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedRange, setSelectedRange] = useState<[number, number] | null>(null);
  const [meta, setMeta] = useState({ page: 1, limit: 9, total: 0 });

  // Get URL params for subject filtering
  const params = new URLSearchParams(location.search);
  const selectedSubject = params.get('subject');

  // Filter completed profiles
  const completedProfiles = profiles.filter(
    (profile) => profile.questionnaire_status && profile.questionnaire_status.toLowerCase() === 'completed'
  );

  // Apply subject filter from URL params
  const subjectFilteredProfiles = selectedSubject
    ? completedProfiles.filter(profile =>
      Array.isArray(profile.extracted_info.subjects_to_teach) &&
      profile.extracted_info.subjects_to_teach.some(
        subject => subject.toLowerCase().includes(selectedSubject.toLowerCase())
      )
    )
    : completedProfiles;

  // Apply additional filters from dropdowns
  const filteredProfiles = subjectFilteredProfiles.filter(profile => {
    // Category filter
    if (selectedCategory && !profile.extracted_info.subjects_to_teach?.includes(selectedCategory)) {
      return false;
    }

    // Certification filter
    if (selectedInstructor) {
      const hasEducation = profile.extracted_info.education && profile.extracted_info.education !== '-' && profile.extracted_info.education.trim() !== '';
      const hasGraduation = profile.extracted_info.graduation && profile.extracted_info.graduation !== '-' && profile.extracted_info.graduation.trim() !== '';
      const isCertified = hasEducation || hasGraduation;
      
      if (selectedInstructor === 'certified' && !isCertified) {
        return false;
      }
      if (selectedInstructor === 'not-certified' && isCertified) {
        return false;
      }
    }

    // Price filter
    if (selectedPrice) {
      const rate = Number(profile.extracted_info.hourly_rate) || 0;
      console.log(`Price Filter - Rate: ${rate}, Selected: ${selectedPrice}`);
      
      if (selectedPrice === '$0-$40' && (rate < 0 || rate > 40)) {
        console.log(`Filtered out: Rate ${rate} not in $0-$40 range`);
        return false;
      }
      if (selectedPrice === '$40-$60' && (rate <= 40 || rate > 60)) {
        console.log(`Filtered out: Rate ${rate} not in $40-$60 range`);
        return false;
      }
      if (selectedPrice === '$60-$80' && (rate <= 60 || rate > 80)) {
        console.log(`Filtered out: Rate ${rate} not in $60-$80 range`);
        return false;
      }
      if (selectedPrice === '$80-above' && rate <= 80) {
        console.log(`Filtered out: Rate ${rate} not in $80+ range`);
        return false;
      }
      
      console.log(`Price filter passed for rate: ${rate}`);
    }

    // Level filter (based on ratings)
    if (selectedLevel) {
      const rating = Number(profile.extracted_info.reviews_experience);
      if (selectedLevel === '1-2' && (rating < 1 || rating >= 2)) return false;
      if (selectedLevel === '2-3' && (rating < 2 || rating >= 3)) return false;
      if (selectedLevel === '3-4' && (rating < 3 || rating >= 4)) return false;
      if (selectedLevel === '4-5' && (rating < 4 || rating > 5)) return false;
    }

    // Range filter
    if (selectedRange && selectedRange[0] !== selectedRange[1]) {
      const rate = Number(profile.extracted_info.hourly_rate) || 0;
      if (rate < selectedRange[0] || rate > selectedRange[1]) {
        return false;
      }
    }

    return true;
  });

  // Calculate paginated profiles
  const startIndex = (meta.page - 1) * meta.limit;
  const endIndex = startIndex + meta.limit;
  const paginatedProfiles = filteredProfiles.slice(startIndex, endIndex);

  // Update meta when filteredProfiles change
  useEffect(() => {
    setMeta(prev => ({ ...prev, total: filteredProfiles.length, page: 1 }));
  }, [filteredProfiles.length]);

  const handlePageChange = (newPage: number) => {
    setMeta(prev => ({ ...prev, page: newPage }));
  };

  const fetchQuestionnaireProfiles = useCallback(async () => {
    try {
      const res = await apiService.gettutorquestionnaireprofiles({ limit: 100 }); // Increase limit to get more profiles
      // Filter to show only completed questionnaire profiles
      const completedProfiles = (res.profiles || []).filter(
        (profile: TutorProfile) => profile.questionnaire_status && 
        (profile.questionnaire_status.toLowerCase() === 'completed' || profile.questionnaire_status === 'Completed')
      );
      console.log('InstructorGrid - Completed profiles:', completedProfiles.length);
      return completedProfiles;
    } catch (error) {
      console.error('Failed to fetch questionnaire profiles:', error);
      return [];
    }
  }, []);



  const fetchAllData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch only questionnaire profiles
      const questionnaireData = await fetchQuestionnaireProfiles();
      
      // Debug: Log hourly rates to understand the data
      console.log('Fetched profiles with hourly rates:', questionnaireData.map((p:any) => ({
        name: p.extracted_info.name,
        hourlyRate: p.extracted_info.hourly_rate,
        rateAsNumber: Number(p.extracted_info.hourly_rate) || 0
      })));
      
      setProfiles(questionnaireData);
      setMeta({ page: 1, limit: 9, total: questionnaireData.length });
    } catch (error) {
      console.error('Failed to fetch data:', error);
      setError('Failed to load tutor profiles');
    } finally {
      setLoading(false);
    }
  }, [fetchQuestionnaireProfiles]);

  useEffect(() => {
    if (idToken) {
      fetchAllData();
    }
  }, [idToken, fetchAllData]);
  return (
    <>
      <section className="course-content">
        <div className="container">
          {loading ? (
            <div className="text-center py-5">
              <span className="spinner-border" role="status" aria-hidden="true"></span>
              <span className="ms-2">Loading...</span>
            </div>
          ) : error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <div className="row align-items-baseline">
              <div className="col-lg-12">
                {/* Filter header and Clear link */}
                <div className="clear-filter mb-4 pb-lg-2 d-flex align-items-center justify-content-between">
                  <h5>
                    <i className="feather-filter me-2" />
                    Filters
                  </h5>
                  <Link to="#" className="clear-text"
                    onClick={e => {
                      e.preventDefault();
                      setSelectedCategory('');
                      setSelectedInstructor('');
                      setSelectedPrice('');
                      setSelectedLevel('');
                      // Reset range to null (will use dynamic min/max)
                      setSelectedRange(null);
                    }}
                  >
                    Clear
                  </Link>
                </div>

                {/* Filter controls */}
                <div className="d-flex flex-wrap align-items-center mb-4" style={{ gap: '1rem' }}>
                  {/* Categories Dropdown - based on all completed profiles */}
                  <div style={{ minWidth: 180, maxWidth: 180 }}>
                    <select className="form-select" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} style={{ width: '180px' }}>
                      <option value="">Select Subjects</option>
                      {Array.from(new Set(subjectFilteredProfiles.flatMap(p => p.extracted_info.subjects_to_teach || []))).map((subject, idx) => (
                        <option key={idx} value={subject} title={subject}>
                          {subject.length > 20 ? subject.substring(0, 20) + '...' : subject}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  {/* Certifications Dropdown - based on all completed profiles */}
                  <div style={{ minWidth: 180 }}>
                    <select className="form-select" value={selectedInstructor} onChange={e => setSelectedInstructor(e.target.value)}>
                      <option value="">Select Certifications</option>
                      {(() => {
                        const certified = subjectFilteredProfiles.filter(p => {
                          // Check if tutor has certifications (assuming it's indicated by education or graduation field)
                          const hasEducation = p.extracted_info.education && p.extracted_info.education !== '-' && p.extracted_info.education.trim() !== '';
                          const hasGraduation = p.extracted_info.graduation && p.extracted_info.graduation !== '-' && p.extracted_info.graduation.trim() !== '';
                          return hasEducation || hasGraduation;
                        }).length;
                        const notCertified = subjectFilteredProfiles.filter(p => {
                          const hasEducation = p.extracted_info.education && p.extracted_info.education !== '-' && p.extracted_info.education.trim() !== '';
                          const hasGraduation = p.extracted_info.graduation && p.extracted_info.graduation !== '-' && p.extracted_info.graduation.trim() !== '';
                          return !(hasEducation || hasGraduation);
                        }).length;
                        return [
                          <option key="certified" value="certified">Certified ({certified})</option>,
                          <option key="not-certified" value="not-certified">Not Certified ({notCertified})</option>
                        ];
                      })()}
                    </select>
                  </div>
                  
                  {/* Price Dropdown - based on all completed profiles */}
                  <div style={{ minWidth: 140, maxWidth: 140 }}>
                    <select className="form-select" value={selectedPrice} onChange={e => setSelectedPrice(e.target.value)} style={{ width: '140px' }}>
                      <option value="">Select Price</option>
                      {(() => {
                        const range0to40 = subjectFilteredProfiles.filter(p => {
                          const rate = Number(p.extracted_info.hourly_rate) || 0;
                          return rate >= 0 && rate <= 40;
                        }).length;
                        const range40to60 = subjectFilteredProfiles.filter(p => {
                          const rate = Number(p.extracted_info.hourly_rate) || 0;
                          return rate > 40 && rate <= 60;
                        }).length;
                        const range60to80 = subjectFilteredProfiles.filter(p => {
                          const rate = Number(p.extracted_info.hourly_rate) || 0;
                          return rate > 60 && rate <= 80;
                        }).length;
                        const range80above = subjectFilteredProfiles.filter(p => {
                          const rate = Number(p.extracted_info.hourly_rate) || 0;
                          return rate > 80;
                        }).length;
                        
                        console.log('Price Range Counts:', {
                          '$0-$40': range0to40,
                          '$40-$60': range40to60,
                          '$60-$80': range60to80,
                          '$80+': range80above,
                          totalProfiles: subjectFilteredProfiles.length
                        });
                        return [
                          <option key="0-40" value="$0-$40">$0-$40 ({range0to40})</option>,
                          <option key="40-60" value="$40-$60">$40-$60 ({range40to60})</option>,
                          <option key="60-80" value="$60-$80">$60-$80 ({range60to80})</option>,
                          <option key="80-above" value="$80-above">$80 and above ({range80above})</option>
                        ];
                      })()}
                    </select>
                  </div>
                  
                  {/* Level Dropdown - based on ratings */}
                  <div style={{ minWidth: 140, maxWidth: 140 }}>
                    <select className="form-select" value={selectedLevel} onChange={e => setSelectedLevel(e.target.value)} style={{ width: '140px' }}>
                      <option value="">Select Rating</option>
                      {(() => {
                        const oneToTwo = subjectFilteredProfiles.filter(p => {
                          const rating = Number(p.extracted_info.reviews_experience);
                          return rating >= 1 && rating < 2;
                        }).length;
                        const twoToThree = subjectFilteredProfiles.filter(p => {
                          const rating = Number(p.extracted_info.reviews_experience);
                          return rating >= 2 && rating < 3;
                        }).length;
                        const threeToFour = subjectFilteredProfiles.filter(p => {
                          const rating = Number(p.extracted_info.reviews_experience);
                          return rating >= 3 && rating < 4;
                        }).length;
                        const fourToFive = subjectFilteredProfiles.filter(p => {
                          const rating = Number(p.extracted_info.reviews_experience);
                          return rating >= 4 && rating <= 5;
                        }).length;
                        return [
                          <option key="1-2" value="1-2">1-2 Stars ({oneToTwo})</option>,
                          <option key="2-3" value="2-3">2-3 Stars ({twoToThree})</option>,
                          <option key="3-4" value="3-4">3-4 Stars ({threeToFour})</option>,
                          <option key="4-5" value="4-5">4-5 Stars ({fourToFive})</option>
                        ];
                      })()}
                    </select>
                  </div>
                  
                  {/* Range Slider - based on all completed profiles */}
                  <div style={{ minWidth: 180, maxWidth: 180 }}>
                    <label className="mb-1">Select Range</label>
                    {(() => {
                      const rates = subjectFilteredProfiles.map(p => Number(p.extracted_info.hourly_rate) || 0);
                      const validRates = rates.filter(r => !isNaN(r));
                      
                      if (validRates.length === 0) {
                        return <div className="text-muted small">No rate data available</div>;
                      }
                      
                      const minRate = Math.min(...validRates);
                      const maxRate = Math.max(...validRates);
                      
                      // Prevent infinite or invalid ranges
                      if (minRate === maxRate) {
                        return <div className="text-muted small">All tutors have same rate: ${minRate}</div>;
                      }
                      
                      const currentValue = selectedRange || [minRate, maxRate];
                      
                      return (
                        <Slider
                          range
                          tooltip={{ formatter }}
                          min={minRate}
                          max={maxRate}
                          value={currentValue}
                          onChange={val => setSelectedRange(val as [number, number])}
                          style={{ width: '140px' }}
                        />
                      );
                    })()}
                  </div>
                </div>

                {/* Questionnaire Profiles Section */}
                {filteredProfiles.length > 0 ? (
                  <div className="mb-5">
                    <h4 className="mb-3">Available Tutors ({filteredProfiles.length} total)</h4>
                    <div className="row g-4">
                      {paginatedProfiles.map((profile) => (
                        <div key={profile.user_id} className="col-12 col-sm-6 col-lg-4">
                          <div className="card h-100 shadow-sm" style={{ cursor: 'pointer' }}>
                            <img
                              src={profile.photo_url || '/assets/img/user/user.png'}
                              alt={profile.display_name}
                              className="card-img-top"
                              style={{ 
                                objectFit: profile.photo_url ? 'cover' : 'contain', 
                                height: '200px' 
                              }}
                            />
                            <div className="card-body d-flex flex-column">
                              <h5
                                className="mb-2 text-primary"
                                style={{ cursor: 'pointer', textDecoration: 'underline' }}
                                onClick={() => navigate(all_routes.tutorDetails?.replace(':id', profile.user_id) || '#')}
                              >
                                {profile.display_name || 'Anonymous'}
                              </h5>
                              <p className="mb-1"><b>Education:</b> {profile.extracted_info.education || '-'}</p>
                              <p className="mb-1"><b>Graduation:</b> {profile.extracted_info.graduation || '-'}</p>
                              <p className="mb-1"><b>Experience Years:</b> {profile.extracted_info.experience_years || '-'}</p>
                              <p className="mb-1"><b>Ratings:</b> {profile.extracted_info.reviews_experience || '-'}</p>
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
                  </div>
                ) : (
                  <div className="col-12 text-center">
                    <div className="alert alert-info">No tutor profiles found for this subject.</div>
                    <div className="btn btn-secondary mt-3 " onClick={() => navigate(all_routes.contactUs || '#')}>
                      Contact Us for more tutors
                    </div>
                  </div>
                )}

                {/* Pagination - only show if there are profiles */}
                {filteredProfiles.length > meta.limit && (
                  <div className="row align-items-center mt-4">
                    <div className="col-md-2">
                      <p className="pagination-text">
                        Page {meta.page} of {Math.ceil(meta.total / meta.limit) || 1}
                      </p>
                    </div>
                    <div className="col-md-10">
                      <ul className="pagination lms-page justify-content-center justify-content-md-end mt-2 mt-md-0">
                        <li className={`page-item prev ${meta.page === 1 ? "disabled" : ""}`}>
                          <Link 
                            className="page-link" 
                            to="#" 
                            tabIndex={-1}
                            onClick={(e) => {
                              e.preventDefault();
                              if (meta.page > 1) handlePageChange(meta.page - 1);
                            }}
                          >
                            <i className="fas fa-angle-left" />
                          </Link>
                        </li>
                        {Array.from({ length: Math.ceil(meta.total / meta.limit) || 1 }, (_, i) => (
                          <li key={i} className={`page-item ${meta.page === i + 1 ? "active" : ""}`}>
                            <Link 
                              className="page-link" 
                              to="#"
                              onClick={(e) => {
                                e.preventDefault();
                                handlePageChange(i + 1);
                              }}
                            >
                              {i + 1}
                            </Link>
                          </li>
                        ))}
                        <li className={`page-item next ${meta.page === Math.ceil(meta.total / meta.limit) ? "disabled" : ""}`}>
                          <Link 
                            className="page-link" 
                            to="#"
                            onClick={(e) => {
                              e.preventDefault();
                              if (meta.page < Math.ceil(meta.total / meta.limit)) handlePageChange(meta.page + 1);
                            }}
                          >
                            <i className="fas fa-angle-right" />
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default InstructorGrid;
