import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { all_routes } from "../router/all_routes";
import apiService from "../../services/api/api.service";

type Plan = {
  id: string;
  name: string;
  description: string | null;
  price: string;
  currency: string;
  duration_hours: number;
  sessions_included: number;
  hours_per_session: string;
  max_students_per_session: number;
  features: string[];
  display_order: number;
};

const HomeworkPlans = () => {
  const route = all_routes;
  const navigate = useNavigate();

  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiService.getHomeworkSubscriptions();
        if (response?.success && response?.packages && Array.isArray(response.packages)) {
          const sortedPlans = response.packages.sort((a: any, b: any) => {
            if (a.display_order !== b.display_order) {
              return a.display_order - b.display_order;
            }
            return parseFloat(a.price) - parseFloat(b.price);
          });
          setPlans(sortedPlans);
        } else {
          setError("No homework subscription packages available");
        }
      } catch (err: any) {
        console.error("Error fetching homework subscriptions:", err);
        setError("Failed to load subscription packages. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <>
      <section className="pricing-plan-sec mb-5 mt-4">
        <div className="container">
          <div className="rows">
            <div className="col-lg-9 mx-auto">
              <div className="text-center text-white py-3 mb-5 bg-secondary border-2 border-primary rounded-3">
                <h2 className="fw-bold py-2 text-white">Join the Early Access Program</h2>
                <p className="text-white py-2">( First 100 subscribers get 50% off )</p>
              </div>
              <div>
                <h2 className="main-title mb-4 mt-4 text-center">Choose The Right Plan</h2>
              </div>
            </div>
          </div>
          <div className="mb-2 text-bold text-center">
            <p className="text-black py-2 fw-bold">We offer 4 tutoring rooms: Math, English, Science, SAT/ACT.
              Each room accommodates 3 to 12 students.
              Currently, sessions are available for high schoolers.
              The sessions will be running from 4PM ET to 8PM ET Monday – Friday.
              Contact us to inquire about other grade levels or for weekend slots.</p>
          </div>

          {loading && (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading homework packages...</p>
            </div>
          )}
          {error && (
            <div className="alert alert-warning text-center" role="alert">
              {error}
            </div>
          )}
          <div className="row pricing-cover d-none d-md-flex flex-nowrap overflow-auto align-items-stretch">
            {plans.map((plan: Plan) => {
              const isTrial = plan.name.toLowerCase().includes("trial");
              const currencySymbol = plan.currency === "USD" ? "$" : plan.currency;
              return (
                <div className="col-xl-3 col-md-6 px-2 d-flex" key={plan.id}>
                  <div className="pricing-item flex-fill d-flex flex-column h-100">
                    <h5 className="mb-2">{plan.name}</h5>
                    {plan.description && <p className="plan-tagline">{plan.description}</p>}

                    <div className="plan-details mb-3">
                      <small className="text-muted">
                        {plan.duration_hours} hours • {plan.sessions_included} sessions
                      </small>
                    </div>

                    <h2 className="mb-2 text-center">
                      <span className="currency">{currencySymbol}</span>
                      <span className="amount">{parseFloat(plan.price).toFixed(0)}</span>
                      <span className="period">/monthly</span>
                    </h2>

                    <ul className="border-top pt-3 mt-3">
                      {Array.isArray(plan.features) && plan.features.length > 0 ? (
                        plan.features.map((feature: string, index: number) => (
                          <li key={index} className="d-flex align-items-center mb-3">
                            <span>{feature}</span>
                          </li>
                        ))
                      ) : (
                        <li className="d-flex align-items-center mb-3">
                          <span>No extra features</span>
                        </li>
                      )}

                      <li className="d-flex align-items-center mb-3">
                        <span>Max {plan.max_students_per_session} students per session</span>
                      </li>
                      <li className="d-flex align-items-center mb-3">
                        <span>{plan.hours_per_session} hours per session</span>
                      </li>
                    </ul>

                    <div className="plan-cta mt-auto">
                      <button
                        className="btn btn-start-free w-100"
                        onClick={() => navigate(all_routes.homeworkQuestionnaire)}
                      >
                        {isTrial ? "Start Trial" : "Buy Now"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="row pricing-cover d-md-none justify-content-center">
            {plans.map((plan: Plan) => {
              const isTrial = plan.name.toLowerCase().includes("trial");
              const currencySymbol = plan.currency === "USD" ? "$" : plan.currency;
              return (
                <div className="col-12 col-sm-8 col-md-6 px-2 mb-4 d-flex" key={`mobile-${plan.id}`}>
                  <div className="pricing-item flex-fill d-flex flex-column h-100">
                    <h5 className="mb-2">{plan.name}</h5>
                    {plan.description && <p className="plan-tagline">{plan.description}</p>}

                    <div className="plan-details mb-3">
                      <small className="text-muted">
                        {plan.duration_hours} hours • {plan.sessions_included} sessions
                      </small>
                    </div>

                    <h2 className="mb-2 text-center">
                      <span className="currency">{currencySymbol}</span>
                      <span className="amount">{parseFloat(plan.price).toFixed(0)}</span>
                      <span className="period"> / monthly</span>
                    </h2>

                    <ul className="border-top pt-3 mt-3">
                      {Array.isArray(plan.features) && plan.features.length > 0 ? (
                        plan.features.map((feature: string, index: number) => (
                          <li key={index} className="d-flex align-items-center mb-3">
                            <span>{feature}</span>
                          </li>
                        ))
                      ) : (
                        <li className="d-flex align-items-center mb-3">
                          <span>No extra features</span>
                        </li>
                      )}

                      <li className="d-flex align-items-center mb-3">
                        <span>Max {plan.max_students_per_session} students per session</span>
                      </li>
                      <li className="d-flex align-items-center mb-3">
                        <span>{plan.hours_per_session} hours per session</span>
                      </li>
                    </ul>

                    <div className="plan-cta mt-auto">
                      <button
                        className="btn btn-start-free w-100"
                        onClick={() => navigate(all_routes.homeworkQuestionnaire)}
                      >
                        {isTrial ? "Start Trial" : "Buy Now"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeworkPlans;
