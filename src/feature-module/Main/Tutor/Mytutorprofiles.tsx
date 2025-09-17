import React, { useEffect, useState } from 'react';
import apiService from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { Button, Modal, Input, message, Spin } from 'antd';
import { useNavigate } from 'react-router-dom';
import { all_routes } from '../../router/all_routes';

interface TutorProfile {
  id: string;
  user_id: string;
  title: string;
  specialization: string[];
  experience_years: number;
  education: string[];
  certifications: string[];
  hourly_rate: string;
  currency: string;
  bio: string;
  timezone: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
  image?: string; // Added image property
  teachingPhilosophy?: string;
  languages?: string[];

  // Add other fields as needed
}

const MyTutorProfiles: React.FC = () => {
  const { idToken } = useAuth();
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState<TutorProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingProfile, setEditingProfile] = useState<TutorProfile | null>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editForm, setEditForm] = useState<Partial<TutorProfile>>({});

  const accessToken = idToken || '';

  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const data = await apiService.getAllMyTutorProfiles(accessToken);
      setProfiles(data?.data || []);
    } catch (err) {
      message.error('Failed to fetch tutor profiles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
    // eslint-disable-next-line
  }, []);

  const handleEdit = (profile: TutorProfile) => {
    setEditingProfile(profile);
    setEditForm(profile);
    setEditModalVisible(true);
  };

  const handleEditChange = (field: keyof TutorProfile, value: any) => {
    // Handle fields that should be arrays (comma separated input)
    if (field === 'specialization' || field === 'education' || field === 'certifications' || field === 'languages') {
      if (typeof value === 'string') {
        setEditForm(prev => ({
          ...prev,
          [field]: value.split(',').map((s: string) => s.trim()).filter(Boolean),
        }));
        return;
      }
    }
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  const handleEditSubmit = async () => {
    if (!editingProfile) return;
    setLoading(true);
    try {
      await apiService.updateTutorProfile(editForm, accessToken);
      message.success('Profile updated');
      setEditModalVisible(false);
      fetchProfiles();
    } catch (err) {
      message.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (profileId: string) => {
    Modal.confirm({
      title: 'Delete Profile',
      content: 'Are you sure you want to delete this profile?',
      onOk: async () => {
        setLoading(true);
        try {
          await apiService.deleteTutorProfile(profileId, accessToken);
          message.success('Profile deleted');
          fetchProfiles();
        } catch (err) {
          message.error('Failed to delete profile');
        } finally {
          setLoading(false);
        }
      },
    });
  };

  return (
    <section className="course-content">
      <div className="container">
        <div className="row align-items-center mb-4">
          <div className="col">
            <h2 className="template-grid-title fw-bold">My Tutor Profiles</h2>
          </div>
          <div className="col-auto">
            <Button
              type="primary"
              className="rounded-pill bg-secondary"
              style={{ minWidth: 180 }}
              onClick={() => navigate(all_routes.CreateTutorProfile)}
            >
              Create Profile
            </Button>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            {loading ? <Spin /> : (
              <div className="template-grid">
                {profiles.length === 0 ? (
                  <div className="col-12 text-center template-empty-state">No tutor profiles found.</div>
                ) : (
                  <div className="row g-4">
                    {profiles.map(profile => (
                      <div key={profile.id} className="col-xl-4 col-md-6 col-sm-12 d-flex">
                        <div className="instructor-item instructor-item-six flex-fill">
                          <div className="instructors-img">
                            {/* Replace with actual image if available */}
                            <img
                              className="img-fluid"
                              src={profile?.image || '/assets/img/user/Avatar.jpg'}
                              alt={profile.title}
                              style={{ borderRadius: '10px', width: '100%', height: '180px', objectFit: 'cover' }}
                            />
                            <div className="position-absolute start-0 top-0 d-flex align-items-start w-100 z-index-2 p-2">
                              <span className="verify">
                                <img src="/assets/img/icons/verify-icon.svg" alt="Verified" className="img-fluid" />
                              </span>
                            </div>
                          </div>
                          <div className="instructor-content">
                            <div>
                              <h3 className="title mb-2">{profile.title}</h3>
                              <span className="designation">{profile.specialization?.[0] || "Specialist"}</span>
                              <p className="mt-2 mb-1"><b>Education:</b> {profile.education.join(', ')}</p>
                              <p className="mb-1"><b>Certifications:</b> {profile.certifications.join(', ')}</p>
                              <p className="mb-1"><b>Bio:</b> {profile.bio}</p>
                              <p className="mb-1"><b>Timezone:</b> {profile.timezone}</p>
                              <p className="mb-1"><b>Status:</b> {profile.is_active ? 'Active' : 'Inactive'}</p>
                              <p className="mb-1"><b>Verified:</b> {profile.is_verified ? 'Yes' : 'Yes'}</p>
                            </div>
                            <div className="d-flex justify-content-between align-items-center instructor-bottom mt-2">
                              <div className="d-flex align-items-center">
                                <span className="d-flex align-items-center">
                                  <i className="isax isax-book-saved5 fs-16 text-secondary me-2" />
                                  {profile.experience_years}+ yrs
                                </span>
                              </div>
                              <div className="d-flex align-items-center">
                                <span className="d-flex align-items-center">
                                  <i className="isax isax-timer-start5 fs-16 text-primary me-2" />
                                  {profile.hourly_rate} {profile.currency}
                                </span>
                              </div>
                            </div>
                            <div className="template-card-footer actions d-flex justify-content-end gap-2 mt-2">
                              <Button type="primary" onClick={() => handleEdit(profile)} className="template-btn bg-secondary">Edit</Button>
                              <Button danger onClick={() => handleDelete(profile.id)} className="template-btn">Delete</Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {/* Pagination (optional, add logic if needed) */}
            {/* <div className="row align-items-center mt-4">
              <div className="col-md-2">
                <p className="pagination-text">Page 1 of 1</p>
              </div>
              <div className="col-md-10">
                <ul className="pagination lms-page justify-content-center justify-content-md-end mt-2 mt-md-0">
                  <li className="page-item prev disabled">
                    <a className="page-link" href="#" tabIndex={-1}>
                      <i className="fas fa-angle-left" />
                    </a>
                  </li>
                  <li className="page-item active">
                    <a className="page-link" href="#">1</a>
                  </li>
                  <li className="page-item next disabled">
                    <a className="page-link" href="#">
                      <i className="fas fa-angle-right" />
                    </a>
                  </li>
                </ul>
              </div>
            </div> */}
            <Modal
              title="Edit Tutor Profile"
              visible={editModalVisible}
              onOk={handleEditSubmit}
              onCancel={() => setEditModalVisible(false)}
              okText="Update"
              className="template-modal"
              style={{ zIndex : 1000}}
            >
              {/* Title */}
              <label htmlFor="edit-title" style={{ fontWeight: 500 , marginBottom: 4}}>Title</label>
              <Input
                value={editForm.title}
                onChange={e => handleEditChange('title', e.target.value)}
                placeholder="Title"
                style={{ marginBottom: 10 }}
                className="template-input"
              />
              {/* Bio */}
              <label htmlFor="edit-bio" style={{ fontWeight: 500 , marginBottom: 4 }}>Bio</label>
              <Input
                value={editForm.bio}
                onChange={e => handleEditChange('bio', e.target.value)}
                placeholder="Bio"
                style={{ marginBottom: 10 }}
                className="template-input"
              />
              {/* Hourly Rate */}
              <label htmlFor="edit-hourly-rate" style={{ fontWeight: 500 , marginBottom: 4 }}>Hourly Rate</label>
              <Input
                value={editForm.hourly_rate}
                onChange={e => handleEditChange('hourly_rate', e.target.value)}
                placeholder="Hourly Rate"
                style={{ marginBottom: 10 }}
                className="template-input"
              />
              {/* Specialization */}
              <label htmlFor="edit-specialization" style={{ fontWeight: 500 , marginBottom: 4 }}>Specialization</label>
              <Input
                id="edit-specialization"
                value={editForm.specialization?.join(', ') || ''}
                onChange={e => handleEditChange('specialization', e.target.value)}
                placeholder="Specialization (comma separated)"
                style={{ marginBottom: 10 }}
                className="template-input"
              />
              {/* Years of Experience */}
              <label htmlFor="edit-experience-years" style={{ fontWeight: 500 , marginBottom: 4 }}>Years of Experience</label>
              <Input
                id="edit-experience-years"
                type="number"
                value={editForm.experience_years}
                onChange={e => handleEditChange('experience_years', Number(e.target.value))}
                style={{ marginBottom: 10 }}
                className="template-input"
              />
              {/* Education */}
              <label htmlFor="edit-education" style={{ fontWeight: 500 , marginBottom: 4 }}>Education</label>
              <Input
                id="edit-education"
                value={editForm.education?.join(', ') || ''}
                onChange={e => handleEditChange('education', e.target.value)}
                placeholder="Education (comma separated)"
                style={{ marginBottom: 10 }}
                className="template-input"
              />
              {/* Certifications */}
              <label htmlFor="edit-certifications" style={{ fontWeight: 500 , marginBottom: 4 }}>Certifications</label>
              <Input
                id="edit-certifications"
                value={editForm.certifications?.join(', ') || ''}
                onChange={e => handleEditChange('certifications', e.target.value)}
                placeholder="Certifications (comma separated)"
                style={{ marginBottom: 10 }}
                className="template-input"
              />
              {/* Teaching Philosophy */}
              <label htmlFor="edit-teachingPhilosophy" style={{ fontWeight: 500 , marginBottom: 4 }}>Teaching Philosophy</label>
              <Input
                id="edit-teachingPhilosophy"
                value={editForm.teachingPhilosophy || ''}
                onChange={e => handleEditChange('teachingPhilosophy', e.target.value)}
                placeholder="Teaching Philosophy"
                style={{ marginBottom: 10 }}
                className="template-input"
              />
              {/* Languages */}
              <label htmlFor="edit-languages" style={{ fontWeight: 500 , marginBottom: 4 }}>Languages</label>
              <Input
                id="edit-languages"
                value={editForm.languages?.join(', ') || ''}
                onChange={e => handleEditChange('languages', e.target.value)}
                placeholder="Languages (comma separated)"
                style={{ marginBottom: 10 }}
                className="template-input"
              />
              {/* Add more fields as needed */}
            </Modal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyTutorProfiles;
