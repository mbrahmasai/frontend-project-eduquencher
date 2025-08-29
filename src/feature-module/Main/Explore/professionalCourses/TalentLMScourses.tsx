import React, { useEffect, useState } from 'react';
import { apiService } from '../../../../services/api/api.service';
import { useAuth } from '../../../../context/AuthContext';

const TalentlmsCourses: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<any | null>(null);
  const { idToken } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await apiService.getLandingCourses(idToken || '');
        console.log("Landing Courses Response:", res);
        setCourses(res.data || []);
      } catch (err) {
        setError('Failed to load courses');
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [idToken]);

  return (
    <div className="container py-4">
      <h2 className="mb-4">Landing Courses</h2>
      {loading ? (
        <div className="text-center py-5">
          <span className="spinner-border" role="status" aria-hidden="true"></span>
          <span className="ms-2">Loading...</span>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <div className="row g-3">
          {courses.length > 0 ? courses.map((course, idx) => (
            <div key={idx} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="mb-2">{course.title || 'Untitled'}</h5>
                  <p className="mb-1"><b>Category:</b> {course.category || '-'}</p>
                  <p className="mb-1"><b>Level:</b> {course.level || '-'}</p>
                  <p className="mb-1"><b>Description:</b> {
                    course.description
                      ? (() => {
                          // Remove HTML tags for preview
                          const text = course.description.replace(/<[^>]+>/g, '').replace(/\r?\n/g, ' ');
                          return text.length > 80 ? text.slice(0, 80) + '...' : text || '-';
                        })()
                      : '-'
                  }</p>
                  <button className="btn btn-secondary mt-auto" onClick={() => setSelectedCourse(course)}>View Details</button>
                </div>
              </div>
            </div>
          )) : (
            <div className="col-12">
              <div className="alert alert-info">No courses found.</div>
            </div>
          )}
        </div>
      )}
      {/* Modal for full details */}
        {selectedCourse && (
          <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">{selectedCourse.title || 'Course Details'}</h5>
                  <button type="button" className="btn-close" onClick={() => setSelectedCourse(null)}></button>
                </div>
                <div className="modal-body">
                  <p><b>Category:</b> {selectedCourse.category || '-'}</p>
                  <p><b>Level:</b> {selectedCourse.level || '-'}</p>
                  <div><b>Description:</b> {selectedCourse.description ? <span dangerouslySetInnerHTML={{ __html: selectedCourse.description }} /> : '-'}</div>
                  {/* Add more fields as needed */}
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => window.open('https://eduquencher.talentlms.com/index', '_blank')}>Go to course</button>
                </div>
              </div>
            </div>
          </div>
        )}
    </div>
  );
};

export default TalentlmsCourses;
