import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { all_routes } from "../../router/all_routes";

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
    name: "Trial Session (Try It Out)",
    subscription_type: "paid",
    price: 40,
    currency: "$",
    billing_interval: "day",
    blurb: "Try a class for a day before you commit.",
    trial_period_days: 0,
    plan_features: [
      { id: 1, name: "Pick one room at checkout (Math, English, Science)" },
      { id: 2, name: "Join for one weekday between 4–8 PM CT" },
      { id: 3, name: "In-room chat with peers and tutors for one days" },
      { id: 4, name: "Pay as you go: $10/hour. Only 3 trials allowed." },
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
      { id: 4, name: "Roughly 48 hours/month of guided study" },
    ],
  },
  {
    id: "premium",
    name: "Premium (All-In, Daily)",
    subscription_type: "paid",
    price: 675,
    currency: "$",
    billing_interval: "month",
    blurb: "All-in help plus an assigned tutor for personalized support.",
    plan_features: [
      { id: 1, name: "All rooms (General + Test Prep), Mon–Fri" },
      { id: 2, name: "Available every weekday; 4–8 PM CT daily" },
      { id: 3, name: "In-class + full out-of-class chat & study groups" },
      { id: 4, name: "Assigned tutor for asynchronous help between sessions" },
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

          {/* one-line cards */}
          <div className="mb-2 text-bold text-center">
          <p className="text-black py-2 fw-bold">We offer 4 tutoring rooms: Math, English, Science, SAT/ACT. 
                  Each room accommodates 3 to 12 students. 
                  Currently, sessions are available for high schoolers. 
                  The sessions will be running from 4PM ET to 8PM ET Monday – Friday. 
                  Contact us to inquire about other grade levels or for weekend slots.</p>
          </div>
          <div className="row pricing-cover flex-nowrap overflow-auto align-items-stretch">
          {STATIC_PLANS.map((plan) => {
            const showFree = plan.subscription_type === "default";
            const showContact = !!plan.contactSales;
            const isFeatured = plan.id === "standard";
            const isTrial = plan.id === "trial";

            return (
              <div className="col-xl-3 col-md-6 px-2 d-flex" key={plan.id}>
                <div className="pricing-item flex-fill d-flex flex-column h-100">
                  {/* Title + tagline */}
                  <h5 className="mb-2">{plan.name}</h5>
                  {plan.blurb && <p className="plan-tagline">{plan.blurb}</p>}

                  {/* Price */}
                  <h2 className="mb-2">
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
                  </h2>

                  {/* Features */}
                  <ul className="border-top pt-3 mt-3">
                    {Array.isArray(plan.plan_features) && plan.plan_features.length > 0 ? (
                      plan.plan_features.map((feature) => (
                        <li key={feature.id} className="d-flex align-items-center mb-3">
                          <span>{feature.name}</span>
                        </li>
                      ))
                    ) : (
                      <li className="d-flex align-items-center mb-3">
                        <span>No extra features</span>
                      </li>
                    )}
                  </ul>

                  {/* CTA */}
                  <div className="plan-cta mt-auto">
                    {showFree ? (
                      <Link to={all_routes.courseCheckout} className="btn btn-start-free w-100">
                        Start For Free
                      </Link>
                    ) : showContact ? (
                      <a href="mailto:sales@eduquencher.com" className="btn btn-start-free w-100">
                        Contact Sales
                      </a>
                    ) : (
                      <button
                        className="btn btn-start-free w-100"
                        onClick={() => navigate(all_routes.homeworkQuestionnaire)}
                      >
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
