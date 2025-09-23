
import React, { useState } from "react";
import { apiService } from "../../services/api/api.service";
import { useAuth } from "../../context/AuthContext";

const BASIC_AUTH = "Basic e3t="; // Replace with your actual Basic Auth string

const Talentlms: React.FC = () => {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    login: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [error, setError] = useState<string>("");
  const { idToken, apiUser } = useAuth(); // Assuming useAuth provides idToken

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResponse(null);
    try {
      const res = await apiService.signupTalentLmsUser(form, BASIC_AUTH);
      setResponse(res);
    } catch (err: any) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="mb-4">TalentLMS User Signup</h2>
              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-12">
                  <label className="form-label">First Name</label>
                  <input type="text" name="first_name" className="form-control" value={apiUser?.data?.first_name || form.first_name} onChange={handleChange} required />
                </div>
                <div className="col-12">
                  <label className="form-label">Last Name</label>
                  <input type="text" name="last_name" className="form-control" value={apiUser?.data?.last_name || form.last_name} onChange={handleChange} required />
                </div>
                <div className="col-12">
                  <label className="form-label">Email</label>
                  <input type="email" name="email" className="form-control" value={apiUser?.data?.email || form.email} onChange={handleChange} required />
                </div>
                <div className="col-12">
                  <label className="form-label">Login name</label>
                  <input type="text" name="login" className="form-control" value={form.login} onChange={handleChange} required />
                </div>
                <div className="col-12">
                  <label className="form-label">Password</label>
                  <input type="password" name="password" className="form-control" value={form.password} onChange={handleChange} required />
                </div>
                <div className="col-12 text-center">
                  <button type="submit" className="btn btn-primary px-4" disabled={loading}>
                    {loading ? "Signing up..." : "Sign Up"}
                  </button>
                </div>
              </form>
              {error && <div className="alert alert-danger mt-3">{error}</div>}
              {response && (
                <div className="alert alert-success mt-3">
                  <pre className="mb-0">{JSON.stringify(response, null, 2)}</pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Talentlms;
