import React, { useState, useEffect, act } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../../core/common/Breadcrumb/breadcrumb";
import { all_routes } from "../../router/all_routes";
import { useAuth } from "../../../context/AuthContext";
import apiService from "../../../services/api/api.service";

type SectionTemplate = { section: { title: string }; questions: Question[] };

// Shared "Tutoring Needs" section (your exact questions)
const TUTORING_NEEDS_SECTION: SectionTemplate = {
  section: { title: "Tutoring Needs" },
  questions: [
    {
      id: "grade_level",
      text: "Tell us your grade level",
      type: "drop-down",
      is_required: true,
      options: [
        { value: "9", label: "Grade 9" },
        { value: "10", label: "Grade 10" },
        { value: "11", label: "Grade 11" },
        { value: "12", label: "Grade 12" },
        { value: "college", label: "College" }
      ]
    },
    {
      id: "subject_help",
      text: "Which subject do you need the most help with?",
      type: "radio",
      is_required: true,
      options: [
        { value: "math", label: "Math" },
        { value: "english", label: "English" },
        { value: "science", label: "Science" }
      ]
    },
    {
      id: "test_prep",
      text: "Need test preparation?",
      type: "radio",
      is_required: true,
      options: [
        { value: "yes", label: "Yes" },
        { value: "no", label: "No" }
      ]
    }
  ]
};

// Plan-specific scheduling sections
const TRIAL_SCHEDULE: SectionTemplate = {
  section: { title: "Pick Your Trial Date" },
  questions: [
    {
      id: "trial_date",
      text: "Choose your trial date",
      type: "date",      // ← trial uses calendar
      is_required: true
    }
  ]
};

const BASIC_SCHEDULE: SectionTemplate = {
  section: { title: "Weekly Schedule" },
  questions: [
    {
      id: "weekday",
      text: "Choose your weekly day",
      type: "weekday",       // ← weekday picker
      is_required: true,
      weekday_limit: 1
    }
  ]
};

const ESSENTIAL_SCHEDULE: SectionTemplate = {
  section: { title: "Weekly Schedule" },
  questions: [
    {
      id: "weekdays",
      text: "Choose two weekly days",
      type: "weekday",
      is_required: true,
      weekday_limit: 2
    }
  ]
};

const STANDARD_SCHEDULE: SectionTemplate = {
  section: { title: "Weekly Schedule" },
  questions: [
    {
      id: "weekdays",
      text: "Choose three weekly days",
      type: "weekday",
      is_required: true,
      weekday_limit: 3
    }
  ]
};

// Full mock templates per plan (Tutoring Needs + plan scheduling)
const MOCK_TEMPLATES: Record<string, SectionTemplate[]> = {
  tmpl_trial:    [TUTORING_NEEDS_SECTION, TRIAL_SCHEDULE],
  tmpl_basic:    [TUTORING_NEEDS_SECTION, BASIC_SCHEDULE],
  tmpl_essential:[TUTORING_NEEDS_SECTION, ESSENTIAL_SCHEDULE],
  tmpl_standard: [TUTORING_NEEDS_SECTION, STANDARD_SCHEDULE],
  // Premium: no scheduling question — just Tutoring Needs
  tmpl_premium:  [TUTORING_NEEDS_SECTION]
};


// Define Question and QuestionOption types
type QuestionOption = {
  value: string;
  label: string;
};

type Question = {
  id?: string | number;
  text: string;
  is_required?: boolean;
  type:
    | "text"
    | "number"
    | "textarea"
    | "multi-select"
    | "radio"
    | "drop-down"
    | "file"
    | "calendar"
    | "image"
    | "weekday"
    | "date";
  options?: QuestionOption[];
  value?: string; // Add this line to support image questions
  label?: string; // Add this line to fix the error
  ease_read_only?: boolean; // Add this line to support read-only fields
  is_readonly?: boolean; // Add this line to fix the error
  weekday_limit?: number; // For weekday type, max days selectable
};

interface QuestionnaireProps {
  uqId: string;
  templateId?: string; // Optional if you want to pass templateId directly
  onComplete?: () => void;
}

