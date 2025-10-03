import { Outlet, useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import Header from "../core/common/header/header";
import BackToTop from "../core/common/backtotop/backToTop";
import Footer from "../feature-module/HomePages/home-three/footer";
import CommonSidebar from "./student/common/CommonSidebar";
import ProfileCard from "./student/common/profileCard";
import { useAuth } from "../context/AuthContext";
import Successpage from "./Main/Successpage";
import DashboardHeader from "../core/common/dashboardHeader/header";
import QuestionnaireForm from "../feature-module/Main/Quesstionnaires/Questionnaire";
import apiService from "../services/api/api.service";
import { Breadcrumb } from "antd";
import { all_routes } from "./router/all_routes";


const Feature = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const { user, apiUser, activeRole, setActiveRole, idToken, justRegistered } = useAuth();
  const [showSidebar, setShowSidebar] = useState(false);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [questionnaireUqId, setQuestionnaireUqId] = useState<string | null>(null);
  const [templateId, setTemplateId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  // Track questionnaire completion per role
  const roleKey = activeRole ? activeRole.toLowerCase() : '';
  const questionnaireKey = roleKey ? `questionnaireCompleted_${roleKey}` : 'questionnaireCompleted';
  const [questionnaireCompleted, setQuestionnaireCompleted] = useState(localStorage.getItem(questionnaireKey) === 'true');

  const isSessionRoute = location.pathname === '/session';

  console.log("User in Feature:", apiUser, "Active Role:", activeRole, "justRegistered:", justRegistered);

  // Use activeRole directly for UI logic

  const fetchUserData = async () => {
    if (!user || !activeRole ) {
      setShowSidebar(false);
      setShowProfileCard(false);
      setShowQuestionnaire(false);
      setQuestionnaireUqId(null);
      return;
    }
      if ( activeRole.toLowerCase() === 'user') {
      setShowSidebar(true);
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
        setQuestionnaireCompleted(true);
        localStorage.setItem(questionnaireKey, 'true');
      } else {
        setShowSidebar(false);
        setShowProfileCard(false);
        setShowQuestionnaire(true);
        setQuestionnaireCompleted(false);
        localStorage.setItem(questionnaireKey, 'false');
      }
    } catch (err) {
      setShowSidebar(false);
      setShowProfileCard(false);
      setShowQuestionnaire(true);
      setQuestionnaireUqId(uqId);
      setQuestionnaireCompleted(false);
      localStorage.setItem('questionnaireCompleted', 'false');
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


    // Navigate to dashboard when role changes
  // Common routes for all roles
  const commonRoutes = [
                        '/home',
                        '/index-3',
                        // '/explore', 
                        '/course', 
                        '/blog', 
                        '/forum', 
                        '/cart', 
                        '/files', 
                        '/calendar',
                        '/pages/pricing-plan',
                        '/pages/contact-us',
                        '/pages/about-us',
                        '/demo',
                        '/settings',
                        '/support',
                        '/transactions',
                        '/careers',
                        '/referrals',
                        '/index-3#latest-blog',
                        '/browse-tutors',
                        '/payment',
                        '/checkout',
                        '/session',
                        '/event',
                        '/create-forum',
                        '/terms-conditions',
                        '/pages/privacy-policy',
                        '/instructor/instructor-plans',
                        '/pages/instructor-details',
                        '/explore/talent-lms-courses',

                      ];
  // Allowed route prefixes for each role
  const allowedRoutes: Record<string, string[]> = {
    learner: ['/dashboard', 
              '/student',
              '/session/group-session',
              '/my/learner/bookings',
              '/request-tutor',
              '/suggested-tutors',
              '/explore/tutors',
              '/messages',
              '/pages/instructor-details',
               '/tutor-details', 


               ...commonRoutes],
    tutor: ['/tutor',
            '/my/tutor/availability',
            '/user/my-sessions',
            '/my/tutor/sessions',
            '/my/tutor/profiles',
            '/messages', 

             ...commonRoutes],
    professional: ['/professional',
      '/Become-an-Instructor',
      '/explore/microsoft-courses',
      '/explore/talent-lms-courses',
      '/main/course-details',
      ...commonRoutes],
      user: [...commonRoutes],
    // Add more roles and their allowed route prefixes as needed
  };

  useEffect(() => {
    if (justRegistered) return; 
    if (activeRole) {
      // Map role to dashboard route
      let dashboardRoute = '/pages/about-us';
      if (activeRole.toLowerCase() === 'user') dashboardRoute = all_routes.homeworkDashboard;
      else if (activeRole.toLowerCase() === 'learner') dashboardRoute = all_routes.studentDashboard;
      else if (activeRole.toLowerCase() === 'tutor') dashboardRoute = all_routes.tutordashboard;
      else if (activeRole.toLowerCase() === 'professional') dashboardRoute = all_routes.professionalDashboard;
      
      // else if (activeRole.toLowerCase() === 'user') dashboardRoute = '/pages/about-us';

      // Get allowed prefixes for current role
      const roleKey = activeRole.toLowerCase();
      const allowed = allowedRoutes[roleKey] || [];
      // Check if current route starts with any allowed prefix
      const isOnAllowedRoute = allowed.some(prefix => location.pathname.startsWith(prefix));

      // Block dashboard access for learner/tutor if questionnaire not completed
      const isDashboardRoute = location.pathname.startsWith(all_routes.studentDashboard) || location.pathname.startsWith(all_routes.tutordashboard);
      if ((roleKey === 'learner' || roleKey === 'tutor') && isDashboardRoute && !questionnaireCompleted) {
        // Redirect to safe page and show questionnaire
        navigate('/pages/about-us', { replace: true });
        setShowQuestionnaire(true);
        return;
      }

      if (!isOnAllowedRoute) {
        navigate(dashboardRoute, { replace: true });
      }
    }
  }, [user,activeRole, navigate, location.pathname, questionnaireCompleted]);

  // Callback to recheck progress after questionnaire completion
  const handleQuestionnaireComplete = () => {
  // Questionnaire completed, update state and localStorage for current role
  setQuestionnaireCompleted(true);
  localStorage.setItem(questionnaireKey, 'true');
  fetchUserData();
  };

  // Removed verification warning from feature page. Only show on login screen after failed login.

  if (justRegistered) {
    return <Successpage />;
  }

  return (
    <div className="main-wrapper">
      {!isSessionRoute && (user ? <DashboardHeader /> : <Header />)}
      <div className="content">
      <div className="container">
        {loading ? (
          <div className="text-center py-5">
            <span className="spinner-border" role="status" aria-hidden="true"></span>
            <span className="ms-2">Loading...</span>
          </div>
        ) : (
          <>
            {/* Main content and navigation */}
            <div className="row">
              {showSidebar && !isSessionRoute ? <CommonSidebar /> : null}
              <div className={showSidebar && !isSessionRoute ? "col-lg-9" : "col-lg-12"}>
                <Outlet />
              </div>
            </div>
            {/* Questionnaire modal overlay */}
            {showQuestionnaire && typeof questionnaireUqId === "string" && (
              <div className="modal fade show d-block" tabIndex={-1} style={{ background: 'rgba(0,0,0,0.3)', position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999 }}>
                <div className="modal-dialog modal-xl modal-dialog-centered" style={{ maxWidth: '80%' }}>
                  <div className="modal-content" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                    <div className="modal-header">
                      <h5 className="modal-title">Complete Questionnaire</h5>
                      <button type="button" className="btn-close" aria-label="Close" onClick={() => setShowQuestionnaire(false)}></button>
                    </div>
                    <div className="modal-body" style={{ padding: 0 }}>
                      <QuestionnaireForm uqId={questionnaireUqId} templateId={templateId ?? undefined} onComplete={handleQuestionnaireComplete} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      </div>
      {!isSessionRoute && <Footer />}
      {!isSessionRoute && <BackToTop />}
    </div>
  );
};

export default Feature;
