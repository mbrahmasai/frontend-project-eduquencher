import React, { useEffect, useState } from "react";
// import Breadcrumb from "../../../core/common/Breadcrumb/breadcrumb";
import { Link } from "react-router-dom";
import { apiService } from '../../services/api/api.service';
import { useAuth } from "../../context/AuthContext";

const CreateTicket = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [priorities, setPriorities] = useState<string[]>([]);
  const [statuses, setStatuses] = useState<string[]>([]);
  const [supportTypes, setSupportTypes] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedSupportType, setSelectedSupportType] = useState('');
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [catError, setCatError] = useState<string | null>(null);
  const { idToken } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    setUploadedFileName(null);
    try {
      await apiService.uploadContactAttachment(file, idToken || '');
      setUploadedFileName(file.name);
    } catch (err: any) {
      setUploadError('Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const fetchCategories = async () => {
    setLoadingCategories(true);
    try {
      const response = await apiService.getContactCategories(idToken || '');
      setCategories(response.categories || []);
      setPriorities(response.priorities || []);
      setStatuses(response.statuses || []);
      setSupportTypes(response.support_types || []);
    } catch (err: any) {
      setCatError('Failed to load categories');
    } finally {
      setLoadingCategories(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <>
      {/* <Breadcrumb title="Contact Us" /> */}

      {/* <section className="contact-sec"> */}
      <div className="container">

        <div className="bg-light border rounded-4 p-4 p-sm-5 p-md-6">
          <div className="col align-items-center">
            <div className="col-lg-12">
              <div className="contact-details">
                <div className="section-header">
                  <span className="section-badge">Create Ticket</span>
                  <h2>Get in touch with us today</h2>
                  <p>
                    Get in touch with us to explore how our LMS solution can
                    enhance your e-learning experience. We're here to help you
                    build a seamless and engaging learning platform!
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="card mb-0">
                <div className="card-body p-4 p-sm-5 p-md-6">
                  <h4 className="mb-3">Add Ticket</h4>
                  <form>
                    <div className="row">
                      <div className="col-sm-6">
                        <div className="mb-4">
                          <label className="form-label">
                            Name <span className="ms-1 text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                          />
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="mb-4">
                          <label className="form-label">
                            Email Address{" "}
                            <span className="ms-1 text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-sm-6">
                        <div className="mb-4">
                          <label className="form-label">Phone Number</label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                          />
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="mb-4">
                          <label className="form-label">Subject</label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="mb-4">
                      {loadingCategories ? (
                        <div>Loading categories...</div>
                      ) : catError ? (
                        <div className="text-danger">{catError}</div>
                      ) : (
                        <>
                          <div style={{}}>
                            <div className="row g-3 mb-2">
                              <div className="col-md-6 col-12">
                                <label className="form-label" htmlFor="category-select">Category <span className="ms-1 text-danger">*</span></label>
                                <select
                                  id="category-select"
                                  className="form-control form-control"
                                  style={{ minWidth: 180, fontSize: 16 }}
                                  value={selectedCategory}
                                  onChange={e => setSelectedCategory(e.target.value)}
                                  required
                                >
                                  <option value="">Select category</option>
                                  {categories.map((cat, idx) => (
                                    <option key={idx} value={cat}>{cat}</option>
                                  ))}
                                </select>
                              </div>
                              <div className="col-md-6 col-12">
                                <label className="form-label" htmlFor="priority-select">Priority <span className="ms-1 text-danger">*</span></label>
                                <select
                                  id="priority-select"
                                  className="form-control form-control"
                                  style={{ minWidth: 180, fontSize: 16 }}
                                  value={selectedPriority}
                                  onChange={e => setSelectedPriority(e.target.value)}
                                  required
                                >
                                  <option value="">Select priority</option>
                                  {priorities.map((priority, idx) => (
                                    <option key={idx} value={priority}>{priority}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            <div className="row g-3">
                              {/* <div className="col-md-6 col-12">
                                  <label className="form-label" htmlFor="status-select">Status <span className="ms-1 text-danger">*</span></label>
                                  <select
                                    id="status-select"
                                    className="form-control form-control"
                                    style={{ minWidth: 180, fontSize: 16 }}
                                    value={selectedStatus}
                                    onChange={e => setSelectedStatus(e.target.value)}
                                    required
                                  >
                                    <option value="">Select status</option>
                                    {statuses.map((status, idx) => (
                                      <option key={idx} value={status}>{status}</option>
                                    ))}
                                  </select>
                                </div> */}
                              <div className="col-md-6 col-12">
                                <label className="form-label" htmlFor="support-type-select">Support Type <span className="ms-1 text-danger">*</span></label>
                                <select
                                  id="support-type-select"
                                  className="form-control form-control"
                                  style={{ minWidth: 180, fontSize: 16 }}
                                  value={selectedSupportType}
                                  onChange={e => setSelectedSupportType(e.target.value)}
                                  required
                                >
                                  <option value="">Select support</option>
                                  {supportTypes.map((type, idx) => (
                                    <option key={idx} value={type}>{type}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          </div>
                          <div className="mt-3">
                            <label className="form-label" htmlFor="contact-upload">Upload</label>
                            <input
                              type="file"
                              className="form-control"
                              id="contact-upload"
                              name="contact-upload"
                              style={{ maxWidth: 400 }}
                              onChange={handleFileUpload}
                              disabled={uploading}
                            />
                            {uploading && (
                              <div className="text-info mt-1">Uploading...</div>
                            )}
                            {uploadedFileName && !uploading && (
                              <div className="text-success mt-1">Uploaded: {uploadedFileName}</div>
                            )}
                            {uploadError && (
                              <div className="text-danger mt-1">{uploadError}</div>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                    <div className="mb-4">
                      <label className="form-label">Your Issue</label>
                      <textarea
                        className="form-control form-control-lg"
                        rows={4}
                        defaultValue={""}
                      />
                    </div>
                    <div className="d-grid">
                      <button
                        type="submit"
                        className="btn btn-secondary btn-lg"
                      >
                        Submit Ticket
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateTicket;