const QuestionnaireStatic: React.FC<QuestionnaireProps> = ({ uqId, templateId, onComplete }) => {
  // const { apiUser } = useAuth();
  // Get display name and email from apiUser
  const { user, apiUser, idToken, activeRole } = useAuth();

  const displayName = apiUser?.data?.display_name || apiUser?.data?.fullName || '';
  const email = apiUser?.data?.email || user?.email || '';
  const [sections, setSections] = useState<any[]>([]);
  const [zoomedImage, setZoomedImage] = React.useState<string | null>(null);
  // Zoom modal state
  const [zoomScale, setZoomScale] = React.useState(1);
  const [zoomPos, setZoomPos] = React.useState({ x: 0, y: 0 });
  const [dragging, setDragging] = React.useState(false);
  const [dragStart, setDragStart] = React.useState<{ x: number; y: number } | null>(null);
  
  const navigate = useNavigate();
  console.log('uqid',uqId);

const fetchSection = async () => {
  const key = (templateId || "").toLowerCase();
  const mock = MOCK_TEMPLATES[key] ?? MOCK_TEMPLATES["tmpl_standard"];
  setSections(mock);
};

  // After fetching progress, merge saved answers into allAnswers and uploadedFiles
  const fetchProgressAndAnswers = async () => {
    if (!idToken || !AnsuqId) return;
    try {
      const progress = await apiService.getQuestionnaireProgress(AnsuqId, idToken || "");
      console.log("Progress fetched:", progress);
      if (progress?.sections) {
        const answersBySection: Record<number, Record<string | number, any>> = {};
        const filesByKey: Record<string, { url: string; name: string; type: string; size: number }> = {};
        progress.sections.forEach((sectionObj: any, sectionIdx: number) => {
          const questions = sectionObj.questions || [];
          questions.forEach((q: any, qIdx: number) => {
            const key = q.id ?? qIdx;
            const saved = q.saved_answer;
            if (saved) {
              answersBySection[sectionIdx] = answersBySection[sectionIdx] || {};
              answersBySection[sectionIdx][key] = saved.answer_text;
              if (q.type === 'file' && saved.answer_text && saved.answer_text !== '{}') {
                filesByKey[`${sectionIdx}-${key}`] = {
                  url: saved.answer_text,
                  name: saved.answer_text.split('/').pop() || 'File',
                  type: '',
                  size: 0
                };
              }
            }
          });
        });
        setAllAnswers(answersBySection);
        setUploadedFiles(filesByKey);
      }
    } catch (err) {
      console.error('Progress fetch error:', err);
    }
  };

  useEffect(() => {
    fetchSection();
  }, [idToken, activeRole, templateId]);


  // Auto-fill full name and email into allAnswers when sections/questions are loaded
  useEffect(() => {
    if (sections.length > 0) {
      //fetchProgressAndAnswers();

      setAllAnswers(prev => {
        const updated = { ...prev };
        sections.forEach((sectionObj, sectionIdx) => {
          (sectionObj.questions || []).forEach((q: Question, qIdx: number) => {
            const key = q.id ?? qIdx;
            if (q.type === "text") {
              if (q.text && q.text.toLowerCase().includes("full name")) {
                updated[sectionIdx] = updated[sectionIdx] || {};
                updated[sectionIdx][key] = displayName;
              }
              if (q.text && q.text.toLowerCase().includes("email")) {
                updated[sectionIdx] = updated[sectionIdx] || {};
                updated[sectionIdx][key] = email;
              }
            }
          });
        });
        return updated;
      });
    }
  }, [sections, displayName, email]);

  // Use uqId for saving answers as well
  const AnsuqId = uqId;
  const [currentStep, setCurrentStep] = useState(1);
  // Store answers for all sections/questions
  const [allAnswers, setAllAnswers] = useState<
    Record<number, Record<string | number, any>>
  >({});
  // Track required field errors per section
  const [requiredErrors, setRequiredErrors] = useState<Record<number, Record<string | number, boolean>>>({});

  // Handle input change for a question
  const handleInputChange = (
    sectionIdx: number,
    questionId: string | number,
    value: any
  ) => {
    setAllAnswers((prev) => ({
      ...prev,
      [sectionIdx]: {
        ...(prev[sectionIdx] || {}),
        [questionId]: value,
      },
    }));
    // Clear error for this field if value is filled
    setRequiredErrors((prev) => {
      const sectionErrors = { ...(prev[sectionIdx] || {}) };
      if (value && (Array.isArray(value) ? value.length > 0 : String(value).trim() !== "")) {
        sectionErrors[questionId] = false;
      }
      return { ...prev, [sectionIdx]: sectionErrors };
    });
  };

  // Save answers for current section before moving to next
  // Submit all answers for all sections
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    interface Answer {
      questionId: string | number;
      answer_text: string;
    }
    // Collect all answers from all sections
    const allAnswersArr: Answer[] = [];
    sections.forEach((sectionObj: any, sectionIdx: number) => {
      const questions = sectionObj.questions || [];
      questions.forEach((q: Question, qIdx: number) => {
        const key: string | number = q.id ?? qIdx;
        let answer: any = allAnswers[sectionIdx]?.[key];
        if (Array.isArray(answer)) answer = answer.join(", ");
        if (q.id) {
          allAnswersArr.push({
            questionId: String(q.id),
            answer_text: answer ?? "",
          });
        }
      });
    });

    try {
      //await apiService.saveQuestionnaireAnswers(AnsuqId, { answers: allAnswersArr }, idToken || "");
      //await apiService.submitQuestionnaireAnswers(AnsuqId, { answers: allAnswersArr }, idToken || "");
      // After submit, check progress
      const progress = await apiService.getQuestionnaireProgress(AnsuqId, idToken || "");
      if (progress?.overall_progress?.completion_percentage === 100) {
        // Notify parent to recheck progress
        if (onComplete) onComplete();
        // Navigate to dashboard based on role
        if (activeRole.toLowerCase() === 'learner') {
          navigate(all_routes.studentDashboard);
        } else if (activeRole.toLowerCase() === 'tutor') {
          navigate(all_routes.tutordashboard);
        } else if (activeRole.toLowerCase() === 'professional') {
          navigate(all_routes.professionalDashboard);
        } else {
          navigate(all_routes.homethree); // fallback
        }
      } else {
        // Optionally show error or stay on form
        alert("Please complete all required questions.");
      }
    } catch (err) {
      console.error("Submit answers error:", err);
      alert("Error submitting questionnaire. Please try again.");
    }
  };

  const handleNext = () => {
    // const sectionIdx = currentStep - 1;
    // const sectionQuestions = sections[sectionIdx]?.questions || [];
    // interface Answer {
    //   questionId: string | number;
    //   answer_text: string;
    // }

    // // Ensure readonly fields are present in allAnswers before validation
    // sectionQuestions.forEach((q: Question, qIdx: number) => {
    //   const key: string | number = q.id ?? qIdx;
    //   const isReadOnly = !!q.is_readonly;
    //   let answer: any = allAnswers[sectionIdx]?.[key];
    //   if (isReadOnly && (!answer || String(answer).trim() === "")) {
    //     // Autofill value for readonly fields
    //     if (q.text && q.text.toLowerCase().includes("full name")) {
    //       handleInputChange(sectionIdx, key, displayName);
    //     } else if (q.text && q.text.toLowerCase().includes("email")) {
    //       handleInputChange(sectionIdx, key, email);
    //     }
    //   }
    // });

    // // Validate required fields
    // const sectionErrors: Record<string | number, boolean> = {};
    // let hasError = false;
    // sectionQuestions.forEach((q: Question, qIdx: number) => {
    //   if (q.is_required) {
    //     const key: string | number = q.id ?? qIdx;
    //     let answer: any = allAnswers[sectionIdx]?.[key];
    //     const isReadOnly = !!q.is_readonly;
    //     // If readonly and missing, use autofill value for validation
    //     if (!answer || String(answer).trim() === "") {
    //       if (q.text && q.text.toLowerCase().includes("full name")) {
    //         answer = displayName;
    //       } else if (q.text && q.text.toLowerCase().includes("email")) {
    //         answer = email;
    //       }
    //     }
    //     if (q.type === "multi-select" && Array.isArray(answer)) {
    //       if (!answer || answer.length === 0) {
    //         sectionErrors[key] = true;
    //         hasError = true;
    //       }
    //     } else if (q.type === "file") {
    //       if (!answer) {
    //         sectionErrors[key] = true;
    //         hasError = true;
    //       }
    //     } else {
    //       if (!answer || String(answer).trim() === "") {
    //         sectionErrors[key] = true;
    //         hasError = true;
    //       }
    //     }
    //   }
    // });
    // setRequiredErrors((prev) => ({ ...prev, [sectionIdx]: sectionErrors }));
    // if (hasError) {
    //   // Do not proceed if errors
    //   return;
    // }

    // const answersArr: Answer[] = sectionQuestions
    //   .map((q: Question, qIdx: number): Answer => {
    //     const key: string | number = q.id ?? qIdx;
    //     let answer: any = allAnswers[sectionIdx]?.[key];
    //     if (Array.isArray(answer)) answer = answer.join(", ");
    //     return {
    //       questionId: q.id as string | number,
    //       answer_text: answer ?? "",
    //     };
    //   })
    //   .filter((ans: Answer) => ans.questionId);
    // // Call save API
    // apiService
    //   .saveQuestionnaireAnswers(AnsuqId, { answers: answersArr }, idToken || "")
    //   .then((res: any) => {
    //     // Optionally show success message
    //     console.log("Answers saved:", res);
    //     setCurrentStep(currentStep + 1);
    //   })
    //   .catch((err: any) => {
    //     console.error("Save answers error:", err);
    //     // Optionally show error message
    //   });
      console.log("Answers saved");
      setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const allowedTypes = [
    'image/png',
    'image/jpeg',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/doc'
  ];

  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalMessage, setModalMessage] = React.useState('');
  const [modalType, setModalType] = React.useState('error');
  const [uploadingFileIdx, setUploadingFileIdx] = React.useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = React.useState<{ [key: string]: { url: string; name: string; type: string; size: number } }>({});

  const handleFileUpload = async (
    sectionIdx: number,
    questionId: string | number,
    file: File
  ) => {
    if (!allowedTypes.includes(file.type)) {
      setModalMessage('This file type is not allowed. Please upload a PNG, JPG, DOC or PDF.');
      setModalType('error');
      setModalOpen(true);
      return;
    }
    setUploadingFileIdx(`${sectionIdx}-${questionId}`);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('uploadType', 'questionnaire-file');
      formData.append('isPublic', 'true');
      formData.append('generateThumbnail', 'false');
      formData.append('metadata', JSON.stringify({ description: 'Questionnaire file upload' }));
      const uploadRes = await apiService.processUpload(formData, idToken || "");
      handleInputChange(sectionIdx, questionId, uploadRes.fileUrl || uploadRes.fileKey);
      setUploadedFiles(prev => ({
        ...prev,
        [`${sectionIdx}-${questionId}`]: {
          url: uploadRes.fileUrl || uploadRes.fileKey,
          name: file.name,
          type: file.type,
          size: file.size
        }
      }));
    } catch (err) {
      let errorMsg = 'File upload error.';
      if (typeof err === 'object' && err && 'message' in err && typeof err.message === 'string' && err.message.includes('not allowed')) {
        errorMsg = 'This file type is not allowed. Please upload a PNG, JPG, or PDF.';
      }
      setModalMessage(errorMsg);
      setModalType('error');
      setModalOpen(true);
      console.error('File upload error:', err);
    } finally {
      setUploadingFileIdx(null);
    }
  };

  // Render question based on type
  const renderQuestion = (question: Question) => {
    const sectionIdx = currentStep - 1;
    const key = question.id ?? 0;
    const error = requiredErrors[sectionIdx]?.[key];

    const isReadOnly = !!question.is_readonly;
    switch (question.type) {
      case "text": {
        // Auto-fill full name and email
        let autoValue = allAnswers[sectionIdx]?.[key] || "";
        if (question.text && question.text.toLowerCase().includes("full name") && !autoValue) {
          autoValue = displayName;
        }
        if (question.text && question.text.toLowerCase().includes("email") && !autoValue) {
          autoValue = email;
        }
        return (
          <>
            <input
              type="text"
              className="form-control"
              placeholder={question.text || "Enter text"}
              title={question.text}
              value={autoValue}
              onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
              readOnly={isReadOnly}
              style={isReadOnly ? { backgroundColor: '#f0f0f0' } : {}}
            />
            {error && <div className="text-danger small mt-1">This field is required.</div>}
          </>
        );
      }
      case "calendar":
        return (
          <>
            <input
              type="datetime-local"
              className="form-control"
              placeholder={question.text || "Select date"}
              title={question.text}
              value={allAnswers[sectionIdx]?.[key] || ""}
              onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
              readOnly={isReadOnly}
              style={isReadOnly ? { backgroundColor: '#f0f0f0' } : {}}
            />
            {error && <div className="text-danger small mt-1">This field is required.</div>}
          </>
        );
        case "date": {
          // Weekday-only date picker (Mon–Fri)
          const val = allAnswers[sectionIdx]?.[key] || "";
          const isWeekend = (yyyy_mm_dd: string) => {
            if (!yyyy_mm_dd) return false;
            const d = new Date(yyyy_mm_dd + "T00:00:00");
            const day = d.getDay(); // 0=Sun, 6=Sat
            return day === 0 || day === 6;
          };

          const onDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const v = e.target.value;
            const input = e.target as HTMLInputElement;
            if (v && isWeekend(v)) {
              // Block weekends and show a native validation message
              input.setCustomValidity("Please choose a weekday (Mon–Fri).");
              input.reportValidity();
              return; // do NOT update state
            }
            input.setCustomValidity("");
            handleInputChange(sectionIdx, key, v);
          };

          return (
            <>
              <input
                type="date"
                className="form-control"
                placeholder={question.text || "Select a weekday"}
                title={question.text}
                value={val}
                onChange={onDateChange}
                readOnly={isReadOnly}
                style={isReadOnly ? { backgroundColor: "#f0f0f0" } : {}}
              />
              {error && (
                <div className="text-danger small mt-1">This field is required.</div>
              )}
            </>
          );
        }
      case "weekday": {
          const limit =
            typeof (question as any).weekday_limit === "number"
              ? (question as any).weekday_limit
              : 1; // default: pick up to 1 day

          const picked: string[] = Array.isArray(allAnswers[sectionIdx]?.[key])
            ? allAnswers[sectionIdx][key]
            : [];

          const weekdays = [
            { value: "mon", label: "Monday" },
            { value: "tue", label: "Tuesday" },
            { value: "wed", label: "Wednesday" },
            { value: "thu", label: "Thursday" },
            { value: "fri", label: "Friday" },
          ];

          const toggle = (val: string, checked: boolean) => {
            if (checked) {
              if (picked.includes(val)) return;
              if (picked.length >= limit) return; // enforce max
              handleInputChange(sectionIdx, key, [...picked, val]);
            } else {
              handleInputChange(sectionIdx, key, picked.filter((v) => v !== val));
            }
          };

          return (
            <>
              <div className="d-flex flex-wrap gap-3">
                {weekdays.map((wd) => (
                  <div key={wd.value} className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`wd-${sectionIdx}-${key}-${wd.value}`}
                      checked={picked.includes(wd.value)}
                      disabled={picked.length >= limit && !picked.includes(wd.value)}
                      onChange={(e) => toggle(wd.value, e.target.checked)}
                      readOnly={isReadOnly}
                    />
                    <label className="form-check-label" htmlFor={`wd-${sectionIdx}-${key}-${wd.value}`}>
                      {wd.label}
                    </label>
                  </div>
                ))}
              </div>
              <small className="text-muted">Select up to {limit} weekday{limit > 1 ? "s" : ""} (Mon–Fri).</small>
              {error && <div className="text-danger small mt-1">This field is required.</div>}
            </>
          );
        }
      case "number":
        return (
          <>
            <input
              type="number"
              className="form-control"
              placeholder={question.text || "Enter number"}
              title={question.text}
              value={allAnswers[sectionIdx]?.[key] || ""}
              onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
              readOnly={isReadOnly}
              style={isReadOnly ? { backgroundColor: '#f0f0f0' } : {}}
            />
            {error && <div className="text-danger small mt-1">This field is required.</div>}
          </>
        );
      case "textarea":
        return (
          <div className="col-12 mb-3">
            <div className="input-block">
              <textarea
                className="form-control"
                placeholder={question.text || "Enter your answer"}
                title={question.text}
                rows={5}
                value={allAnswers[sectionIdx]?.[key] || ""}
                onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
                readOnly={isReadOnly}
                style={isReadOnly ? { backgroundColor: '#f0f0f0' } : {}}
              />
              {error && <div className="text-danger small mt-1">This field is required.</div>}
            </div>
          </div>
        );
      case "multi-select":
        return (
          <>
            <div className="d-flex flex-wrap gap-2">
              {(question.options || []).map((opt: QuestionOption, optIdx: number) => {
                const checked = (allAnswers[sectionIdx]?.[key] || []).includes(opt.value);
                return (
                  <div key={optIdx} className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`multi-checkbox-${sectionIdx}-${optIdx}`}
                      value={opt.value}
                      name={`multi-checkbox-${sectionIdx}-${optIdx}`}
                      checked={checked}
                      onChange={e => {
                        const prev = allAnswers[sectionIdx]?.[key] || [];
                        let newArr;
                        if (e.target.checked) {
                          newArr = [...prev, opt.value];
                        } else {
                          newArr = prev.filter((v: any) => v !== opt.value);
                        }
                        handleInputChange(sectionIdx, key, newArr);
                      }}
                    />
                    <label className="form-check-label" htmlFor={`multi-checkbox-${sectionIdx}-${optIdx}`}>{opt.label}</label>
                  </div>
                );
              })}
            </div>
            {error && <div className="text-danger small mt-1">This field is required.</div>}
          </>
        );
      case "radio":
        return (
          <>
            <div>
              {(question.options || []).map((opt: QuestionOption, optIdx: number) => (
                <div key={optIdx} className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name={`radio-${sectionIdx}-${optIdx}-${key}`}
                    value={opt.value}
                    id={`radio-${sectionIdx}-${optIdx}-${key}`}
                    checked={allAnswers[sectionIdx]?.[key] === opt.value}
                    onChange={e => handleInputChange(sectionIdx, key, opt.value)}
                  />
                  <label className="form-check-label" htmlFor={`radio-${sectionIdx}-${optIdx}`}>{opt.label}</label>
                </div>
              ))}
            </div>
            {error && <div className="text-danger small mt-1">This field is required.</div>}
          </>
        );
      case "drop-down":
        return (
          <div className="position-relative">
            <select
              className="form-control pe-5"
              id={`dropdown-${sectionIdx}-${key}`}
              aria-label={question.text}
              value={typeof allAnswers[sectionIdx]?.[key] === "string" ? allAnswers[sectionIdx][key] : ""}
              onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
              style={isReadOnly ? { backgroundColor: '#f0f0f0', appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none' } : { appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none' }}
              disabled={isReadOnly}
            >
              <option value="">Select</option>
              {(question.options || []).map((opt: QuestionOption, optIdx: number) => (
                <option key={optIdx} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <span style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', fontSize: '1.25rem', color: '#6c757d' }}>
              ▼
            </span>
            {error && <div className="text-danger small mt-1">This field is required.</div>}
          </div>
        );
      case "file":
        const fileKey = `${sectionIdx}-${key}`;
        const uploadedFile = uploadedFiles[fileKey];
        return (
          <div className="input-block">
            <label className="form-label" htmlFor={`file-${sectionIdx}-${key}`}>
              {question.text}
              {question.is_required && (
                <span className="text-danger ms-1">*</span>
              )}
            </label>
            <div className="d-flex align-items-center gap-2">
              <input
                type="file"
                className="form-control"
                id={`file-${sectionIdx}-${key}`}
                title={question.text}
                style={{ maxWidth: "70%" }}
                onChange={async e => {
                  const file = e.target.files?.[0] || null;
                  if (file) {
                    await handleFileUpload(sectionIdx, key, file);
                  }
                }}
                disabled={uploadingFileIdx === fileKey}
              />
              <label htmlFor={`file-${sectionIdx}-${key}`} className="btn btn-outline-secondary mb-0" style={{ cursor: uploadingFileIdx === fileKey ? 'not-allowed' : 'pointer' }}>
                Upload
              </label>
              {uploadingFileIdx === fileKey && (
                <span className="ms-2 spinner-border spinner-border-sm text-primary" role="status" aria-hidden="true"></span>
              )}
            </div>
            <small className="text-muted">Accepted formats: PDF, DOC, JPG, PNG</small>
            {error && <div className="text-danger small mt-1">This field is required.</div>}
            {/* Improved uploaded file UI */}
            {uploadedFile && (
              <div className="mt-2 d-flex align-items-center gap-2 p-2 bg-light rounded">
                <i className="isax isax-document fs-20 text-secondary" />
                <a href={uploadedFile.url} target="_blank" rel="noopener noreferrer" className="fw-medium text-primary">
                  {uploadedFile.name}
                </a>
                <span className="badge bg-secondary ms-2">{(uploadedFile.size / 1024).toFixed(1)} KB</span>
                <span className="badge bg-info ms-2">{uploadedFile.type}</span>
              </div>
            )}
          </div>
        );
      case "image":
        // Use image URL from first option's value if available
        const imageUrl = question.options && question.options.length > 0 ? question.options[0].value : '';
        return (
          <div className="mb-3 w-100">
            {imageUrl ? (
              <>
                <img
                  src={imageUrl}
                  alt={question.text || 'Question Image'}
                  style={{ width: '70%', margin: 'auto', height: 'auto', objectFit: 'contain', borderRadius: '8px', boxShadow: '0 2px 8px #e3eaf7', cursor: 'zoom-in' }}
                  onClick={() => {
                    setZoomedImage(imageUrl);
                    setZoomScale(1);
                    setZoomPos({ x: 0, y: 0 });
                  }}
                />
                {zoomedImage && (
                  <div
                    className="modal fade show d-block"
                    tabIndex={-1}
                    style={{ background: 'rgba(0,0,0,0.7)', position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999 }}
                    onClick={e => {
                      // Only close if clicking outside image
                      if (e.target === e.currentTarget) setZoomedImage(null);
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                      <div style={{ position: 'relative', width: '90vw', height: '90vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <img
                          src={zoomedImage}
                          alt="Zoomed"
                          draggable={false}
                          style={{
                            transform: `scale(${zoomScale}) translate(${zoomPos.x}px, ${zoomPos.y}px)`,
                            transition: dragging ? 'none' : 'transform 0.2s',
                            maxWidth: '90vw',
                            maxHeight: '90vh',
                            borderRadius: '12px',
                            boxShadow: '0 4px 32px #000',
                            cursor: dragging ? 'grabbing' : 'grab',
                            userSelect: 'none',
                          }}
                          onMouseDown={e => {
                            setDragging(true);
                            setDragStart({ x: e.clientX, y: e.clientY });
                          }}
                          onMouseUp={() => setDragging(false)}
                          onMouseLeave={() => setDragging(false)}
                          onMouseMove={e => {
                            if (dragging && dragStart) {
                              setZoomPos(pos => ({
                                x: pos.x + (e.clientX - dragStart.x),
                                y: pos.y + (e.clientY - dragStart.y),
                              }));
                              setDragStart({ x: e.clientX, y: e.clientY });
                            }
                          }}
                          onWheel={e => {
                            e.preventDefault();
                            let newScale = zoomScale + (e.deltaY < 0 ? 0.1 : -0.1);
                            newScale = Math.max(1, Math.min(4, newScale));
                            setZoomScale(newScale);
                          }}
                        />
                        {/* Zoom controls */}
                        <div style={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 8 }}>
                          <button type="button" className="btn btn-light btn-sm" onClick={() => setZoomScale(s => Math.min(s + 0.2, 4))} title="Zoom In">+
                          </button>
                          <button type="button" className="btn btn-light btn-sm" onClick={() => setZoomScale(s => Math.max(s - 0.2, 1))} title="Zoom Out">-
                          </button>
                          <button type="button" className="btn btn-light btn-sm" onClick={() => { setZoomScale(1); setZoomPos({ x: 0, y: 0 }); }} title="Reset">⟳
                          </button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => setZoomedImage(null)} title="Close">×
                          </button>
                        </div>
                      </div>
                      <div className="text-white mt-2" style={{ fontSize: '1rem' }}>Use mouse wheel or buttons to zoom, drag to pan.</div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <span className="text-muted">No image available</span>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* <Breadcrumb title="Add New Course" /> */}
      <div className="content w-full">
        <div className="container w-full">
          <div className="row">
            <div className="col-lg-12 mx-auto">
              <div className="add-course-item">
                <div className="wizard">
                  {/* Navigation Steps */}
                  <ul className="form-wizard-steps" id="progressbar2">
                    {sections.map((sectionObj, idx) => (
                      <li
                        key={idx}
                        className={
                          currentStep === idx + 1
                            ? "progress-active"
                            : currentStep > idx + 1
                            ? "progress-activated"
                            : ""
                        }
                      >
                        <div className="profile-step">
                          <span className="dot-active mb-2">
                            <span className="number">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="tickmark">
                              <i className="fa-solid fa-check" />
                            </span>
                          </span>
                          <div className="step-section">
                            <p>
                              {sectionObj.section?.title ||
                                `Section ${idx + 1}`}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {/* Section Form */}
                  <div className="initialization-form-set">
                    {sections.length > 0 && (
                      <fieldset
                        className="form-inner wizard-form-card"
                        style={{ display: "block" }}
                      >
                        <div className="title">
                          <h5>{sections[currentStep - 1]?.section?.title}</h5>
                        </div>
                        <div className="row">
                          {(sections[currentStep - 1]?.questions || []).map(
                            (q: Question, qIdx: number) => {
                              // If section title is 'Agree Terms', use full width column
                              const isAgreeTerms = (sections[currentStep - 1]?.section?.title || '').toLowerCase().includes('agree terms');
                              return (
                                <div key={qIdx} className={isAgreeTerms ? 'col-12 mb-3' : 'col-md-6 mb-3'}>
                                  <div className="input-block">
                                    {/* Render label only once for all types except file */}
                                    {q.type !== "file" && (
                                      <label className="form-label">
                                        {q.text}
                                        {q.is_required && (
                                          <span className="text-danger ms-1">*</span>
                                        )}
                                      </label>
                                    )}
                                    {renderQuestion(q)}
                                  </div>
                                </div>
                              );
                            }
                          )}
                        </div>
                        {/* Navigation Buttons */}
                        <div className="add-form-btn widget-next-btn submit-btn d-flex justify-content-end mb-0">
                          <div className="btn-left">
                            {currentStep > 1 && (
                              <button
                                type="button"
                                className="btn btn-light main-btn prev_btns"
                                onClick={handlePrev}
                              >
                                <i className="isax isax-arrow-left-2 me-1" />
                                Prev
                              </button>
                            )}
                          </div>
                          <div className="btn-left">
                            {currentStep < sections.length ? (
                              <button
                                type="button"
                                className="btn main-btn next_btns"
                                onClick={handleNext}
                              >
                                Next{" "}
                                <i className="isax isax-arrow-right-3 ms-1" />
                              </button>
                            ) : (
                              <button
                                type="submit"
                                className="btn btn-secondary main-btn next_btns"
                              >
                                Submit
                              </button>
                            )}
                          </div>
                        </div>
                      </fieldset>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {modalOpen && (
        <div className="modal fade show d-block" tabIndex={-1} style={{ background: 'rgba(0,0,0,0.3)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-body text-center custom-modal-body">
                <span className={`avatar avatar-lg rounded-circle mb-2 ${modalType === 'success' ? 'bg-success-transparent' : 'bg-danger-transparent'}`}> 
                  <i className={`isax ${modalType === 'success' ? 'isax-tick-circle text-success' : 'isax-close-circle text-danger'} fs-24`} />
                </span>
                <div>
                  <h4 className="mb-2">{modalType === 'success' ? 'Success' : 'Error'}</h4>
                  <p className="mb-3">{modalMessage}</p>
                  <button className="btn btn-secondary rounded-pill" onClick={() => setModalOpen(false)}>
                    OK
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
};

export default QuestionnaireStatic;
