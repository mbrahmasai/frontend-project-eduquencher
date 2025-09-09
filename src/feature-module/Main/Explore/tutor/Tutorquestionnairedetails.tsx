
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiService } from '../../../../services/api/api.service';

interface AnswerInfo {
  answer_text: string;
  answer_type: string;
}

interface Question {
  question_id: string;
  question_text: string;
  answer_info: AnswerInfo;
}

interface Section {
  section_info: {
    section_id: string;
    section_title: string;
  };
  questions: Question[];
}

interface DetailedAnswer {
  questionnaire_info: any;
  sections: Record<string, Section>;
}

const TutorQuestionnaireDetailPage: React.FC = () => {
  // Get id from route params
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');
    apiService.gettutorquestionnaireprofilebyid(id)
      .then((res: any) => {
        setData(res);
      })
      .catch(() => setError('Failed to load questionnaire details'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container py-4 text-center">
        <span className="spinner-border" role="status" aria-hidden="true"></span>
        <span className="ms-2">Loading...</span>
      </div>
    );
  }
  if (error) {
    return <div className="container py-4"><div className="alert alert-danger">{error}</div></div>;
  }
  if (!data) {
    return <div className="container py-4"><div className="alert alert-info">No data found.</div></div>;
  }

  const { user_info, detailed_answers } = data;
  // Try to get extracted_info from the first detailed_answers if available
  let extractedInfo = null;
  if (user_info && user_info.extracted_info) {
    extractedInfo = user_info.extracted_info;
  } else if (detailed_answers && detailed_answers[0]?.questionnaire_info?.extracted_info) {
    extractedInfo = detailed_answers[0].questionnaire_info.extracted_info;
  }

  // Pick a few key answers to show (e.g. first section, first 2-3 questions)
  let highlightSection: Section | null = null;
  if (detailed_answers && detailed_answers[0] && detailed_answers[0].sections) {
    const firstSection = Object.values(detailed_answers[0].sections)[0] as Section | undefined;
    if (firstSection) {
      highlightSection = firstSection;
    }
  }

  return (
    <div className="container py-4 d-flex justify-content-center">
      <div className="card p-4" style={{ maxWidth: 500, width: '100%' }}>
        <div className="d-flex flex-column align-items-center">
          <img
            src={user_info?.photo_url || '/assets/img/user/user.png'}
            alt={user_info?.display_name || 'Tutor'}
            className="rounded-circle mb-3"
            style={{ width: 100, height: 100, objectFit: 'cover', border: '2px solid #eee' }}
          />
          <h3 className="mb-1">{user_info?.display_name || 'Anonymous Tutor'}</h3>
          {extractedInfo && (
            <>
              <div className="text-muted mb-2">{extractedInfo.education}</div>
              <div className="mb-2"><b>Graduation:</b> {extractedInfo.graduation || '-'}</div>
              <div className="mb-2"><b>Experience:</b> {extractedInfo.experience_years || '-'} years</div>
              <div className="mb-2"><b>Subjects:</b> {Array.isArray(extractedInfo.subjects_to_teach) ? extractedInfo.subjects_to_teach.join(', ') : '-'}</div>
            </>
          )}
        </div>
        {highlightSection && (
          <div className="mt-4">
            <h5 className="mb-3" style={{ borderBottom: '1px solid #eee', paddingBottom: 4 }}>{highlightSection.section_info.section_title}</h5>
            <ul className="list-unstyled">
              {(highlightSection as Section)?.questions.slice(0, 3).map((q: Question) => (
                <li key={q.question_id} className="mb-2">
                  <span className="fw-bold">{q.question_text}:</span> <span>{q.answer_info.answer_text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default TutorQuestionnaireDetailPage;