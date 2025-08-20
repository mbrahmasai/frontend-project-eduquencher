import React, { useState, useEffect, act } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../../core/common/Breadcrumb/breadcrumb";
import { all_routes } from "../../router/all_routes";
import { useAuth } from "../../../context/AuthContext";
import apiService from "../../../services/api/api.service";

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
    | "calendar";
  options?: QuestionOption[];
};

interface QuestionnaireProps {
  uqId: string;
  templateId?: string; // Optional if you want to pass templateId directly
  onComplete?: () => void;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ uqId, templateId, onComplete }) => {
  const { user, apiUser, idToken, activeRole } = useAuth();
  const [sections, setSections] = useState<any[]>([]);
  const navigate = useNavigate();
  console.log('uqid',uqId);

  const fetchSection = async () => {
    if (!idToken) return;
    try {
      const res = await apiService.getQuestionnaireSections(
        templateId || '',
        idToken || ""
      );
      console.log("Sections fetched:", res);

      setSections(res);
    } catch (error) {
      console.error("API error:", error);
    }
  };
  useEffect(() => {
    fetchSection();
  }, [idToken, activeRole, templateId]);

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
      await apiService.saveQuestionnaireAnswers(AnsuqId, { answers: allAnswersArr }, idToken || "");
      await apiService.submitQuestionnaireAnswers(AnsuqId, { answers: allAnswersArr }, idToken || "");
      // After submit, check progress
      const progress = await apiService.getQuestionnaireProgress(AnsuqId, idToken || "");
      if (progress?.overall_progress?.completion_percentage === 100) {
        // Notify parent to recheck progress
        if (onComplete) onComplete();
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
    const sectionIdx = currentStep - 1;
    const sectionQuestions = sections[sectionIdx]?.questions || [];
    interface Answer {
      questionId: string | number;
      answer_text: string;
    }

    // Validate required fields
    const sectionErrors: Record<string | number, boolean> = {};
    let hasError = false;
    sectionQuestions.forEach((q: Question, qIdx: number) => {
      if (q.is_required) {
        const key: string | number = q.id ?? qIdx;
        let answer: any = allAnswers[sectionIdx]?.[key];
        if (q.type === "multi-select" && Array.isArray(answer)) {
          if (!answer || answer.length === 0) {
            sectionErrors[key] = true;
            hasError = true;
          }
        } else if (q.type === "file") {
          if (!answer) {
            sectionErrors[key] = true;
            hasError = true;
          }
        } else {
          if (!answer || String(answer).trim() === "") {
            sectionErrors[key] = true;
            hasError = true;
          }
        }
      }
    });
    setRequiredErrors((prev) => ({ ...prev, [sectionIdx]: sectionErrors }));
    if (hasError) {
      // Do not proceed if errors
      return;
    }

    const answersArr: Answer[] = sectionQuestions
      .map((q: Question, qIdx: number): Answer => {
        const key: string | number = q.id ?? qIdx;
        let answer: any = allAnswers[sectionIdx]?.[key];
        // For multi-select, join array to string
        if (Array.isArray(answer)) answer = answer.join(", ");
        return {
          questionId: q.id as string | number,
          answer_text: answer ?? "",
        };
      })
      .filter((ans: Answer) => ans.questionId);
    // Call save API
    apiService
      .saveQuestionnaireAnswers(AnsuqId, { answers: answersArr }, idToken || "")
      .then((res: any) => {
        // Optionally show success message
        console.log("Answers saved:", res);
        setCurrentStep(currentStep + 1);
      })
      .catch((err: any) => {
        console.error("Save answers error:", err);
        // Optionally show error message
      });
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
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
                              const sectionIdx = currentStep - 1;
                              const key = q.id ?? qIdx;
                              const error = requiredErrors[sectionIdx]?.[key];
                              return (
                                <div key={qIdx} className="col-md-6 mb-3">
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
                                    {q.type === "text" && (
                                      <>
                                        <input
                                          type="text"
                                          className="form-control"
                                          placeholder={q.text || "Enter text"}
                                          title={q.text}
                                          value={allAnswers[sectionIdx]?.[key] || ""}
                                          onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
                                        />
                                        {error && <div className="text-danger small mt-1">This field is required.</div>}
                                      </>
                                    )}
                                    {q.type === "calendar" && (
                                      <>
                                        <input
                                          type="datetime-local"
                                          className="form-control"
                                          placeholder={q.text || "Select date"}
                                          title={q.text}
                                          value={allAnswers[sectionIdx]?.[key] || ""}
                                          onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
                                        />
                                        {error && <div className="text-danger small mt-1">This field is required.</div>}
                                      </>
                                    )}
                                    {q.type === "number" && (
                                      <>
                                        <input
                                          type="number"
                                          className="form-control"
                                          placeholder={q.text || "Enter number"}
                                          title={q.text}
                                          value={allAnswers[sectionIdx]?.[key] || ""}
                                          onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
                                        />
                                        {error && <div className="text-danger small mt-1">This field is required.</div>}
                                      </>
                                    )}
                                    {q.type === "textarea" && (
                                      <div className="col-12 mb-3">
                                        <div className="input-block">
                                          <textarea
                                            className="form-control"
                                            placeholder={q.text || "Enter your answer"}
                                            title={q.text}
                                            rows={5}
                                            value={allAnswers[sectionIdx]?.[key] || ""}
                                            onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
                                          />
                                          {error && <div className="text-danger small mt-1">This field is required.</div>}
                                        </div>
                                      </div>
                                    )}
                                    {q.type === "multi-select" && (
                                      <>
                                        <div className="d-flex flex-wrap gap-2">
                                          {(q.options || []).map((opt: QuestionOption, optIdx: number) => {
                                            const checked = (allAnswers[sectionIdx]?.[key] || []).includes(opt.value);
                                            return (
                                              <div key={optIdx} className="form-check form-check-inline">
                                                <input
                                                  className="form-check-input"
                                                  type="checkbox"
                                                  id={`multi-checkbox-${sectionIdx}-${qIdx}-${optIdx}`}
                                                  value={opt.value}
                                                  name={`multi-checkbox-${sectionIdx}-${qIdx}`}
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
                                                <label className="form-check-label" htmlFor={`multi-checkbox-${sectionIdx}-${qIdx}-${optIdx}`}>{opt.label}</label>
                                              </div>
                                            );
                                          })}
                                        </div>
                                        {error && <div className="text-danger small mt-1">This field is required.</div>}
                                      </>
                                    )}
                                    {q.type === "radio" && (
                                      <>
                                        <div>
                                          {(q.options || []).map((opt: QuestionOption, optIdx: number) => (
                                            <div key={optIdx} className="form-check">
                                              <input
                                                className="form-check-input"
                                                type="radio"
                                                name={`radio-${sectionIdx}-${qIdx}`}
                                                value={opt.value}
                                                id={`radio-${sectionIdx}-${qIdx}-${optIdx}`}
                                                checked={allAnswers[sectionIdx]?.[key] === opt.value}
                                                onChange={e => handleInputChange(sectionIdx, key, opt.value)}
                                              />
                                              <label className="form-check-label" htmlFor={`radio-${sectionIdx}-${qIdx}-${optIdx}`}>{opt.label}</label>
                                            </div>
                                          ))}
                                        </div>
                                        {error && <div className="text-danger small mt-1">This field is required.</div>}
                                      </>
                                    )}
                                    {q.type === "drop-down" && (
                                      <>
                                        <select
                                          className="form-control"
                                          id={`dropdown-${sectionIdx}-${qIdx}`}
                                          aria-label={q.text}
                                          value={allAnswers[sectionIdx]?.[key] || ""}
                                          onChange={e => handleInputChange(sectionIdx, key, e.target.value)}
                                        >
                                          <option value="">Select</option>
                                          {(q.options || []).map((opt: QuestionOption, optIdx: number) => (
                                            <option key={optIdx} value={opt.value}>{opt.label}</option>
                                          ))}
                                        </select>
                                        {error && <div className="text-danger small mt-1">This field is required.</div>}
                                      </>
                                    )}
                                    {q.type === "file" && (
                                      <div className="input-block">
                                        <label className="form-label" htmlFor={`file-${sectionIdx}-${qIdx}`}>
                                          {q.text}
                                          {q.is_required && (
                                            <span className="text-danger ms-1">*</span>
                                          )}
                                        </label>
                                        <div className="d-flex align-items-center gap-2">
                                          <input
                                            type="file"
                                            className="form-control"
                                            id={`file-${sectionIdx}-${qIdx}`}
                                            title={q.text}
                                            style={{ maxWidth: "70%" }}
                                            onChange={e => handleInputChange(sectionIdx, key, e.target.files?.[0] || null)}
                                          />
                                          <label htmlFor={`file-${sectionIdx}-${qIdx}`} className="btn btn-outline-secondary mb-0" style={{ cursor: "pointer" }}>
                                            Upload
                                          </label>
                                        </div>
                                        <small className="text-muted">Accepted formats: PDF, DOC, JPG, PNG, etc.</small>
                                        {error && <div className="text-danger small mt-1">This field is required.</div>}
                                      </div>
                                    )}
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
    </form>
  );
};

export default Questionnaire;
