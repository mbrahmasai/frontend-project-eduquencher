import React from 'react';

const tutors = [
  {
    name: "Joshua Cesario",
    desc: "Stanford graduate with 2+ years teaching experience",
    subjects: ["Math", "Science"],
  },
  {
    name: "Keache Liburd",
    desc: "Stanford graduate with 7 years experience, did Ph.D and working as professor",
    subjects: ["Chemistry", "Math", "English Language Arts"],
  },
  {
    name: "Samuel Beckett",
    desc: "Graduated from Stanford with 3+ years of experience and can teach high schoolers",
    subjects: [
      "English", "Math", "Science", "Social Studies", "Chemistry", "English Grammar (all ages)", "SAT/ACT for Biology"
    ],
  },
  {
    name: "David Paradzik",
    desc: "30 years of experience",
    subjects: [
      "Music", "SAT/ACT", "Math", "History", "ESL", "TOEFL", "CSAT", "ISEE", "Higher Ed English", "History", "Music", "Curriculum design for all subjects except higher math"
    ],
  },
];

function FeatureTutor() {
  return (
    <div className="container my-4">
      <h2 className="mb-4" style={{ color: "#435BA5", fontWeight: 700 }}>Featured Tutors</h2>
      <div className="row">
        {tutors.map((tutor) => (
          <div className="col-xl-3 col-md-6 mb-4 d-flex" key={tutor.name}>
            <div className="card flex-fill shadow-sm border-0 rounded-4 h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold mb-2" style={{ color: "#222" }}>{tutor.name}</h5>
                <p className="card-text mb-3" style={{ fontSize: 15, color: "#444" }}>{tutor.desc}</p>
                <div className="mb-2">
                  <span style={{ color: "#666", fontWeight: 500, fontSize: 15 }}>Subjects:</span>
                  <div className="d-flex flex-wrap gap-2 mt-1">
                    {tutor.subjects.map((subj, i) => (
                      <span
                        key={i}
                        className="badge"
                        title={subj}
                        style={{
                          background: "#f0f2f5",
                          color: "#222",
                          fontSize: 13,
                          fontWeight: 400,
                          border: "1px solid #e0e0e0",
                          maxWidth: 120,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          display: "inline-block",
                        }}
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeatureTutor;
