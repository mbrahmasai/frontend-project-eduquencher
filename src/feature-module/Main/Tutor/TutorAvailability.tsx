import React, { useEffect, useState } from "react";
import { format, parseISO } from "date-fns";
import { toZonedTime } from 'date-fns-tz';

import {
  FaChalkboardTeacher,
  FaBook,
  FaGraduationCap,
  FaClock,
  FaDollarSign,
  FaVideo,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import apiService from "../../../services/api/api.service";
import { Button } from "react-bootstrap";
import { all_routes } from "../../router/all_routes";

interface TutorProfile {
  id: string;
  title: string;
  hourly_rate: string;
  specialization: string[];
}

interface TutorAvailability {
  id: string;
  tutor_id: string; // Added property to fix the error
  start_time: string;
  end_time: string;
  subject: string;
  class_level: string;
  price_override: string | null;
  meeting_platform: string;
  is_booked: boolean;
  tutor_profile: TutorProfile;
  meeting_url?: string; // Added property to fix the error
  meeting_id?: string; // Added property to fix the error
}

interface Meta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const TutorAvailability: React.FC = () => {
  const { idToken, apiUser, activeRole } = useAuth();
  const navigate = useNavigate();
  const [slots, setSlots] = useState<TutorAvailability[]>([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState<Meta>({
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0,
    });

  // Helper function to format time in user's local timezone
  const formatLocalTime = (dateString: string, formatPattern: string = "PPpp") => {
    const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const zonedDate = toZonedTime(new Date(dateString), userTimeZone);
    return format(zonedDate, formatPattern);
  };


  useEffect(() => {
    if (idToken) {
      fetchSlots(meta.page);
    }
  }, [idToken, meta.page]);

  const fetchSlots = async (currentPage: number) => {
    try {
      setLoading(true);
      const response = await apiService.getTutorAvailability(
        { page: currentPage, limit: meta.limit },
        idToken!
      );
      if (response.success) {
        setSlots(response.data);
        console.log("Fetched slots:", response.data);
        if (response.meta) {
          setMeta({
            page: response.meta.page,
            limit: response.meta.limit,
            total: response.meta.total,
            totalPages: response.meta.total_pages,
          });
        } else {
          setMeta((prev) => ({
            ...prev,
            total: response.total || slots.length,
            totalPages: Math.ceil((response.total || slots.length) / prev.limit),
          }));
        }
      }
    } catch (err) {
      console.error("Error fetching tutor availability:", err);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(meta.total / meta.limit);

  return (
    <div className="container mt-2">
      <div className="row align-items-center mb-4">
        <div className="col">
          <h2 className="fw-bold">Tutor Availability</h2>
        </div>
        <div className="col-auto">
          <button
            className="btn btn-primary rounded-pill bg-secondary"
            style={{ minWidth: 200 }}
            onClick={() => navigate(all_routes.createtutoravailability)}
          >
            Create Tutor Availability
          </button>
        </div>
      </div>
        
      {loading ? (
        <div className="d-flex justify-content-center align-items-center my-3">
            <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
            </div>
          </div>
      ) : slots.length === 0 ? (
        <p>No slots available</p>
      ) : (
        <ul className="list-group mb-4">
          {slots.map((slot) => (
            <li key={slot.id} className="list-group-item mb-3 p-3 shadow-sm rounded-3">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="mb-0 d-flex align-items-center">
                {slot.tutor_profile.title}
                </h5>
                <span
                className={`badge px-3 py-2 ${
                    slot.is_booked ? "bg-danger" : "bg-success"
                }`}
                >
                {slot.is_booked ? "Booked" : "Available"}
                </span>
            </div>

            {/* Subject & Level */}
            <div className="mb-2 text-muted d-flex align-items-center">
                <FaBook className="me-2 text-primary" />
                {slot.subject}
                <span className="mx-2"></span>
                <FaGraduationCap className="me-2" />
                {slot.class_level}
            </div>

            {/* Times */}
            <div className="row">
                <div className="d-flex align-items-center">
                <FaClock className="me-2 text-secondary" />
                <strong className="me-1">Time: </strong>
                {formatLocalTime(slot.start_time)} - {formatLocalTime(slot.end_time)}
                <span className="ms-2 badge bg-light text-dark small">
                  ({Intl.DateTimeFormat().resolvedOptions().timeZone})
                </span>
                </div>
            </div>

            {/* Rate & Platform */}
            <div className="row mt-2 align-items-center">
                <div className="d-flex align-items-center col-md-4 mb-2">
                    <FaDollarSign className="me-2 text-success" />
                    <strong>Rate:</strong>&nbsp;
                    {slot.price_override ?? slot.tutor_profile.hourly_rate} USD/hr
                </div>

                <div className="d-flex align-items-center col-md-4 mb-2">
                    <FaVideo className="me-2 text-info" />
                    <strong>Platform:</strong>&nbsp;{slot.meeting_platform}
                </div>

                {/* <div className="col-md-4 mb-2 text-md-end">
                    <button 
                        className="btn btn-primary" 
                        disabled={slot.is_booked}
                    >
                        {slot.is_booked ? "Booked" : null}
                    </button>
                </div> */}
                {slot.meeting_url && (
                                            <Button
                                              onClick={() => {
                                                const params = new URLSearchParams({
                                                  sessionName: slot.meeting_id || '',
                                                  userName: apiUser?.data.display_name || '',
                                                  isHost: (activeRole === 'Tutor' || activeRole === 'instructor') ? '1' : '0',
                                                  bookingId: slot.id,
                                                  tutorId: slot.tutor_id,
                                                });
                                                navigate(`/session?${params.toString()}`);
                                              }}
                                              className="btn btn-primary btn-sm mt-2 bg-secondary"
                                              style={{ maxWidth: 150 }}
                                            >
                                              Join Session
                                            </Button>
                                          )}
            </div>
            </li>
          ))}
        </ul>
      )}

      {/* /pagination */}
        <div className="row align-items-center mb-4">
            <div className="col-md-2">
            <p className="pagination-text">
                Page {meta.page} of {Math.ceil(meta.total / meta.limit)}
            </p>
            </div>
            <div className="col-md-10">
            <ul className="pagination lms-page justify-content-center justify-content-md-end mt-2 mt-md-0">
                <li
                className={`page-item prev ${
                    meta.page === 1 ? "disabled" : ""
                }`}
                >
                <Link
                    className="page-link"
                    to="#"
                    onClick={() =>
                    setMeta((prev) => ({
                        ...prev,
                        page: prev.page - 1,
                    }))
                    }
                >
                    <i className="fas fa-angle-left" />
                </Link>
                </li>

                {Array.from({ length: totalPages }).map((_, i) => (
                <li
                    key={i + 1}
                    className={`page-item ${
                    meta.page === i + 1 ? "active" : ""
                    }`}
                >
                    <Link
                    className="page-link"
                    to="#"
                    onClick={() =>
                        setMeta((prev) => ({ ...prev, page: i + 1 }))
                    }
                    >
                    {i + 1}
                    </Link>
                </li>
                ))}

                <li
                className={`page-item next ${
                    meta.page === totalPages ? "disabled" : ""
                }`}
                >
                <Link
                    className="page-link"
                    to="#"
                    onClick={() =>
                    setMeta((prev) => ({
                        ...prev,
                        page: prev.page + 1,
                    }))
                    }
                >
                    <i className="fas fa-angle-right" />
                </Link>
                </li>
            </ul>
            </div>
        </div>
      {/* /pagination */}
    </div>
  );
};

export default TutorAvailability;
