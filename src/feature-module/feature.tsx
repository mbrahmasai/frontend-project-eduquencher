import { Outlet, useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import Header from "../core/common/header/header";
import BackToTop from "../core/common/backtotop/backToTop";
import Footer from "../feature-module/HomePages/home-three/footer";
import CommonSidebar from "./student/common/CommonSidebar";
import ProfileCard from "./student/common/profileCard";
import { useAuth } from "../context/AuthContext";
import DashboardHeader from "../core/common/dashboardHeader/header";
import QuestionnaireForm from "../feature-module/Main/Quesstionnaires/Questionnaire";
import apiService from "../services/api/api.service";
import { Breadcrumb } from "antd";


const Feature = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, apiUser, activeRole, idToken } = useAuth();
  const [showSidebar, setShowSidebar] = useState(false);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [questionnaireUqId, setQuestionnaireUqId] = useState<string | null>(null);
  const [templateId, setTemplateId] = useState<string | null>(null);

  console.log("User in Feature:", apiUser, "Active Role:", activeRole);

  // Use activeRole directly for UI logic

  const fetchUserData = async () => {
    if (!user || !activeRole || activeRole === 'User') {
      setShowSidebar(false);
      setShowProfileCard(false);
      setShowQuestionnaire(false);
      setQuestionnaireUqId(null);
      return;
    }

    // Step 1: Get questionnaire template ID for activeRole
    let templateType = activeRole.toLowerCase();
    let templateId = '';
    try {
      // const token = user?.accessToken || '';
      const templatesRes = await apiService.getQuestionnaireTemplates(idToken || '');
      const templates = templatesRes?.templates || [];
      console.log('Templates:', templates);
      const foundTemplate = templates.find((tpl: any) => tpl.type === templateType);
      console.log('Found Template:', foundTemplate);
      if (foundTemplate) {
        templateId = foundTemplate.id;
        setTemplateId(templateId);
      }
    } catch (err) {
      setShowSidebar(false);
      setShowProfileCard(false);
      setShowQuestionnaire(true);
      setQuestionnaireUqId(null);
      return;
    }

    // Step 2: Start questionnaire to get unique uqId
    let uqId = '';
    try {

      if (templateId) {
        const startRes = await apiService.startQuestionnaireTemplate(templateId, idToken  || '');
        uqId = startRes?.id;
      }
    } catch (err) {
      setShowSidebar(false);
      setShowProfileCard(false);
      setShowQuestionnaire(true);
      setQuestionnaireUqId(null);
      return;
    }

    // Step 3: Check questionnaire progress
    if (!uqId) {
      setShowSidebar(false);
      setShowProfileCard(false);
      setShowQuestionnaire(true);
      setQuestionnaireUqId(null);
      return;
    }
    try {
      // const token = user?.accessToken || '';
      const progress = await apiService.getQuestionnaireProgress(uqId, idToken || '');
      setQuestionnaireUqId(uqId);
      // Use overall_progress.completion_percentage === 100 to determine completion
      if (progress?.overall_progress?.completion_percentage === 100) {
        setShowSidebar(true);
        setShowProfileCard(true);
        setShowQuestionnaire(false);
      } else {
        setShowSidebar(false);
        setShowProfileCard(false);
        setShowQuestionnaire(true);
      }
    } catch (err) {
      setShowSidebar(false);
      setShowProfileCard(false);
      setShowQuestionnaire(true);
      setQuestionnaireUqId(uqId);
    }
  }
      // Assuming you have a function to fetch user data

  useEffect(() => {
    fetchUserData();
    // eslint-disable-next-line
  }, [user, activeRole]);

  // Callback to recheck progress after questionnaire completion
  const handleQuestionnaireComplete = () => {
    fetchUserData();
  };

  return (
    <>
      <div className="main-wrapper">
        {user ? (
          <>
            <DashboardHeader  />
          </>
        ) : (
          <Header />
        )}
        <div className="container">
          {/* Show questionnaire if required, otherwise show profile/sidebar */}
          {showQuestionnaire ? (
            typeof questionnaireUqId === "string"
              ? <QuestionnaireForm uqId={questionnaireUqId} templateId={templateId ?? undefined} onComplete={handleQuestionnaireComplete} />
              : null
          ) : (
            <>
            <Breadcrumb
              items={[
                {
                  title: `${activeRole} Dashboard`,
                },
              ]}
            />
              {/* {showProfileCard ? <ProfileCard  /> : null} */}
              <div className="row">
                {showSidebar ? <CommonSidebar  /> : null}
                <div className={showSidebar ? "col-lg-9" : "col-12"}>
                  <Outlet />
                </div>
              </div>
            </>
          )}
        </div>
        <Footer />
        <BackToTop />
      </div>
    </>
  );
};

export default Feature;
