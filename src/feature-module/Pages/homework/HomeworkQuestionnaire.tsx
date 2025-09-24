import React from "react";
// ⬇️ Update this path to your actual Questionnaire file location
// e.g. "../../../feature-module/Questionnaire/Questionnaire"
import Questionnaire from "../../Main/Quesstionnaires/QuestionnaireStatic";

const HomeworkQuestionnaire = () => {
  return (
    <section className="container py-4">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <h2 className="mb-2 text-center">Tutoring Intake</h2>
          <p className="text-muted text-center mb-4">
            Answer a few quick questions so we can match you with the right help.
          </p>

          {/* 
            uqId: unique id for this user’s questionnaire instance
            templateId: your backend should return the 3-question template for this id
          */}
          <Questionnaire
            uqId="uq_tutoring_needs_001"
            templateId="tmpl_tutoring_basic"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeworkQuestionnaire;
