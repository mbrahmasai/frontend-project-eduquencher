import React from "react";
import { Link, useLocation } from "react-router-dom";
import { all_routes } from "../../../router/all_routes";

const SettingsLinks = () => {
  const route = all_routes;
  const location = useLocation();
  return (
    <>
      <ul className="settings-nav d-flex align-items-center flex-wrap border bg-light-900 rounded">
        <li>
          <Link to={route.studentSettings} className={`${location.pathname.includes('settings') ? 'active' : ''}`}>
            Edit Profile
          </Link>
        </li>
        <li>
          <Link to={route.studentChangePassword} className={`${location.pathname.includes('change-password') ? 'active' : ''}`}>Security</Link>
        </li>
        <li>
          <Link to={route.studentSocialProfile} className={`${location.pathname.includes('social-profile') ? 'active' : ''}`}>Social Profiles</Link>
        </li>
        <li>
          <Link to={route.studentLinkedAccounts} className={`${location.pathname.includes('linked-accounts') ? 'active' : ''}`}>Linked Accounts</Link>
        </li>
        <li>
          <Link to={route.studentNotification} className={`${location.pathname.includes('notifications') ? 'active' : ''}`}>Notifications</Link>
        </li>
        <li>
          <Link to={route.studentBillingAddress} className={`${location.pathname.includes('billing-address') ? 'active' : ''}`}>Billing Address</Link>
        </li>
      </ul>
    </>
  );
};

export default SettingsLinks;
