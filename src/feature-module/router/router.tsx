import React, { useEffect } from "react";
import {  Route, Routes } from "react-router";
import { authRoutes, privateRoutes, publicRoutes } from "./router.link";
import Feature from "../feature";
import AuthFeature from "../authFeature";
import { useAuth } from "../../context/AuthContext";

const ALLRoutes: React.FC = () => {

  const {user,apiUser, idToken} = useAuth();
  // console.log("User in ALLRoutes:", apiUser);

  useEffect(() => {
    // You can perform side effects here, such as logging user info
    console.log("User in ALLRoutes:", user);
  }, [user, idToken]);

  return (
    <Routes>
      {user
      // ?.emailVerified || user?.providerData 
      ? (
          // Private routes for authenticated users
          <Route element={<Feature />}>
            {privateRoutes.map((route, idx) => (
              <Route path={route.path} element={route.element} key={idx} />
            ))}
          </Route>
      ) : (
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
  );
};

export default ALLRoutes;
