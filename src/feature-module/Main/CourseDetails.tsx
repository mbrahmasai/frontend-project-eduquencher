import React from "react";
import { useHref, useLocation, useNavigate } from "react-router-dom";

const MSCourseDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const module = location.state?.module;

  if (!module) {
    return (
      <div className="container py-5">
        <h3>No module selected.</h3>
        <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-12">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-3">
                <img src={module.icon_url || module.social_image_url} alt="Module Icon" className="me-3 rounded" style={{ width: 64, height: 64, objectFit: 'cover', background: '#f5f5f5' }} />
                <div>
                  <h2 className="fw-bold mb-1 text-primary">{module.title}</h2>
                  <span className="badge bg-info text-dark me-2 text-uppercase">{module.type}</span>
                  {module.levels && module.levels.length > 0 && (
                    <span className="badge bg-secondary text-light me-2 text-uppercase">{module.levels[0]}</span>
                  )}
                  {module.rating && (
                    <span className="badge bg-warning text-dark me-2">
                      <i className="isax isax-star" style={{ marginRight: 4 }} />
                      {module.rating.average} ({module.rating.count} ratings)
                    </span>
                  )}
                  <span className="badge bg-success text-light me-2">{module.duration_in_minutes} min</span>
                  <span className="badge bg-light text-dark">Popularity: {Math.round(module.popularity * 100)}%</span>
                </div>
              </div>
              <p className="fs-5 text-gray-900 mb-3">{module.summary || module.description || "No description available."}</p>
              <div className="mb-3">
                <strong>Roles:</strong> {module.roles?.map((r: string) => <span key={r} className="badge bg-primary me-1">{r}</span>)}
              </div>
              <div className="mb-3">
                <strong>Products:</strong> {module.products?.map((p: string) => <span key={p} className="badge bg-dark me-1">{p}</span>)}
              </div>
              <div className="mb-3">
                <strong>Locale:</strong> <span className="badge bg-light text-dark">{module.locale}</span>
              </div>
              <div className="mb-3">
                <strong>Last Modified:</strong> <span className="badge bg-light text-dark">{new Date(module.last_modified).toLocaleDateString()}</span>
              </div>
              <div className="mb-3">
                <strong>Units:</strong>
                <ul className="list-group list-group-flush">
                  {module.units?.map((unit: string, idx: number) => (
                    <li key={unit} className="list-group-item px-0 py-1">{idx + 1}. {unit.replace(/learn\.wwl\.[^.]+\./, '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</li>
                  ))}
                </ul>
              </div>
              <div className="d-flex gap-2 mt-4">
                <a href={module.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                  Start Learning
                </a>
                {module.firstUnitUrl && (
                  <a href={module.firstUnitUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary btn-lg">
                    Go to First Unit
                  </a>
                )}
                <button className="btn btn-light btn-lg" onClick={() => navigate(-1)}>
                  Back to Modules
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MSCourseDetails;
