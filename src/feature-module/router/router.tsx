import React, { useEffect } from "react";
import {  Route, Routes, useLocation } from "react-router";
import { authRoutes, privateRoutes, publicRoutes } from "./router.link";
import Feature from "../feature";
import AuthFeature from "../authFeature";
import { useAuth } from "../../context/AuthContext";

// ScrollToTop component
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const ALLRoutes: React.FC = () => {

  const {user,apiUser, idToken, activeRole} = useAuth();
  // Track questionnaire completion per role
  const roleKey = activeRole ? activeRole.toLowerCase() : '';
  const questionnaireKey = roleKey ? `questionnaireCompleted_${roleKey}` : 'questionnaireCompleted';
  const [questionnaireCompleted, setQuestionnaireCompleted] = React.useState(localStorage.getItem(questionnaireKey) === 'true');

  React.useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === questionnaireKey) {
        setQuestionnaireCompleted(e.newValue === 'true');
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [questionnaireKey]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      const value = localStorage.getItem(questionnaireKey) === 'true';
      setQuestionnaireCompleted(value);
    }, 500);
    return () => clearInterval(interval);
  }, [questionnaireKey]);

  return (
    <>
      <ScrollToTop />
      <Routes>
        {user
          ? (
              // questionnaireCompleted
              //   ? (
                    // Questionnaire completed: show private routes
                    <Route element={<Feature />}>
                      {privateRoutes.map((route, idx) => (
                        <Route path={route.path} element={route.element} key={idx} />
                      ))}
                    </Route>
                  // )
                // : (
                //     // Questionnaire NOT completed: show only public routes and header
                //     <Route element={<Feature />}>
                //       {publicRoutes.map((route, idx) => (
                //         <Route path={route.path} element={route.element} key={idx} />
                //       ))}
                //     </Route>
                //   )
            )
          : (
            // Public and auth routes for unauthenticated users
            <>
              <Route element={<AuthFeature />}>
                {authRoutes.map((route, idx) => (
                  <Route path={route.path} element={route.element} key={idx} />
                ))}
              </Route>
              <Route element={<Feature />}>
                {publicRoutes.map((route, idx) => (
                  <Route path={route.path} element={route.element} key={idx} />
                ))}
              </Route>
            </>
          )}
      </Routes>
    </>
  );
};

export default ALLRoutes;
