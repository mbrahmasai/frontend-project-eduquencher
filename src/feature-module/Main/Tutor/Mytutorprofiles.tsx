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

  const handleEditChange = (field: keyof TutorProfile, value: string) => {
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
                        <div className="template-card profile-card flex-fill">
                          <div className="template-card-header d-flex justify-content-between align-items-center">
                            <h3 className="template-card-title mb-0">{profile.title}</h3>
                            <span className={`template-status-badge ${profile.is_active ? 'active' : 'inactive'}`}>{profile.is_active ? 'Active' : 'Inactive'}</span>
                          </div>
                          <div className="template-card-body">
                            <p><b>Specialization:</b> {profile.specialization.join(', ')}</p>
                            <p><b>Education:</b> {profile.education.join(', ')}</p>
                            <p><b>Certifications:</b> {profile.certifications.join(', ')}</p>
                            <p><b>Hourly Rate:</b> {profile.hourly_rate} {profile.currency}</p>
                            <p><b>Bio:</b> {profile.bio}</p>
                            <p><b>Timezone:</b> {profile.timezone}</p>
                            {/* <p><b>Verified:</b> {profile.is_verified ? 'Yes' : 'No'}</p> */}
                            <p><b>Verified: Yes</b></p>
                          </div>
                          <div className="template-card-footer actions d-flex justify-content-end gap-2">
                            <Button type="primary" onClick={() => handleEdit(profile)} className="template-btn bg-secondary">Edit</Button>
                            <Button danger onClick={() => handleDelete(profile.id)} className="template-btn">Delete</Button>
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
            >
              <Input
                value={editForm.title}
                onChange={e => handleEditChange('title', e.target.value)}
                placeholder="Title"
                style={{ marginBottom: 8 }}
                className="template-input"
              />
              <Input
                value={editForm.bio}
                onChange={e => handleEditChange('bio', e.target.value)}
                placeholder="Bio"
                style={{ marginBottom: 8 }}
                className="template-input"
              />
              <Input
                value={editForm.hourly_rate}
                onChange={e => handleEditChange('hourly_rate', e.target.value)}
                placeholder="Hourly Rate"
                style={{ marginBottom: 8 }}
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
