import React from "react";
import Breadcrumb from "../../../../core/common/Breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../../core/common/imageWithBasePath";
import ProfileCard from "../../common/profileCard";
import InstructorSidebar from "../../common/instructorSidebar";
import InstructorSettingsLink from "../settings-link/instructorSettingsLink";
import { Link } from "react-router-dom";
import { all_routes } from "../../../router/all_routes";
import { DatePicker } from "antd";
import { useAuth } from "../../../../context/AuthContext";
import apiService from "../../../../services/api/api.service";
import { Image } from "react-bootstrap";

const InstructorProfileSettings = () => {
  const route = all_routes;
  const { idToken, apiUser } = useAuth();
  
  const getModalContainer = () => {
    const modalElement = document.getElementById("add_assignment");
    return modalElement ? modalElement : document.body; // Fallback to document.body if modalElement is null
  };

  // Split display_name into first and last name
  const displayName = apiUser?.data?.display_name || '';
  const [firstName, lastName] = React.useMemo(() => {
    if (!displayName) return ['', ''];
    const idx = displayName.indexOf(' ');
    if (idx === -1) return [displayName, ''];
    return [displayName.slice(0, idx), displayName.slice(idx + 1)];
  }, [displayName]);

  const [formState, setFormState] = React.useState({
    displayName: displayName,
    phoneNumber: apiUser?.data?.phone_number || '',
  });
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalMessage, setModalMessage] = React.useState('');
  const [modalType, setModalType] = React.useState<'success' | 'error'>('success');

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const payload: any = {};
    if (formState.displayName) payload.displayName = formState.displayName;
    if (formState.phoneNumber) payload.phoneNumber = formState.phoneNumber;
    if (typeof idToken === 'string' && idToken) {
      try {
        await apiService.updateProfile(payload, idToken);
        setModalMessage('Profile updated successfully!');
        setModalType('success');
        setModalOpen(true);
      } catch (err) {
        setModalMessage('Failed to update profile.');
        setModalType('error');
        setModalOpen(true);
      }
    } else {
      setModalMessage('No valid token found.');
      setModalType('error');
      setModalOpen(true);
    }
  };

  // S3 Profile Photo Upload
  const [uploading, setUploading] = React.useState(false);
  const [photoUrl, setPhotoUrl] = React.useState(apiUser?.data?.photo_url || "assets/img/user/user-01.jpg");

  const handleProfilePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !idToken) return;
    setUploading(true);
    try {
      // 1. Prepare FormData for direct upload
      const formData = new FormData();
      formData.append('file', file);
      formData.append('uploadType', 'profile-pictures');
      formData.append('isPublic', 'true');
      formData.append('generateThumbnail', 'true');
      // formData.append('metadata', JSON.stringify({ description: 'Instructor profile photo' }));

      // Log FormData body before API call
      console.log('FormData body before upload:');
      Array.from(formData.entries()).forEach(([key, value]) => {
        if (value instanceof File) {
          console.log(key, `File: ${value.name}, size: ${value.size}`);
        } else {
          console.log(key, value);
        }
      });

      // 2. Direct upload to backend
      const uploadRes = await apiService.processUpload(formData, idToken) as unknown as { fileUrl?: string; url?: string; photoUrl?: string };

      console.log('upload response:', uploadRes);
      // 3. Get the public photo URL from response (assume uploadRes.fileUrl or similar)
      const newPhotoUrl = uploadRes?.fileUrl || uploadRes?.url || uploadRes?.photoUrl || '';
      if (newPhotoUrl) {
        setPhotoUrl(newPhotoUrl);
        await apiService.updateProfile({ photoURL: newPhotoUrl }, idToken);
        setModalMessage('Profile photo updated successfully!');
        setModalType('success');
        setModalOpen(true);
      } else {
        throw new Error('No photo URL returned from upload');
      }
    } catch (err) {
      setModalMessage('Failed to upload profile photo.');
      setModalType('error');
      setModalOpen(true);
    } finally {
      setUploading(false);
    }
  };

  // Custom feedback modal
  const FeedbackModal = ({ open, message, type, onClose }: { open: boolean; message: string; type: 'success' | 'error'; onClose: () => void }) => (
    <div className={`modal fade${open ? ' show d-block' : ''}`} tabIndex={-1} style={{ background: open ? 'rgba(0,0,0,0.3)' : 'none' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body text-center custom-modal-body">
            <span className={`avatar avatar-lg rounded-circle mb-2 ${type === 'success' ? 'bg-success-transparent' : 'bg-danger-transparent'}`}> 
              <i className={`isax ${type === 'success' ? 'isax-tick-circle text-success' : 'isax-close-circle text-danger'} fs-24`} />
            </span>
            <div>
              <h4 className="mb-2">{type === 'success' ? 'Success' : 'Error'}</h4>
              <p className="mb-3">{message}</p>
              <button className="btn btn-secondary rounded-pill" onClick={onClose}>
                OK
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* <Breadcrumb title="My Profile" /> */}
      <div className="content">
        <div className="container">
          {/* <ProfileCard /> */}
          <div className="row">
            {/* Sidebar */}
            {/* <InstructorSidebar /> */}
            {/* /Sidebar */}
            <div className="col-lg-12">
              <div className="mb-3">
                <h5>Settings</h5>
              </div>
              <InstructorSettingsLink />
              <form onSubmit={handleSubmit}>
                <div className="card">
                  <div className="card-body">
                    <div className="profile-upload-group">
                      <div className="d-flex align-items-center">
                        <div
                          // to={route.studentProfile}
                          className="avatar flex-shrink-0 avatar-xxxl avatar-rounded border me-3"
                        >
                          <Image
                            src={apiUser?.data?.photo_url}
                            alt="Img"
                            className="img-fluid"
                          />
                        </div>
                        <div className="profile-upload-head">
                          <h6>
                            <Link to={route.studentProfile}>{apiUser?.data.display_name}</Link>
                          </h6>
                          <p className="fs-14 mb-0">
                            PNG or JPG no bigger than 800px width and height
                          </p>
                          <div className="new-employee-field">
                            <div className="d-flex align-items-center mt-2">
                              <div className="image-upload position-relative mb-0 me-2">
                                <input type="file" accept="image/*" onChange={handleProfilePhotoChange} disabled={uploading} />
                                <Link
                                  to="#"
                                  className="btn bg-gray-100 btn-sm rounded-pill image-uploads"
                                >
                                  Upload
                                </Link>
                              </div>
                              <div className="img-delete">
                                <Link
                                  to="#"
                                  className="btn btn-secondary btn-sm rounded-pill"
                                >
                                  Delete
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="edit-profile-info mb-3">
                        <h5 className="mb-1 fs-18">Personal Details</h5>
                        <p>Edit your personal information</p>
                      </div>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              First Name 
                              {/* <span className="text-danger"> *</span> */}
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              value={firstName}
                              disabled
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Last Name 
                              {/* <span className="text-danger"> *</span> */}
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              value={lastName}
                              disabled
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              User Name 
                              {/* <span className="text-danger"> *</span> */}
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              name="displayName"
                              value={formState.displayName}
                              onChange={handleChange}
                              placeholder={apiUser?.data?.display_name}
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Phone Number{" "}
                              {/* <span className="text-danger"> *</span> */}
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              name="phoneNumber"
                              value={formState.phoneNumber}
                              onChange={handleChange}
                              placeholder={apiUser?.data?.phone_number}
                            />
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="mb-4">
                            <label className="form-label">
                              Bio 
                              {/* <span className="text-danger"> *</span> */}
                            </label>
                            <textarea
                              rows={4}
                              className="form-control"
                              defaultValue={apiUser?.data?.bio || ""}
                              // disabled
                            />
                          </div>
                        </div>
                        {/* <div className="mt-3 mb-3">
                          <h5 className="mb-1 fs-18">Educational Details</h5>
                          <p>Edit your Educational information</p>
                        </div>
                        <div className="col-md-12">
                          <div className="row">
                            <div className="col-xl-7">
                              <div className="row">
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label className="form-label">
                                      Degree
                                      <span className="text-danger"> *</span>
                                    </label>
                                    <input
                                      type="text"
                                      className="form-control"
                                      defaultValue=""
                                    />
                                  </div>
                                </div>
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label className="form-label">
                                      University
                                      <span className="text-danger"> *</span>
                                    </label>
                                    <input
                                      type="text"
                                      className="form-control"
                                      defaultValue=""
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-5">
                              <div className="row">
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label className="form-label">
                                      From Date
                                      <span className="text-danger"> *</span>
                                    </label>
                                    <div className="input-icon position-relative calender-input">
                                      <span className="input-icon-addon">
                                        <i className="isax isax-calendar z-1" />
                                      </span>
                                      <DatePicker
                                        className="form-control datetimepicker"
                                        getPopupContainer={getModalContainer}
                                        placeholder="dd/mm/yyyy"
                                      />
                                    </div>
                                  </div>
                                </div>
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label className="form-label">
                                      To Date
                                      <span className="text-danger"> *</span>
                                    </label>
                                    <div className="input-icon position-relative calender-input">
                                      <span className="input-icon-addon calender-input">
                                        <i className="isax isax-calendar z-1" />
                                      </span>
                                      <DatePicker
                                        className="form-control datetimepicker"
                                        getPopupContainer={getModalContainer}
                                        placeholder="dd/mm/yyyy"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <Link
                            to="#"
                            className="d-inline-flex align-items-center text-secondary fw-medium mb-3"
                            id="add-new-topic-btn"
                          >
                            <i className="isax isax-add me-1" /> Add New
                          </Link>
                        </div>
                        <div className="mt-3 mb-3">
                          <h5 className="mb-1 fs-18">Experience</h5>
                          <p>Edit your Experience</p>
                        </div>
                        <div className="col-md-12">
                          <div className="row">
                            <div className="col-xl-7">
                              <div className="row">
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label className="form-label">
                                      Company
                                      <span className="text-danger"> *</span>
                                    </label>
                                    <input
                                      type="text"
                                      className="form-control"
                                      defaultValue=""
                                    />
                                  </div>
                                </div>
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label className="form-label">
                                      Position
                                      <span className="text-danger"> *</span>
                                    </label>
                                    <input
                                      type="text"
                                      className="form-control"
                                      defaultValue=""
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-5">
                              <div className="row">
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label className="form-label">
                                      From Date
                                      <span className="text-danger"> *</span>
                                    </label>
                                    <div className="input-icon position-relative calender-input">
                                      <span className="input-icon-addon">
                                        <i className="isax isax-calendar z-1" />
                                      </span>
                                      <DatePicker
                                        className="form-control datetimepicker"
                                        getPopupContainer={getModalContainer}
                                        placeholder="dd/mm/yyyy"
                                      />
                                    </div>
                                  </div>
                                </div>
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label className="form-label">
                                      To Date
                                      <span className="text-danger"> *</span>
                                    </label>
                                    <div className="input-icon position-relative calender-input">
                                      <span className="input-icon-addon calender-input">
                                        <i className="isax isax-calendar z-1" />
                                      </span>
                                      <DatePicker
                                        className="form-control datetimepicker"
                                        getPopupContainer={getModalContainer}
                                        placeholder="dd/mm/yyyy"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <Link
                            to="#"
                            className="d-inline-flex align-items-center text-secondary fw-medium mb-3"
                            id="add-new-topic-btn2"
                          >
                            <i className="isax isax-add me-1" /> Add New
                          </Link>
                        </div> */}
                        <div className="col-md-12">
                          <button
                            className="btn btn-secondary rounded-pill"
                            type="submit"
                          >
                            Update Profile
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card mb-4">
                  <div className="card-body">
                    <h5 className="fs-18 mb-3">Cancel Subscription</h5>
                    <h6 className="mb-1">
                      Are you sure you want to cancel your subscription?
                    </h6>
                    <p className="mb-3">
                      Refers to the action of cancelling a user's current subscription.
                    </p>
                    <Link
                      to={all_routes.support}
                      className="btn btn-secondary"
                    >
                      contact us
                    </Link>
                  </div>
                </div>
                <div className="card mb-0">
                  <div className="card-body">
                    <h5 className="fs-18 mb-3">Delete Account</h5>
                    <h6 className="mb-1">
                      Are you sure you want to delete your account?
                    </h6>
                    <p className="mb-3">
                      Refers to the action of permanently removing a user's
                      account and associated data from a system, service and
                      platform.
                    </p>
                    <Link
                      to={all_routes.support}
                      className="btn btn-secondary"
                    >
                      contact us
                    </Link>
                  </div>
                </div>
              </form>
              <FeedbackModal open={modalOpen} message={modalMessage} type={modalType} onClose={() => setModalOpen(false)} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InstructorProfileSettings;
