// import React from "react";
import Breadcrumb from "../../../core/common/Breadcrumb/breadcrumb";
// import { Link } from "react-router-dom";
import { all_routes } from "../../router/all_routes";
// import ImageWithBasePath from "../../../core/common/imageWithBasePath";
import StudentSidebar from "../../student/common/CommonSidebar";
import Table from "../../../core/common/dataTable/index";
import { StudentRefferalData } from "../../../core/common/data/json/studentRefferalData";


import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../core/common/imageWithBasePath";
import { useAuth } from '../../../context/AuthContext';
import { apiService } from '../../../services/api/api.service';
import ReferralInfoCard from "./components/referralinfo";

const StudentReferral: React.FC = () => {
  const { idToken } = useAuth();
  const [referralInfo, setReferralInfo] = useState<any>(null);
  const [referralCode, setReferralCode] = useState('');
  const [applyResult, setApplyResult] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [creditsHistory, setCreditsHistory] = useState<any[]>([]);
  const [expiringCredits, setExpiringCredits] = useState<any[]>([]);
  const [spendResult, setSpendResult] = useState<any>(null);
  const [trackResult, setTrackResult] = useState<any>(null);
  const [checkResult, setCheckResult] = useState<any>(null);
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!idToken) return;
    setLoading(true);
    setError(null);
    Promise.all([
      apiService.getReferralInfo(idToken),
      apiService.getReferralLeaderboard(10, idToken),
      apiService.getReferralCreditsHistory(20, 0, idToken),
      apiService.getReferralExpiringCredits(30, idToken)
    ])
      .then(([info, leaderboardRes, creditsRes, expiringRes]) => {
        setReferralInfo(info);
        setLeaderboard(leaderboardRes?.data || leaderboardRes || []);
        setCreditsHistory(creditsRes?.data || creditsRes || []);
        setExpiringCredits(expiringRes?.data || expiringRes || []);
      })
      .catch(err => setError('Failed to load referral data'))
      .finally(() => setLoading(false));
  }, [idToken]);

  const handleApplyReferral = async () => {
    if (!referralCode || referralCode.trim().length < 6) {
      setError('Referral code must be at least 6 characters long.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.applyReferralCode(referralCode, idToken || '');
      setApplyResult(res);
    } catch (err) {
      setError('Failed to apply referral code');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateShortUrl = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.generateReferralUrl('short_url', window.location.origin, idToken || '');
      setShortUrl(res?.short_url || '');
    } catch (err) {
      setError(`Failed to generate referral URL: ${err}`);
      // setErrorMessage(`Failed to generate referral URL${err ? ': ' + err.toString() : ''}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSpendCredits = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.spendReferralCredits(10, 'session_booking', 'demo-source-id', 'Demo spend credits', idToken || '');
      setSpendResult(res);
    } catch (err) {
      setError('Failed to spend credits');
    } finally {
      setLoading(false);
    }
  };

  const handleTrackClick = async () => {
    if (!referralCode || referralCode.trim().length < 6) {
      setError('Referral code must be at least 6 characters long.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.trackReferralClick(referralCode, idToken || '');
      setTrackResult(res);
    } catch (err) {
      setError('Failed to track referral click');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckCode = async () => {
    if (!referralCode || referralCode.trim().length < 6) {
      setError('Referral code must be at least 6 characters long.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.checkReferralCode(referralCode, idToken || '');
      setCheckResult(res);
    } catch (err) {
      setError('Failed to check referral code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Referral Dashboard</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <div className="text-center my-3"><span className="spinner-border" /></div>}
      <div className="mb-3 d-flex align-items-center flex-wrap gap-2">
        <button className="btn btn-primary" onClick={handleGenerateShortUrl} disabled={loading}>Generate Referral URL</button>
        {shortUrl && <span className="ms-2">Short URL: <a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a></span>}
      </div>
      {/* <div className="mb-3 d-flex align-items-center flex-wrap gap-2">
        <input
          type="text"
          className="form-control w-auto"
          placeholder="Enter referral code"
          value={referralCode}
          onChange={e => setReferralCode(e.target.value)}
          disabled={loading}
        />
        <button className="btn btn-success" onClick={handleApplyReferral} disabled={loading}>Apply Code</button>
        <button className="btn btn-info" onClick={handleTrackClick} disabled={loading}>Track Click</button>
        <button className="btn btn-secondary" onClick={handleCheckCode} disabled={loading}>Check Code</button>
      </div> */}
      {applyResult && <div className="alert alert-success">Applied: {JSON.stringify(applyResult)}</div>}
      {trackResult && <div className="alert alert-info">Track Result: {JSON.stringify(trackResult)}</div>}
      {checkResult && <div className="alert alert-warning">Check Result: {JSON.stringify(checkResult)}</div>}
      {/* <div className="mb-3">
        <button className="btn btn-warning" onClick={handleSpendCredits} disabled={loading}>Spend 10 Credits</button>
        {spendResult && <div className="alert alert-warning mt-2">Spend Result: {JSON.stringify(spendResult)}</div>}
      </div> */}
      <div className="row">
        <div className="col-md-6">
          <h4>Referral Info</h4>
          {referralInfo && referralInfo.data && (
            <ReferralInfoCard info={referralInfo.data} />
          )}
        </div>
        {/* <div className="col-md-6">
          <h4>Leaderboard</h4>
          <ul className="list-group">
            {leaderboard.map((item, idx) => (
              <li key={idx} className="list-group-item">
                {item.name || item.user || 'User'}: <strong>{item.credits || item.score || 0}</strong>
              </li>
            ))}
          </ul>
        </div> */}
      </div>
      <div className="row mt-4">
        <div className="col-md-6">
          <h4>Credits History</h4>
          <ul className="list-group">
            {creditsHistory.map((item, idx) => (
              <li key={idx} className="list-group-item">
                {item.amount} - {item.purpose} ({item.date})
              </li>
            ))}
          </ul>
        </div>
        <div className="col-md-6">
          <h4>Expiring Credits</h4>
          <ul className="list-group">
            {expiringCredits.map((item, idx) => (
              <li key={idx} className="list-group-item">
                {item.amount} expires on {item.expiry_date}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* {errorMessage && (
        <div className="alert alert-danger" style={{ maxWidth: 400, margin: '1rem auto' }}>
          {errorMessage}
        </div>
      )} */}
    </div>
  );
};

export default StudentReferral;
