import React, { useEffect, useState } from "react";
import Breadcrumb from "../../../core/common/Breadcrumb/breadcrumb";
import { Link } from "react-router-dom";
import { apiService } from '../../../services/api/api.service';
import { useAuth } from "../../../context/AuthContext";

const ContactUs = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [priorities, setPriorities] = useState<string[]>([]);
  const [statuses, setStatuses] = useState<string[]>([]);
  const [supportTypes, setSupportTypes] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // const [selectedPriority, setSelectedPriority] = useState('');
  // const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedSupportType, setSelectedSupportType] = useState('');
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [catError, setCatError] = useState<string | null>(null);
  const { idToken } = useAuth();
 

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

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'category') setSelectedCategory(value);
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError('');
    try {
      await apiService.createContactTicket({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        category: formData.category,
        message: formData.message,
      }, idToken || '');
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', category: '', message: '' });
    } catch (err: any) {
      setSubmitError('Failed to submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* <Breadcrumb title="Contact Us" /> */}

      {/* <section className="contact-sec"> */}
      <div className="container">
        <div className="contact-info col-lg-12 mt-3">
          <div className="row row-gap-3">
            {/* Address info */}
            <div className="col-lg-4 col-md-6">
              <div className="card card-body border p-sm-4">
                <div className="d-flex align-items-center">
                  <div className="contact-icon">
                    <span className="bg-primary fs-24 rounded-3 d-flex justify-content-center align-items-center">
                      <i className="isax isax-location5 text-white" />
                    </span>
                  </div>
                  <div className="ps-3">
                    <h5 className="mb-1">Address</h5>
                    <address className="mb-0">
                      Manalapan, NJ - 07726
                    </address>
                  </div>
                </div>
              </div>
            </div>
            {/* Phone info */}
            <div className="col-lg-4 col-md-6">
              <div className="card card-body border p-sm-4">
                <div className="d-flex align-items-center">
                  <div className="contact-icon">
                    <span className="bg-primary fs-24 rounded-3 d-flex justify-content-center align-items-center">
                      <i className="isax isax-headphone5 text-white" />
                    </span>
                  </div>
                  <div className="ps-3">
                    <h5 className="mb-1">Phone</h5>
                    <p className="mb-0">
                      <Link
                        to="#"
                        className="text-gray-5 text-primary-hover text-decoration-underline mb-0"
                      >
                        +1 732-845-5185
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Email info */}
            <div className="col-lg-4 col-md-6">
              <div className="card card-body border p-sm-4">
                <div className="d-flex align-items-center">
                  <div className="contact-icon">
                    <span className="bg-primary fs-24 rounded-3 d-flex justify-content-center align-items-center">
                      <i className="isax isax-message5 text-white" />
                    </span>
                  </div>
                  <div className="ps-3">
                    <h5 className="mb-1">E-mail Address</h5>
                    <p className="mb-0">
                      <Link
                        to="#"
                        className="text-gray-5 text-primary-hover text-decoration-underline mb-0"
                      >
                        info@eduquencher.com
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-light border rounded-4 p-4 p-sm-5 p-md-6">
          <div className="col align-items-center">
            <div className="col-lg-12">
              <div className="contact-details">
                <div className="section-header">
                  <span className="section-badge">Contact Us</span>
                  <h2>Get in touch with us today</h2>
                  <p>
                    Please provide the following information and we’ll put you in touch with the right person.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="card mb-0">
                <div className="card-body p-4 p-sm-5 p-md-6">
                  <h4 className="mb-3">Send Us Message</h4>
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-sm-6">
                        <div className="mb-4">
                          <label className="form-label">
                            Name <span className="ms-1 text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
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
                            type="email"
                            className="form-control form-control-lg"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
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
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="mb-4">
                          <label className="form-label">Subject</label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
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
                                  name="category"
                                  value={formData.category}
                                  onChange={handleInputChange}
                                  required
                                >
                                  <option value="">Select category</option>
                                  {categories.map((cat, idx) => (
                                    <option key={idx} value={cat}>{cat}</option>
                                  ))}
                                </select>
                              </div>
                              
                            </div>
                            <div className="row g-3">
                             
                            </div>
                          </div>
                         
                        </>
                      )}
                    </div>
                    <div className="mb-4">
                      <label className="form-label">Your Message</label>
                      <textarea
                        className="form-control form-control-lg"
                        rows={4}
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="d-grid">
                      <button
                        type="submit"
                        className="btn btn-secondary btn-lg"
                        disabled={submitting}
                      >
                        {submitting ? 'Sending...' : 'Send Enquiry'}
                      </button>
                      {submitSuccess && <div className="alert alert-success mt-3">Enquiry submitted successfully!</div>}
                      {submitError && <div className="alert alert-danger mt-3">{submitError}</div>}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-map rounded-4 overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d40686.62603646482!2d-74.03208057194338!3d40.71688115980892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1738829223631!5m2!1sen!2sin"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Example Website"
          />
        </div>
      </div>
      {/* </section> */}
    </>
  );
};

export default ContactUs;
