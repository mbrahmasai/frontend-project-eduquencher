import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { all_routes } from "../../router/all_routes";
import "../../../style/scss/pages/_homework_plans.scss";

type PlanFeature = { id: string | number; name: string };
type Plan = {
  id: string;
  name: string;
  subscription_type: "default" | "paid";
  price?: number;
  currency?: string;
  billing_interval?: string;
  trial_period_days?: number;
  plan_features: PlanFeature[];
  blurb?: string;
  contactSales?: boolean;
};

const STATIC_PLANS: Plan[] = [
    {
    id: "trial",
    name: "Trial Session (Try a Day Pass)",
    subscription_type: "paid",
    price: 40,
    currency: "$",
    billing_interval: "day",
    blurb: "Kick the tires before you commit.",
    trial_period_days: 0,
    plan_features: [
      { id: 1, name: "Pick one room at checkout (Math, English, Science)" },
      { id: 2, name: "Join for one weekday between 4–8 PM CT" },
      { id: 3, name: "In-room chat with peers and tutors" },
      { id: 4, name: "Pay as you go: $10/hour" },
    ],
  },
  {
    id: "basic",
    name: "Basic (Start Basic)",
    subscription_type: "paid",
    price: 160,
    currency: "$",
    billing_interval: "month",
    blurb: "Stay on track with a weekly check-in.",
    trial_period_days: 7,
    plan_features: [
      { id: 1, name: "General rooms (Math, English, Science)" },
      { id: 2, name: "Choose 1 weekday; drop in 4–8 PM CT" },
      { id: 3, name: "Live small-group help + in-class chat" },
      { id: 4, name: "Roughly 16 hours/month of guided study" },
    ],
  },
  {
    id: "essential",
    name: "Essential (Stay Driven)",
    subscription_type: "paid",
    price: 299,
    currency: "$",
    billing_interval: "month",
    blurb: "Twice the support, steady momentum.",
    trial_period_days: 7,
    plan_features: [
      { id: 1, name: "General rooms (Math, English, Science)" },
      { id: 2, name: "Choose any 2 weekdays; 4–8 PM CT" },
      { id: 3, name: "In-class + out-of-class chat to collaborate all week" },
      { id: 4, name: "Roughly 32 hours/month of guided study" },
    ],
  },
  {
    id: "standard",
    name: "Standard (Get Focused)",
    subscription_type: "paid",
    price: 450,
    currency: "$",
    billing_interval: "month",
    blurb: "Built for results without the 1-on-1 price tag.",
    plan_features: [
      { id: 1, name: "General rooms + Test Prep (SAT/ACT)" },
      { id: 2, name: "Choose any 3 weekdays; 4–8 PM CT" },
      { id: 3, name: "In-class + full out-of-class chat (DMs & study groups)" },
      { id: 4, name: "Priority questions in live rooms" },
      { id: 5, name: "Roughly 48 hours/month of guided study" },
    ],
  },
  {
    id: "premium",
    name: "Premium (All-In, Every Day)",
    subscription_type: "paid",
    price: 675,
    currency: "$",
    billing_interval: "month",
    blurb: "All-in help plus an assigned tutor.",
    plan_features: [
      { id: 1, name: "All rooms (General + Test Prep), Mon–Fri" },
      { id: 2, name: "4–8 PM CT daily" },
      { id: 3, name: "In-class + full out-of-class chat & study groups" },
      { id: 4, name: "Priority support" },
      { id: 5, name: "Assigned tutor for asynchronous help between sessions" },
    ],
  },
];

const HomeworkPlans = () => {
  const route = all_routes;
  const navigate = useNavigate();

  return (
    <>
      {/* Local styles for layout & visual polish */}
      <section className="pricing-plan-sec mb-5 mt-4">
        <div className="container">
          <div className="row">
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

          {/* one-line cards */}
          <div className="mb-2 text-bold text-center">
          <p className="text-black py-2 fw-bold">We offer 4 tutoring rooms: Math, English, Science, SAT/ACT. 
                  Each room accommodates 3 to 12 students. 
                  Currently, sessions are available for high schoolers. 
                  The sessions will be running from 4PM ET to 8PM ET Monday – Friday. 
                  Contact us to inquire about other grade levels or for weekend slots</p>
          </div>
          <div className="plans-row">
            {STATIC_PLANS.map((plan) => {
              const showFree = plan.subscription_type === "default";
              const showContact = !!plan.contactSales;
              const isFeatured = plan.id === "standard";
              const isTrial = plan.id === "trial";

              return (
                <div className="plan-col" key={plan.id}>
                  <div className={`plan-card pricing-item ${isFeatured ? "is-featured" : ""} ${isTrial ? "is-trial" : ""}`}>
                    {/* Title + tagline */}
                    <h5 className="plan-title">{plan.name}</h5>
                    {plan.blurb && <p className="plan-tagline">{plan.blurb}</p>}

                    {/* Price */}
                    <div className="plan-price">
                      {showContact ? (
                        <span className="amount" style={{ color: "#5b5bd6" }}>Call for Price</span>
                      ) : showFree ? (
                        <>
                          <span className="currency">{plan.currency || "$"}</span>
                          <span className="amount">0</span>
                          <span className="period">/ {plan.billing_interval || "month"}</span>
                        </>
                      ) : (
                        <>
                          <span className="currency">{plan.currency || "$"}</span>
                          <span className="amount">{plan.price}</span>
                          <span className="period">/ {plan.billing_interval || "month"}</span>
                        </>
                      )}
                    </div>

                    <hr className="plan-divider" />

                    {/* Features */}
                    <ul className="plan-features">
                      {Array.isArray(plan.plan_features) && plan.plan_features.length > 0 ? (
                        plan.plan_features.map((feature) => (
                          <li key={feature.id}>
                            <i className="fa-solid fa-circle fs-6 mt-1" />
                            <span>{feature.name}</span>
                          </li>
                        ))
                      ) : (
                        <li className="text-muted">
                          <i className="fa-solid fa-circle fs-6 mt-1" />
                          <span>No extra features</span>
                        </li>
                      )}
                    </ul>

                    {/* CTA */}
                    <div className="plan-cta">
                      {showFree ? (
                        <Link to={all_routes.courseCheckout} className="btn btn-start-free w-100">
                          Start For Free
                        </Link>
                      ) : showContact ? (
                        <a href="mailto:sales@eduquencher.com" className="btn btn-start-free w-100">
                          Contact Sales
                        </a>
                      ) : (
                        <button className="btn btn-start-free w-100" onClick={() => navigate(all_routes.homeworkQuestionnaire)}>
                          Buy Now
                        </button>
                      )}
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
