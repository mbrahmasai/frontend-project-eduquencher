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
  const { user, apiUser, activeRole, setActiveRole, idToken } = useAuth();
  const [showSidebar, setShowSidebar] = useState(false);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [questionnaireUqId, setQuestionnaireUqId] = useState<string | null>(null);
  const [templateId, setTemplateId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const isSessionRoute = location.pathname === '/session';

  console.log("User in Feature:", apiUser, "Active Role:", activeRole);

  // Use activeRole directly for UI logic

  const fetchUserData = async () => {
    if (!user || !activeRole || activeRole === 'user') {
      setShowSidebar(false);
      setShowProfileCard(false);
      setShowQuestionnaire(false);
      setQuestionnaireUqId(null);
      return;
    }
    // Skip questionnaire for professional role
    if (activeRole.toLowerCase() === 'professional') {
      setShowSidebar(true);
      setShowProfileCard(true);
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
    // Block navigation if user is not verified
    // if (user 
    //   // && (user.emailVerified === false && !user.providerData)
    // ) {
    //   setLoading(false);
    //   return;
    // }
    // On mount, check localStorage for activeRole and set it if found
    if (user && apiUser?.data?.subscription_plans?.length > 1) {
      const storedRole = localStorage.getItem('activeRole');
      if (storedRole) {
        setActiveRole(storedRole);
      } else {
        // Default to 'learner' if present, otherwise first available role
        const learnerRole = apiUser.data.subscription_plans.find((r: any) => r.name?.toLowerCase() === 'learner');
        if (learnerRole) {
          setActiveRole(learnerRole.name);
          localStorage.setItem('activeRole', learnerRole.name);
        } else {
          setActiveRole(apiUser.data.subscription_plans[0].name);
          localStorage.setItem('activeRole', apiUser.data.subscription_plans[0].name);
        }
      }
    }
    const loadUserData = async () => {
      setLoading(true);
      await fetchUserData();
      setLoading(false);
    };
    loadUserData();
    // eslint-disable-next-line
  }, [user, apiUser, activeRole, setActiveRole]);

  // Callback to recheck progress after questionnaire completion
  const handleQuestionnaireComplete = () => {
    fetchUserData();
  };

  // Removed verification warning from feature page. Only show on login screen after failed login.

  return (
    <div className="main-wrapper">
      {!isSessionRoute && (user ? <DashboardHeader /> : <Header />)}
      <div className="container">
        {loading ? (
          <div className="text-center py-5">
            <span className="spinner-border" role="status" aria-hidden="true"></span>
            <span className="ms-2">Loading...</span>
          </div>
        ) : (
          showQuestionnaire ? (
            typeof questionnaireUqId === "string"
              ? <QuestionnaireForm uqId={questionnaireUqId} templateId={templateId ?? undefined} onComplete={handleQuestionnaireComplete} />
              : null
          ) : (
            <>
            {/* {(activeRole && activeRole.toLowerCase() !== 'user' && activeRole.trim() !== '' && !isSessionRoute) ?
              <div className="dashboard-title-highlight mb-4">
                <h2 style={{ fontWeight: 700, color: '#3b82f6', background: '#f0f6ff', borderRadius: '8px', padding: '12px 24px', display: 'inline-block' }}>
                  {`${activeRole} Dashboard`}
                </h2>
              </div>
            : ''} */}
              {/* {showProfileCard ? <ProfileCard /> : null} */}
              <div className="row">
                {showSidebar && !isSessionRoute ? <CommonSidebar /> : null}
                <div className={showSidebar && !isSessionRoute ? "col-lg-9" : "col-lg-12"}>
                  <Outlet />
                </div>
              </div>
            </>
          )
        )}
      </div>
      {!isSessionRoute && <Footer />}
      {!isSessionRoute && <BackToTop />}
    </div>
  );
};

export default Feature;
