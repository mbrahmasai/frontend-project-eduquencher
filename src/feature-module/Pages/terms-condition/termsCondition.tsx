import React, { useEffect } from "react";
import Breadcrumb from "../../../core/common/Breadcrumb/breadcrumb";
import { useLocation } from "react-router-dom";

const TermsCondition = () => {
    const location = useLocation()
  
    useEffect(() => {
      if (location.hash) {
        const element = document.querySelector(location.hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' })
          // Add top gap (e.g., 40px)
          // setTimeout(() => {
          //   window.scrollBy({ top: 40, left: 0, behavior: 'smooth' })
          // }, 300)
        }
      }
    }, [location])
  return (
    <>
      {/* <Breadcrumb title="Terms of Use" /> */}
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 mx-auto">
              <h2 className="fw-bold mb-3">Terms of Use</h2>
              <h4 className="mb-2">EduQuencher</h4>
              <h5 className="mb-2">Effective Date: 07/04/2025</h5>
              <p className="mb-3">
                These Terms of Use (“Terms”) govern your use of the EduQuencher
                website (“Site”) at{" "}
                <a
                  href="http://www.eduquencher.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.eduquencher.com
                </a>
                , any mobile device application or any other means provided or
                authorized by EduQuencher, Inc. (“EduQuencher”). Please read
                these Terms before using or continuing to use the Site. Do not
                agree to the Terms unless you both fully understand and accept
                each provision. By using or continuing to use the Site, you
                represent and warrant that you understand, agree to, and accept
                all terms and conditions contained in these Terms.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">General Terms</h4>
              <p className="mb-3">
                EduQuencher provides this Site to Users seeking tutoring
                services (“Students and professionals”) and to Users seeking to
                provide tutoring services (“Tutors and instructors”), and to any
                other entity on whose behalf Users accept these Terms. The term
                “you” or “You” or “User” or “Users” shall refer to Students,
                Tutors, professionals or any person or entity who views, uses,
                accesses, or browses any content on, and/or creates, uploads,
                posts, sends, receives or stores content to the Site.
              </p>
              <p className="mb-3">
                These Terms are entered into by and between EduQuencher and you,
                and you accept them by:
              </p>
              <ul className="mb-3 ps-4 list-disc">
                <li>(a) accessing or viewing the content of the Site;</li>
                <li>(b) contracting for tutoring lessons through the Site;</li>
                <li>
                  (c) registering as a tutor or providing tutoring lessons
                  through the Site;
                </li>
                <li>(d) using the Site in any other manner; and/or</li>
                <li>(e) acknowledging agreement with these Terms.</li>
              </ul>
              <p className="mb-3">
                If you do not agree to these Terms, do not use the Site.
              </p>
              <p className="mb-3">
                To the extent that anything in or associated with the Site is in
                conflict or inconsistent with these Terms, the Terms shall
                control. Any express waiver or failure to exercise promptly any
                right under the Terms will not create a continuing waiver or any
                expectation of non-enforcement. If any provision of the Terms is
                held invalid by any law or regulation of any government, or by
                any court or arbitrator, the parties agree that such provision
                will be replaced with a new provision that accomplishes the
                original business purpose, and the other provisions of the Terms
                will remain in full force and effect.
              </p>
              <div className="alert alert-warning fw-bold">
                PLEASE READ THIS AGREEMENT CAREFULLY TO ENSURE THAT YOU
                UNDERSTAND EACH PROVISION. THIS AGREEMENT CONTAINS A MANDATORY
                INDIVIDUAL ARBITRATION AND CLASS ACTION/JURY TRIAL WAIVER
                PROVISION THAT REQUIRES THE USE OF ARBITRATION ON AN INDIVIDUAL
                BASIS TO RESOLVE DISPUTES, RATHER THAN JURY TRIALS OR CLASS
                ACTIONS.
              </div>
              <h4 className="fw-semibold mt-4 mb-2">Privacy Policy</h4>
              <p className="mb-3">
                Please refer to the EduQuencher Privacy Policy at{" "}
                <a
                  href="https://www.eduquencher.com/privacypolicy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.eduquencher.com/privacypolicy
                </a>{" "}
                for information on how EduQuencher collects, uses and discloses
                information about you.
              </p>
              <p className="mb-3">
                <strong>A note about Student Data:</strong> The services of
                independent EduQuencher Tutors may be purchased directly from
                EduQuencher by providers of educational services, such as
                schools, school districts, or teachers (collectively referred to
                as "Schools") that use such services for educational purposes.
                When EduQuencher contracts with a School to provide tutoring
                services, we may collect or have access to Student Data (defined
                below), which may be provided by the School or by the student.
                We consider such Student Data to be strictly confidential and in
                general do not use such data for any purpose other than
                improving and providing tutoring services to the School or on
                the School's behalf. Our collection, use and sharing of Student
                Data is governed by this Agreement and any applicable laws and
                regulations including, in the U.S., provisions of the Family
                Educational Rights and Privacy Act ("FERPA"), the Children's
                Online Privacy Protection Act ("COPPA") and applicable state
                laws, including without limitation the Illinois Student Online
                Personal Protection Act (SOPPA). Tutors who provide services to
                Schools under such an arrangement are expressly bound by these
                Terms of Use and the Student Data privacy provisions contained
                herein, and are required to maintain the confidentiality of
                Student Data.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">Services</h4>
              <p className="mb-3">
                The Site offers a marketplace for those seeking tutoring
                services to connect with those seeking to provide tutoring
                services. As independent businesses engaged by Students, Tutors
                decide, are responsible for, and generally control the methods,
                materials, scheduling, frequency, duration and all other aspects
                of the tutoring they provide.
              </p>
              <p className="mb-3">
                Students are responsible for selecting the right tutor for their
                needs. In making hiring decisions, Students should review and
                investigate each tutor’s self-reported credentials, education,
                and experience, as well as reviews from other students.{" "}
                <strong>
                  IF THE STUDENT IS YOUNGER THAN 18 YEARS OLD, ALL TUTORING
                  SESSIONS SHOULD BE SUPERVISED BY A RESPONSIBLE ADULT.
                </strong>
              </p>
              <p className="mb-3">
                EduQuencher controls and operates the Site from various
                locations in the United States and makes no representation that
                this website is accessible in all locations. EduQuencher
                services may not be available in your location, and available
                services may vary among locations. In addition, EduQuencher will
                attempt to deliver all correspondence sent via the Site’s
                messaging system. EduQuencher does not, however, guarantee
                delivery of all messages.
              </p>
              <p className="mb-3">
                To use the Site, you must obtain access to the Internet, either
                directly or through devices that access web-based content and
                pay any service fees or other costs associated with such access.
                In addition, you must provide all equipment necessary to make
                such connection to the Internet, including a computer and modem
                or other access device. If you are under eighteen (18) years of
                age, you may use the Site only with the involvement and consent
                of a parent, legal guardian, or at the direction of your School.
                Your School may impose additional policies regarding the use of
                the Site, with which you must comply.
              </p>
              <p className="mb-3">
                If you utilize the EduQuencher Site to provide the Service to
                students in a School, you represent and warrant that you are an
                authorized representative of the School with the authority to
                bind the School to this Agreement, and that you agree to this
                Agreement on the School's behalf. If you contact EduQuencher to
                take any action with respect to an account, you represent and
                warrant that you have all necessary authority to request such
                action(s) from or on behalf of the accountholder (e.g., a School
                or Parent).
              </p>
              <p className="mb-3">
                The U.S. Children's Online Privacy and Protection Act ("COPPA")
                requires that online service providers obtain verifiable
                parental consent before collecting personal information from
                children under 13. If you are a School providing the Service to
                children under 13, you represent and warrant that you have the
                authority to provide consent on behalf of parents for
                EduQuencher to collect information from students under 13 before
                allowing such students to access our Service. We recommend that
                all Schools provide appropriate disclosures to students and
                parents regarding their use of service providers such as
                EduQuencher and that they provide a copy of our Privacy Policy
                to parents.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">Academic Honesty</h4>
              <p className="mb-3">
                EduQuencher’s services are provided for the purpose of
                facilitating learning, and not to encourage or facilitate
                cheating or any other form of academic dishonesty. You shall not
                use the Site to inquire about, engage in, or aid or assist
                anyone with any form of academic dishonesty (for example,
                completing assignments or projects, writing papers or essays,
                taking (or helping to take) quizzes or examinations on someone’s
                behalf), or to take any action that would violate the academic
                or conduct policies of a school, university, academic
                institution, or workplace.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">
                Your Obligations and Conduct
              </h4>
              <p className="mb-3">
                All Users must:
                <ul className="mb-3 ps-4 list-disc">
                  <li>
                    be of legal age and have capacity to agree to these Terms on
                    their own behalf or on behalf of a minor who will be
                    receiving tutoring services;
                  </li>
                  <li>reside within the United States;</li>
                  <li>
                    provide accurate, current, and complete information about
                    themselves as required during Site registration
                    (“Registration Data”);
                  </li>
                  <li>
                    maintain the security of any password and identification
                    information used to access the Site;
                  </li>
                  <li>
                    maintain and promptly update the Registration Data and any
                    information you provide to EduQuencher, keeping it accurate,
                    current, and complete;
                  </li>
                  <li>
                    accept all risks of unauthorized access to information and
                    Registration Data.
                  </li>
                </ul>
                You will have a password upon completing the registration
                process on the Site. You are responsible for maintaining the
                confidentiality of the password and are fully responsible for
                all activities that occur under your password or account. You
                agree to:
                <ul className="mb-3 ps-4 list-disc">
                  <li>
                    immediately notify EduQuencher of any unauthorized use of
                    your password or account or any other breach of security,
                    and
                  </li>
                  <li>
                    ensure that you exit from your account at the end of each
                    session.
                  </li>
                </ul>
                EduQuencher cannot and will not be liable for any unauthorized
                access to your account or data that arises from your acts or
                omissions.
              </p>
              <p className="mb-3">
                Users must use the Site in a manner that is lawful, relevant,
                and proper to the applicable forum. Any use of the Site that
                EduQuencher, in its sole discretion, finds inappropriate and/or
                offensive may result in suspension and/or termination of a User
                with or without notice. Specifically, but without limitation,
                Users may not:
              </p>
              <ul className="mb-3 ps-4 list-disc">
                <li>
                  Defame, abuse, harass in any form, harm, stalk, threaten or
                  otherwise violate the legal rights (including without
                  limitation rights of privacy and publicity) of others
                </li>
                <li>
                  Create, upload, post, send, receive or store any false,
                  misleading, profane, defamatory, infringing, hateful,
                  distasteful, obscene or unlawful topic, name, information,
                  materials or content
                </li>
                <li>
                  Use the Site for any purpose that is in violation of local,
                  state, national, or international law, including without
                  limitation wage/hour and working condition laws and
                  regulations
                </li>
                <li>
                  Create an account or accounts on the Site for fraudulent
                  purposes, or for the purpose of misusing the Site, including
                  without limitation misappropriating the Site or any
                  information on the Site for your own commercial or pecuniary
                  gain
                </li>
                <li>
                  Upload files that contain software or other content that
                  violates the rights of any third party, including without
                  limitation intellectual property rights or rights of privacy
                  or publicity
                </li>
                <li>
                  Upload files that contain viruses, Trojan horses, worms, time
                  bombs, spiders, cancel bots, corrupted files, or any other
                  similar software, malware or content that may damage,
                  interfere with, disrupt, impair, disable or otherwise
                  overburden the operation of any device, computer system or
                  network
                </li>
                <li>
                  Take any action that would undermine any aspect of the Site
                </li>
                <li>
                  Attempt to gain unauthorized access to the Site, other User
                  accounts, or other device, computer system or networks
                  connected to the Site
                </li>
                <li>
                  Advertise or offer to sell any goods or services for any
                  commercial purpose on the Site that are not appropriate or
                  relevant to the Site
                </li>
                <li>
                  Impersonate another person or allow any other person or entity
                  to impersonate you or use your credentials to access the Site
                </li>
                <li>
                  Post the same content repeatedly or spam – spamming is
                  strictly prohibited
                </li>
                <li>
                  Download, copy or transmit any file posted by another User
                  that you know, or reasonably should know, cannot be legally
                  published through the Site
                </li>
                <li>
                  Access, download, or copy any information, content and/or
                  materials from the Site through artificial means (including
                  without limitation spiders, scrapers, hacking devices,
                  computer programs, bots, web spoofing, URL rewriting or other
                  such means)
                </li>
                <li>
                  Reproduce, duplicate, copy, sell, re-sell or exploit any
                  information, materials or content on the Site
                </li>
                <li>
                  Restrict or inhibit any other User from using and enjoying the
                  Site
                </li>
              </ul>
              <div className="alert alert-warning fw-bold">
                EduQuencher reserves all of its rights under the Communications
                Decency Act, including without limitation its right to remove
                anything objectionable to EduQuencher in its sole discretion.
                Alleged improprieties by any User may be reported to EduQuencher
                by email at{" "}
                <a href="mailto:support@eduquencher.com">
                  support@eduquencher.com
                </a>
                .
              </div>
              <h4 className="fw-semibold mt-4 mb-2">
                School Accounts and Student Data
              </h4>
              <p className="mb-3">
                This Section applies to a School's use of EduQuencher services.
              </p>
              <p className="mb-3">
                When EduQuencher is used by a School for an educational purpose,
                EduQuencher may collect or have access to Student Data that is
                provided by the School or by a student. "Student Data" is
                personal information that is directly related to an identifiable
                student and may include "educational records" as defined by the
                Family Educational Rights and Privacy Act ("FERPA").
              </p>
              <p className="mb-3">
                The School or the student, and not EduQuencher, owns and
                controls the Student Data. You authorize EduQuencher to access,
                collect, transmit, modify, display, and store Student Data to
                provide the Service and as described in this Agreement and in
                our Privacy Policy.
              </p>
              <p className="mb-3">
                <strong>Compliance with Laws.</strong> In the U.S., EduQuencher
                may collect and process Student Data as a School Official with a
                legitimate educational interest pursuant to the Family
                Educational Rights and Privacy Act ("FERPA"), 20 U.S.C. §
                1232(g). Individually and collectively, we and our School Users
                agree to uphold our obligations under FERPA, COPPA, the
                Protection of Pupil Rights Amendment ("PPRA"), applicable State
                laws relating to student data privacy, and with all other laws
                and regulations governing the protection of Student Data.
              </p>
              <p className="mb-3">
                <strong>Use of Student Data.</strong> By submitting, providing
                us access to, or causing us to receive Student Data, you agree
                that EduQuencher may use the Student Data for the purposes of{" "}
                <br />
                (i) providing the Service, <br />
                (ii) improving and developing our Service, <br />
                (iii) enforcing our rights under these Terms, and (iv) as
                permitted with the School's or the User's consent.
              </p>
              <p className="mb-3">
                <strong>
                  Use of De-Identified or Anonymized Student Data.
                </strong>{" "}
                You agree that both before and after the term of the Agreement,
                EduQuencher may collect, analyze, use, and retain data derived
                from Student Data as well as data about users' access and use of
                the Service, for the purpose of operating, analyzing, improving
                or marketing the Service, developing new products or services,
                conducting research or other purposes, provided that EduQuencher
                may not share or publicly disclose information that is derived
                from Student Data unless such data is de-identified and/or
                anonymized such that it cannot reasonably identify a specific
                individual.
              </p>
              <p className="mb-3">
                <strong>
                  Disclosure of Student Data and Third-Party Service Providers.
                </strong>{" "}
                You acknowledge and agree that EduQuencher may provide access to
                Student Data to our employees and service providers which have a
                legitimate need to access such information to provide their
                services to us. We and our employees, affiliates, service
                providers, or agents involved in the handling, transmittal, and
                processing of Student Data will be required to maintain the
                confidentiality of such data. EduQuencher shall not share
                Student Data with third parties other than as described in this
                Agreement and in the EduQuencher Privacy Policy, or with consent
                of the School or parent.
              </p>
              <p className="mb-3">
                <strong>Student Data Access and Deletion Requests.</strong> You
                may request that we delete Student Data in our possession at any
                time by providing such a request in writing, and we shall comply
                with such request within thirty (30) days, except that
                EduQuencher shall not be required to delete Student Data that
                has been moved to a personal account on the Service or as
                otherwise prohibited by law. A parent or student over the age of
                18 seeking to access, modify, correct, or delete personal
                information in a student account that is connected to a School
                account will be instructed to contact the School to discuss data
                deletion or modification. EduQuencher is not required to delete
                data that has been derived from Student Data if such data is
                de-identified and/or anonymized such that it cannot reasonably
                identify a specific individual.
              </p>
              <p className="mb-3">
                <strong>Data Security and Breach Notification.</strong> We have
                implemented administrative, physical, and technical safeguards
                designed to secure the personal information in EduQuencher's
                possession and control from unauthorized access, disclosure, and
                use. If an unauthorized party gains access to or has been
                disclosed Student Data (a "Security Event"), that we have
                collected or received through the Service under this Agreement,
                we will promptly notify the School. With respect to any Security
                Event which is not caused by the acts or omissions of
                EduQuencher or its agents, EduQuencher shall reasonably
                cooperate with the School's investigation of the Security Event,
                as the School requests, at the School's reasonable expense, but
                EduQuencher shall not indemnify a School for costs associated
                with the Security Event. EduQuencher shall be responsible for
                the timing, content, cost, and method of notice and compliance
                with such laws as they relate to users that are not associated
                with a School account.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">Third Party Reports</h4>
              <p className="mb-3">
                EduQuencher may utilize third-party consumer reporting agencies
                that perform, among other things, criminal background checks,
                sex offender registry checks, motor vehicle records checks,
                credit checks, and identification verifications (“consumer
                reports”). EduQuencher does not endorse or make any
                representations or warranties regarding the reliability of such
                consumer reports or the accuracy, timeliness, or completeness of
                any information in the consumer reports. EduQuencher does not
                independently verify information in the consumer reports.
              </p>
              <p className="mb-3">
                EduQuencher may collect, use, and disclose the information in
                the consumer reports. EduQuencher may, in its sole discretion,
                review and rely on the information in the consumer reports in
                deciding whether to suspend or terminate a Tutor or to
                investigate a complaint about a Tutor, but EduQuencher shall not
                be responsible or liable in any way in the event that any
                information in the consumer reports about any person, including
                without limitation any Tutor, is not accurate, timely, or
                complete. Tutors who are the subject of consumer reports may
                contact the service provider to dispute the accuracy,
                timeliness, or completeness of such information. EduQuencher
                reserves the right to suspend and/or terminate a Tutor based on
                information in the consumer reports or for any other reason in
                EduQuencher’s sole discretion.
              </p>
              <p className="mb-3">
                EduQuencher may make available one or more third-party
                verification services that enable Users of the Site to inquire
                about information including, but not limited to, another User’s
                identity and criminal history. Use of a third-party verification
                service is voluntary for both the party requesting the
                verification and the party undergoing the verification. You
                agree that EduQuencher shall not be held responsible or liable
                in any way if any information provided by a third-party
                verification service is inaccurate. When a third-party
                verification service is used, you warrant that you will comply
                with the Fair Credit Reporting Act, 15 USC 1681.
              </p>
              <p className="mb-3">
                See{" "}
                <a
                  href="https://www.ftc.gov/legal-library/browse/statutes/fair-credit-reporting-act"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.ftc.gov/legal-library/browse/statutes/fair-credit-reporting-act
                </a>{" "}
                for details.
              </p>

              <section id="subscription-terms"><h4 className="fw-semibold mt-4 mb-2">Subscription Terms</h4></section>
              <p className="mb-3">
                This section outlines additional terms that apply to your use of EduQuencher’s subscription-based collections as a learner (“Subscription Plans”). By subscribing, you agree to the terms in this section.
                <strong>Note</strong>: Use of EduQuencher for institutional or enterprise purposes may be governed by a separate agreement between EduQuencher and the subscribing organization.
               </p>
               <p className="mb-3"><strong>Subscription Plans.</strong>
                When you subscribe to a Subscription Plan, you receive a limited, non-exclusive, non-transferable license to access and view the content included in that plan via EduQuencher’s platform.
                Your Subscription Plan may include access to interactive environments, such as workspaces or live sessions (“Interactive Sessions”), which may be provided by third-party partners. These sessions are subject to their own terms and usage limits, and you are responsible for complying with any third-party terms.
                The scope, features, and pricing of your Subscription Plan are determined by the specific plan you purchase or renew. Subscriptions are non-transferable and may not be shared.
                EduQuencher reserves the right to revoke access to any content within a Subscription Plan for legal or policy reasons at any time and at its sole discretion, such as if we lose the rights to offer certain content.</p>

                <p className="mb-3"><strong>Account Management.</strong>
                You may cancel your subscription by going to your profile section and cancel subscription button. If you cancel your subscription to a Subscription Plan, your access to that Subscription Plan will automatically end on the last day of your billing period. Subscriptions are not pro-rated basis. On cancellation, you will not be entitled to receive a refund or credit of any fees already paid for your subscription, unless otherwise required by applicable law. For clarity, cancellation of a subscription does not terminate your EduQuencher account.</p>
                <p className="mb-3"><strong>Free Trials & Renewals.</strong>
                Your subscription may begin with a free trial, the duration of which will be specified during sign-up. EduQuencher determines eligibility for free trials at its sole discretion and may limit access or duration. We reserve the right to terminate a free trial if we determine ineligibility.
                At the end of the free trial, the subscription fee for the next billing cycle will be charged automatically unless you cancel before the trial ends. Subscriptions renew automatically based on your selected plan (e.g., monthly or annually).</p>

                <p className="mb-3"><strong>Payments and Billing.</strong>
                Subscription fees are listed at the time of purchase. Taxes may be added as required by law. Payments are non-refundable, and no credits are issued for partially used periods unless required by law. Refund eligibility may vary by location
                To subscribe, you must provide a valid payment method. By subscribing, you authorize EduQuencher and its payment providers to process payments using your billing information. Subscriptions renew automatically, and fees are charged to your payment method at the start of each term.
                If your payment method is updated by our payment provider, you authorize us to continue charging the applicable fees. If payment fails or a chargeback is granted, we may suspend or terminate your subscription.
                EduQuencher reserves the right to modify Subscription Plans or adjust pricing at its sole discretion. Any changes will take effect after notifying you, unless otherwise required by law.</p>
              

              <h4>Using EduQuencher at Your Own Risk</h4>
              <p>EduQuencher is a platform that enables educators to create and publish learning content, and allows learners to engage with instructors for educational purposes. As with any open platform where users can share content and interact, there may be risks involved, and you use EduQuencher at your own discretion.
                EduQuencher does not review or edit content for legal compliance and is not in a position to verify the legality or accuracy of the content shared by instructors. We do not exercise editorial control over the content available on the platform and therefore cannot guarantee its reliability, validity, accuracy, or truthfulness. If you choose to access content, you do so at your own risk and are responsible for evaluating the information provided.
                You may encounter content that you find offensive, inappropriate, or objectionable. EduQuencher is not responsible for filtering such content and assumes no liability for your access to or enrollment in any course or session, to the extent permitted by law. This includes content related to health, wellness, or physical activities. You acknowledge the inherent risks associated with such content—including potential illness, injury, or other adverse outcomes—and accept full responsibility for your choices before, during, and after engaging with it.
                When interacting directly with instructors or other learners, please exercise caution regarding the personal information you share. While EduQuencher restricts the types of information instructors may request, we do not control how users handle the information they obtain. For your safety, we recommend not sharing personal contact details such as your email address or phone number.
                EduQuencher does not employ instructors and is not responsible for any interactions between instructors and learners. We are not liable for any disputes, claims, injuries, losses, or damages that may arise from such interactions.
                Additionally, our platform may contain links to third-party websites that we do not own or control. EduQuencher is not responsible for the content, privacy practices, or any other aspect of these external sites. We encourage you to review their terms and privacy policies before engaging with them.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">
                Confidentiality of EduQuencher Information
              </h4>
              <p className="mb-3">
                You may obtain direct access via the Site to certain
                confidential information of EduQuencher and its affiliates,
                including without limitation technical, contractual, product,
                program, pricing, marketing, and other valuable information that
                should reasonably be understood as confidential (“Confidential
                Information”). You must hold Confidential Information in strict
                confidence. All right, title, and interest in the Confidential
                Information remains with EduQuencher and its affiliates.
              </p>
              <p className="mb-3">
                The Terms impose no obligation upon you with respect to
                Confidential Information that you can establish by legally
                sufficient evidence:
                <br />
                (a) you possessed prior to your receipt from EduQuencher,
                without an obligation to maintain its confidentiality;
                <br />
                (b) is or becomes generally known to the public through no act
                or omission by you, or otherwise without violation of the Terms;
                <br />
                (c) you obtained from a third party who had the right to
                disclose it, without an obligation to keep such information
                confidential;
                <br />
                (d) you independently developed without the use of Confidential
                Information and without the participation of individuals who
                have had access to it; or
                <br />
                (e) in response to a valid order by a court or other
                governmental body, or as otherwise required by law, or as
                necessary to establish the rights of either party under these
                Terms and as disclosed after prior notice to EduQuencher
                adequate to afford EduQuencher the opportunity to object to the
                disclosure.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">User Content</h4>
              <p className="mb-3">
                You are solely responsible for any content that you create,
                transmit, or display while using the Site.
              </p>
              <p className="mb-3">
                EduQuencher may now or in the future allow Users to submit,
                post, display, provide, or otherwise make available content such
                as text, images, videos, files, documents, comments, questions,
                and other content or information (any such materials a User
                submits, posts, displays, provides, or otherwise makes available
                on the Site is referred to as "User Content").
              </p>
              <p className="mb-3">
                We claim no ownership rights over User Content created by you.
                The User Content you create remains yours.
              </p>
              <p className="mb-3">
                By submitting, posting, displaying, providing, or otherwise
                making available any User Content on or through the Site, you
                expressly grant, and you represent and warrant that you have all
                rights necessary to grant, to EduQuencher a royalty-free,
                sublicensable, transferable, perpetual, irrevocable,
                non-exclusive, worldwide license to use, reproduce, modify,
                publish, list information regarding, edit, translate,
                distribute, syndicate, publicly perform, publicly display, and
                make derivative works of all such User Content in whole or in
                part, and in any form, media or technology, whether now known or
                hereafter developed, for use in connection with EduQuencher’s
                (and its successors' and affiliates') business, including
                without limitation for promoting and redistributing part or all
                of the Site (and derivative works thereof) in any media formats
                and through any media channels. You also hereby grant each User
                of the Site a non-exclusive license to access your User Content
                through the Site, and to use, reproduce, distribute, display,
                and perform such User Content as permitted through the
                functionality of the Site and under this Agreement.
              </p>
              <p className="mb-3">
                You must have the legal right to the User Content you submit to
                the Site. You may not upload or post any User Content to the
                Site that infringes the copyright, trademark, or other
                intellectual property rights of a third party nor may you upload
                User Content that violates any third party's right of privacy or
                right of publicity. You may post only User Content that you have
                permission to post from the owner or by law.
              </p>
              <p className="mb-3">
                Users shall not create, upload, post, send, receive, or store
                User Content that:
                <br />
                (a) is inaccurate, harmful, obscene, pornographic, defamatory,
                racist, violent, offensive, harassing, inconsistent with the
                EduQuencher mission or otherwise objectionable to EduQuencher or
                other Users;
                <br />
                (b) includes unauthorized disclosure of personal information;
                <br />
                (c) violates or infringes anyone’s intellectual property rights;
                or
                <br />
                (d) contains software viruses or any other computer code, files,
                or programs designed to interrupt, destroy, or limit the
                functionality of any computer software or hardware or
                telecommunications equipment.
              </p>
              <p className="mb-3">
                EduQuencher reserves the right to edit or remove User Content
                that violates these Terms, that contains third-party commercial
                advertisements, or for any other reason it deems necessary.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">
                Terms of Transacting Business
              </h4>
              <p className="mb-3">
                Users must abide by EduQuencher’s tutor and student payment
                policies. Users must pay all costs associated with the services
                through EduQuencher. These costs include but are not limited to:
                <br />
                (a) a tutor’s hourly rate as listed;
                <br />
                (b) travel and transportation fees;
                <br />
                (c) cancellation fees as described in a tutor’s cancellation
                policy, which can be found on a tutor’s profile on the Site;
                <br />
                (d) a service fee as listed; and
                <br />
                (e) the Platform Fee arranged between the Tutor and EduQuencher.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">
                Advertisements and Promotions
              </h4>
              <p className="mb-3">
                EduQuencher may run advertisements and promotions from third
                parties on the Site. Your correspondence or business dealings
                with, or participation in promotions of, advertisers other than
                EduQuencher, found on or through the Site, including payment and
                delivery of related goods or services, and any other terms,
                conditions, warranties, or representations associated with such
                dealings, are solely between you and such advertiser.
                EduQuencher is not responsible or liable for any loss or damage
                of any sort incurred as the result of any such dealings or as
                the result of the presence of such non–EduQuencher advertisers
                on the Site.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">
                Text Message Notifications
              </h4>
              <p className="mb-3">
                Tutors may opt in to receive text message notifications for new
                student messages, new message reminders, job opportunities, and
                more (“Text Message Program”). Please note that standard data
                and messaging rates may apply for any text message
                notifications. Please contact your mobile phone carrier for
                details.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">
                Content Provided via Links
              </h4>
              <p className="mb-3">
                You may find links to other websites or resources on the Site.
                You acknowledge and agree that EduQuencher is not responsible
                for the availability of such external websites or resources and
                does not endorse and is not responsible or liable for any
                content, advertising, products, or other materials on or
                available from such websites or resources. EduQuencher will not
                be responsible or liable, directly or indirectly, for any actual
                or alleged damage or loss caused by or in connection with use of
                or reliance on any such content, goods, or services available on
                or through any such site or resource.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">
                Intellectual Property Rights
              </h4>
              <p className="mb-3">
                EduQuencher grants you permission (which may be revoked at any
                time for any reason or no reason) to use the Site for the
                purposes provided herein and in accordance with these Terms and
                solely for your own personal, non-commercial use (except as
                provided herein), provided you do not remove any trademark,
                copyright, or other notice. No other use is permitted. You may
                not, for example, incorporate the information, content, or other
                material in any database, compilation, archive, or cache. Except
                as specifically authorized by EduQuencher, you may not deep-link
                to the Site for any purpose or access the Site manually or with
                any robot, spider, web crawler, extraction software, automated
                process, or device to scrape, copy, or monitor any portion of
                the Site or any information, content, or material on the Site.
                EduQuencher reserves all of its statutory and common law rights
                against any person or entity who violates this paragraph. You
                may not link or frame to any pages of the Site or any content
                contained therein, whether in whole or in part, without prior
                written consent from EduQuencher. You may like or follow
                EduQuencher or share links to the Site via social networking
                technology referenced on the Site. Any rights not expressly
                granted herein are reserved.
              </p>
              <p className="mb-3">
                Except as expressly authorized by EduQuencher or by content
                providers, you agree not to reproduce, modify, rent, lease,
                loan, sell, distribute, mirror, frame, republish, download,
                transmit, or create derivative works of the content of others,
                in whole or in part, by any means. You must not modify,
                decompile, or reverse engineer any software EduQuencher
                discloses to you, and you must not remove or modify any
                copyright or trademark notice, or other notice of ownership.
              </p>
              <p className="mb-3">
                <strong>EduQuencher Trademarks</strong> means all names, marks,
                brands, logos, designs, trade dress, slogans, and other
                designations EduQuencher uses in connection with its products
                and services. You may not remove or alter any EduQuencher
                Trademarks, or co-brand your own products or material with
                EduQuencher Trademarks, without EduQuencher’s prior written
                consent. You acknowledge EduQuencher’s rights in EduQuencher
                Trademarks and agree that any use of EduQuencher Trademarks by
                you shall inure to EduQuencher’s sole benefit. You agree not to
                incorporate any EduQuencher Trademarks into your trademarks,
                service marks, company names, internet addresses, domain names,
                or any other similar designations, for use on or in connection
                with computer or internet-related products, services, or
                technologies.
              </p>
              <p className="mb-3">
                Unless explicitly stated herein, nothing in these Terms shall be
                construed as conferring any license to intellectual property
                rights. Permission is granted to display, copy, distribute, and
                download content owned by EduQuencher on the Site provided that:
                <br />
                (a) the copyright notice pertaining to the content remains, and
                a permission notice (e.g., “used with permission”) is added to
                such content;
                <br />
                (b) the use of such content is solely for personal and
                non-commercial use;
                <br />
                (c) such content will not be copied or posted on any networked
                computer or published in any medium, except as explicitly
                permitted by valid permission or license covering such
                materials; and
                <br />
                (d) no modifications are made to such content.
              </p>
              <p className="mb-3">
                This permission terminates automatically without notice if you
                breach any of the terms or conditions in this document. Upon
                termination, you must immediately destroy any downloaded and/or
                printed content.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">Copyright Infringement</h4>
              <p className="mb-3">
                EduQuencher respects the intellectual property of others, and we
                ask our Users to do the same. Accordingly, Users may not post,
                modify, distribute, or reproduce in any way any content on the
                Site that is copyrighted material you do not own or have
                permission to use, without obtaining prior written consent of
                the copyright owner. EduQuencher reserves the right, in its
                discretion, to remove any content if we believe it may infringe
                the copyright rights of others, and/or to terminate the accounts
                of Users who we believe to be infringers.
                <br />
                <br />
                If you believe that your work has been copied and posted on the
                Site in a way that constitutes copyright infringement, we will
                respond to notices of alleged infringement that comply with the
                Digital Millennium Copyright Act of 1998 (the “DMCA”).
                <br />
                <br />
                If you believe in good faith that content or material hosted on
                the Site infringes your copyright, you (or your agent) may send
                EduQuencher a notice requesting that the content or material be
                removed, or access to it blocked. The notice must include:
                <br />
                <br />• A physical or electronic signature of a person
                authorized to act on behalf of the owner of an exclusive right
                that is allegedly infringed;
                <br />• Identification of the copyrighted work claimed to have
                been infringed;
                <br />• Identification of the material that is claimed to be
                infringing and information reasonably sufficient to allow
                EduQuencher to locate it;
                <br />• The name, address, telephone number, and email address
                of the complaining party;
                <br />• A statement that the complaining party has a good faith
                belief that use of the content is not authorized by the
                copyright owner, its agent, or the law; and
                <br />• A statement that the information in the notification is
                accurate and, under penalty of perjury, that the complaining
                party is authorized to act on behalf of the owner.
                <br />
                <br />
                If you believe in good faith that a notice of copyright
                infringement has been wrongly filed against you, the DMCA
                permits you to send us a counter-notice. Notices and
                counter-notices must meet the then-current statutory
                requirements imposed by the DMCA; see{" "}
                <a
                  href="http://www.loc.gov/copyright"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  http://www.loc.gov/copyright
                </a>{" "}
                for details.
                <br />
                <br />
                EduQuencher’s agent for notice of claims of copyright or other
                intellectual property infringement can be reached as follows:
                <br />
                <br />
                By email:{" "}
                <a href="mailto:support@eduquencher.com">
                  support@eduquencher.com
                </a>
                <br />
                By mail:
                <br />
                EduQuencher
                <br />
                Attention: Copyright Agent
                <br />
                106 Candido CT, Manalapan, NJ - 07726
                <br />
                For details, see above.
              </p>
              <div className="alert alert-warning fw-bold">
                UNDER FEDERAL LAW, IF YOU KNOWINGLY MISREPRESENT THAT ONLINE
                MATERIAL IS INFRINGING, YOU MAY BE SUBJECT TO CRIMINAL
                PROSECUTION FOR PERJURY AND CIVIL PENALTIES, INCLUDING MONETARY
                DAMAGES, COURT COSTS, AND ATTORNEYS' FEES.
              </div>
              <p className="mb-3">
                Please note that this procedure is exclusively for notifying
                EduQuencher that your copyrighted material has been infringed.
                The preceding requirements are intended to comply with
                EduQuencher's rights and obligations under the DMCA, including
                17 U.S.C. §512(c), but do not constitute legal advice.
                <br />
                In accordance with the DMCA and other applicable law,
                EduQuencher has adopted a policy of terminating, in appropriate
                circumstances, Users who are deemed to be repeat infringers.
                EduQuencher may also at its sole discretion limit access to the
                Site and/or terminate the accounts of any Users who infringe any
                intellectual property rights of others, whether or not there is
                any repeat infringement.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">
                Termination and Suspension
              </h4>
              <p className="mb-3">
                EduQuencher reserves the right at any time and from time to time
                to modify or temporarily discontinue the Service (or any part
                thereof) with or without notice. You agree that EduQuencher
                shall not be liable to you or to any third party for any
                modification, suspension, or temporary discontinuance of the
                Service.
                <br />
                <br />
                You agree that EduQuencher, in its sole discretion, may suspend
                or terminate your password, account (or any part thereof), or
                use of the Service, for any reason, including, without
                limitation, for lack of use or if EduQuencher believes that you
                have violated or acted inconsistently with the letter or spirit
                of this Agreement. You agree that any termination of your access
                to the Service under any provision of this Agreement may be
                implemented without prior notice, and you acknowledge and agree
                that EduQuencher may immediately deactivate or delete your
                account and all data relating to your account and/or bar any
                further access to the Service. Further, you agree that
                EduQuencher shall not be liable to you or any third party for
                any termination of your access to the Service.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">
                Disclaimer of Warranties
              </h4>
              <p className="mb-3">
                YOU EXPRESSLY UNDERSTAND AND AGREE THAT:
                <br />
                <br />
                USE OF THE SITE IS AT YOUR SOLE RISK UNLESS OTHERWISE EXPLICITLY
                STATED. THE SITE, INCLUDING THE INFORMATION, SERVICES, AND
                CONTENT, IS PROVIDED ON AN “AS IS”, “AS AVAILABLE”, AND “WITH
                ALL FAULTS” BASIS. EDUQUENCHER DISCLAIMS ALL EXPRESS OR IMPLIED
                CONDITIONS, REPRESENTATIONS, AND WARRANTIES OF ANY KIND,
                INCLUDING ANY IMPLIED WARRANTY OR CONDITION OF MERCHANTABILITY,
                SATISFACTORY QUALITY, OR FITNESS FOR A PARTICULAR PURPOSE.
                EDUQUENCHER MAKES NO REPRESENTATIONS, WARRANTIES, CONDITIONS OR
                GUARANTEES AS TO THE USEFULNESS, QUALITY, SUITABILITY, TRUTH,
                ACCURACY, OR COMPLETENESS OF THE SITE.
                <br />
                <br />
                EDUQUENCHER MAKES NO WARRANTY OR REPRESENTATIONS THAT:
                <br />
                <br />
                (A) THE SITE WILL BE UNINTERRUPTED, TIMELY, SECURE, OR
                ERROR-FREE;
                <br />
                (B) THE RESULTS THAT MAY BE OBTAINED FROM THE USE OF THE WEBSITE
                WILL BE ACCURATE OR RELIABLE;
                <br />
                (C) THE QUALITY OF ANY PRODUCTS, SERVICES, CONTENT, INFORMATION,
                OR OTHER MATERIAL PURCHASED OR OBTAINED FROM TUTORS WILL MEET
                YOUR EXPECTATIONS OR REQUIREMENTS;
                <br />
                (D) ANY ERRORS IN THE SITE WILL BE CORRECTED; OR THAT THE
                SERVICES ARE APPROPRIATE FOR USE OR ACCESS OUTSIDE OF THE UNITED
                STATES.
                <br />
                <br />
                YOU ASSUME ALL RISK FOR ANY DAMAGE TO YOUR COMPUTER SYSTEM OR
                DEVICE OR LOSS OF DATA THAT RESULTS FROM OBTAINING ANY CONTENT
                FROM THE SITE, INCLUDING ANY DAMAGES RESULTING FROM COMPUTER
                VIRUSES.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">Limitation of Liability</h4>
              <p className="mb-3">
                THE SITE OFFERS A MARKETPLACE FOR THOSE SEEKING TUTORING
                SERVICES TO CONNECT WITH THOSE SEEKING TO PROVIDE TUTORING
                SERVICES.
                <br />
                <br />
                YOU UNDERSTAND AND AGREE THAT EDUQUENCHER HAS NO CONTROL OVER
                THE ACTS OR OMISSIONS OF ANY USER ON OR OFF THE SITE AND THAT
                EDUQUENCHER MAKES NO REPRESENTATIONS OR WARRANTIES ABOUT THE
                QUALITY OF THE SERVICES PROVIDED BY ANY USER. YOU UNDERSTAND AND
                AGREE THAT EDUQUENCHER IS NOT RESPONSIBLE FOR THE PERFORMANCE OR
                CONDUCT, WHETHER ON OR OFF THE SITE, OF ANY USER. AS SUCH,
                EDUQUENCHER EXPRESSLY DISCLAIMS, AND EACH USER EXPRESSLY
                RELEASES EDUQUENCHER FROM, ANY AND ALL LIABILITY WHATSOEVER FOR
                ANY CONTROVERSIES, CLAIMS, SUITS, INJURIES AND/OR DAMAGES
                ARISING FROM AND/OR IN ANY WAY RELATED TO THE SITE, INCLUDING
                WITHOUT LIMITATION ANY ACTS AND/OR OMISSIONS OF USERS ON OR OFF
                THE SITE.
                <br />
                <br />
                USERS OF THE SITE TRANSACT BETWEEN THEMSELVES. EDUQUENCHER WILL
                NOT BE INVOLVED IN ANY USER INTERACTIONS. EDUQUENCHER IS NOT
                RESPONSIBLE FOR DISPUTES, CLAIMS, LOSS, INJURY, OR DAMAGE OF ANY
                KIND THAT MIGHT ARISE DURING AND AFTER USER INTERACTION.
                <br />
                <br />
                TO THE FULL EXTENT PERMITTED BY LAW, EDUQUENCHER IS NOT LIABLE
                FOR ANY DIRECT, INDIRECT, PUNITIVE, SPECIAL, INCIDENTAL,
                CONSEQUENTIAL, OR EXEMPLARY DAMAGES (INCLUDING WITHOUT
                LIMITATION LOSS OF BUSINESS, REVENUE, PROFITS, GOODWILL, USE,
                DATA, ELECTRONICALLY TRANSMITTED ORDERS, OR OTHER ECONOMIC
                ADVANTAGE) ARISING OUT OF OR IN CONNECTION WITH THE SITE, EVEN
                IF EDUQUENCHER HAS PREVIOUSLY BEEN ADVISED OF, OR REASONABLY
                COULD HAVE FORESEEN, THE POSSIBILITY OF SUCH DAMAGES, HOWEVER
                THEY ARISE, WHETHER IN BREACH OF CONTRACT OR IN TORT (INCLUDING
                NEGLIGENCE), INCLUDING WITHOUT LIMITATION DAMAGES DUE TO:
                <br />
                <br />
                (A) THE USE OF OR THE INABILITY TO USE THE SITE;
                <br />
                (B) THE COST OR PROCUREMENT OF SUBSTITUTE GOODS AND SERVICES
                RESULTING FROM ANY GOODS, DATA, INFORMATION, OR SERVICES
                PURCHASED OR OBTAINED, OR MESSAGES RECEIVED OR TRANSACTIONS
                ENTERED INTO, THROUGH OR FROM THE SITE;
                <br />
                (C) STATEMENTS OR CONDUCT OF ANY THIRD PARTY ON THE SITE,
                INCLUDING WITHOUT LIMITATION UNAUTHORIZED ACCESS TO OR
                ALTERATION OF TRANSMISSION OR DATA, MALICIOUS OR CRIMINAL
                BEHAVIOR, OR FALSE OR FRAUDULENT TRANSACTIONS; OR
                <br />
                (D) CONTENT OR INFORMATION USERS MAY DOWNLOAD, USE, MODIFY, OR
                DISTRIBUTE.
                <br />
                <br />
                THESE LIMITATIONS SHALL APPLY NOTWITHSTANDING ANY FAILURE OF
                ESSENTIAL PURPOSE OF ANY LIMITED REMEDY. BECAUSE SOME
                JURISDICTIONS DO NOT ALLOW THE EXCLUSION OR LIMITATION OF
                LIABILITY FOR CONSEQUENTIAL OR INCIDENTAL DAMAGES, THE ABOVE
                LIMITATIONS MAY NOT APPLY TO YOU. IN NO EVENT SHALL
                EDUQUENCHER’S TOTAL LIABILITY TO YOU FOR ALL DAMAGES, LOSSES AND
                CAUSES OF ACTION, WHETHER IN CONTRACT, TORT (INCLUDING BUT NOT
                LIMITED TO, NEGLIGENCE) OR OTHERWISE, EXCEED (A) THE AMOUNT PAID
                BY YOU TO EDUQUENCHER OR AN EDUQUENCHER PARTNER, IF ANY, OR (B)
                $100 (WHICHEVER IS LESS).
                <br />
                <br />
                YOU AND EDUQUENCHER AGREE THAT THE WARRANTY DISCLAIMERS AND
                LIMITATIONS OF LIABILITY IN THESE TERMS ARE MATERIAL,
                BARGAINED-FOR BASES OF THIS AGREEMENT, AND THAT THEY HAVE BEEN
                TAKEN INTO ACCOUNT IN DETERMINING THE CONSIDERATION TO BE GIVEN
                BY EACH PARTY UNDER THIS AGREEMENT AND IN THE DECISION BY EACH
                PARTY TO ENTER INTO THIS AGREEMENT. YOU AND EDUQUENCHER AGREE
                THAT THE WARRANTY DISCLAIMERS AND LIMITATIONS OF LIABILITY IN
                THESE TERMS ARE FAIR AND REASONABLE.
                <br />
                <br />
                IF YOU ARE DISSATISFIED WITH THE SITE OR DO NOT AGREE TO ANY
                PROVISIONS OF THESE TERMS, YOUR SOLE AND EXCLUSIVE REMEDY IS TO
                DISCONTINUE USING THE SITE, EXCEPT AS MAY BE PROVIDED FOR IN
                THIS SECTION.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">Assumption of Risk</h4>
              <p className="mb-3">
                Users assume all risks when using the Site, including without
                limitation any and all of the risks associated with any online
                or offline interactions with other Users. Users shall take all
                necessary precautions, including without limitation following
                the recommendations set forth in EduQuencher’s Tutor and Student
                Safety Tips, when interacting with other Users.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">Indemnification</h4>
              <p className="mb-3">
                Users shall indemnify, defend, and hold harmless EduQuencher and
                its subsidiaries, affiliates, shareholders, officers, directors,
                agents, licensors, suppliers, other partners, employees, and
                representatives from and against any and all claims, demands,
                causes of action, losses, expenses, damages and/or liabilities,
                including reasonable attorney’s fees and court costs, incurred
                by EduQuencher in any way related to your:
                <br />
                <br />
                (a) acts and/or omissions on or off the Site;
                <br />
                (b) violation of any rights of another, including without
                limitation any alleged infringement of intellectual property or
                other right of any person or entity relating to the Site;
                <br />
                (c) breach of these Terms;
                <br />
                (d) disputes with or between other Users;
                <br />
                (e) use and/or misuse of the Site, including without limitation
                any information, content and/or materials thereon;
                <br />
                (f) violation of any applicable law or regulation;
                <br />
                (g) inaccurate, untimely, incomplete or misleading User
                information, including without limitation with respect to
                registration, profile or eligibility;
                <br />
                (h) misstatements and/or misrepresentations;
                <br />
                (i) use of links to third-party websites, including without
                limitation such websites’ availability, terms of use, privacy
                policy, information, content, materials, advertising, products
                and/or services;
                <br />
                (j) User information and any acts or omissions with respect to
                such User information;
                <br />
                (k) use of any information in third-party reports;
                <br />
                (l) use of third-party payment processing services;
                <br />
                (m) use of phone support services; and/or
                <br />
                (n) use of any services or products or any contracts or
                arrangements made or provided based on information, content
                and/or materials obtained on or through the Site.
                <br />
                <br />
                Users must cooperate as requested by EduQuencher in the defense
                of such claims. EduQuencher reserves the right, at its own
                expense, to assume the exclusive defense and control of any
                matter otherwise subject to indemnification by Users, and you
                shall not, in any event, settle any claim or matter on behalf of
                EduQuencher without the written consent of EduQuencher.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">Injunction</h4>
              <p className="mb-3">
                Notwithstanding the Arbitration terms set forth herein, Users
                agree that any material breach of the Terms will result in
                irreparable harm to EduQuencher for which damages would be an
                inadequate remedy and, therefore, in addition to its rights and
                remedies otherwise available at law, EduQuencher reserves the
                right to seek equitable relief through the court system,
                including both a preliminary and permanent injunction, if such a
                breach occurs. You waive any requirement for the posting of a
                bond or other security if EduQuencher seeks such an injunction.
                <br />
                <br />
                Notices; Modification and Termination of Services; Amendment of
                Terms
                <br />
                <br />
                EduQuencher may provide notice to Users via email, regular mail,
                or posting notices or links to notices on the Site. EduQuencher
                reserves the right at any time to modify, suspend or terminate
                the services (or any part thereof), and/or use of or access to
                them, with or without notice. EduQuencher may also delete, or
                bar access to or use of, all related information and files.
                EduQuencher will not be liable to Users or any third party for
                any modification, suspension, or termination of service, or loss
                of related information.
                <br />
                <br />
                EduQuencher may amend these Terms at any time by posting the
                amended terms on this Site. Your continued use of the Site
                following such update constitutes your acceptance of the revised
                Terms. If you do not agree to any of the terms in this Agreement
                or to any future terms in a future revision of this Agreement,
                do not use or access (or continue to access) the Site.
                <br />
                <br />
                Notwithstanding the foregoing, EduQuencher shall not make any
                material change to the Terms that relate to the collection or
                use of Student Data without first giving notice to the school or
                parent and providing a choice before the Student Data is used in
                a materially different manner than was disclosed when the
                information was collected.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">Governing Law; Waivers</h4>
              <p className="mb-3">
                This Agreement shall be governed by and construed in accordance
                with the substantive laws, without regard to choice-of-law
                rules, of the State of New Jersey. You agree to submit to the
                personal jurisdiction of the federal and state courts located in
                Monmouth County, New Jersey for any actions for which we retain
                the right to seek injunctive or other equitable relief in a
                court of competent jurisdiction to prevent the actual or
                threatened infringement, misappropriation or violation of our
                copyrights, trademarks, trade secrets, patents, or other
                intellectual property or proprietary rights, as set forth in the
                Arbitration provision above, including any provisional relief
                required to prevent irreparable harm. You agree that Monmouth
                County, New Jersey is the proper forum for any appeals of an
                arbitration award or for trial court proceedings if the
                arbitration provision is found to be unenforceable.
              </p>
              <div className="alert alert-warning fw-bold">
                WITH RESPECT TO ALL PERSONS AND ENTITIES, REGARDLESS OF WHETHER
                THEY HAVE OBTAINED OR USED THE SERVICE FOR PERSONAL, COMMERCIAL
                OR OTHER PURPOSES, ALL CLAIMS MUST BE BROUGHT IN THE PARTIES'
                INDIVIDUAL CAPACITY, AND NOT AS A PLAINTIFF OR CLASS MEMBER IN
                ANY PURPORTED CLASS ACTION, COLLECTIVE ACTION, PRIVATE ATTORNEY
                GENERAL ACTION OR OTHER REPRESENTATIVE PROCEEDING. THIS WAIVER
                APPLIES TO CLASS ARBITRATION, AND, UNLESS WE AGREE OTHERWISE,
                THE ARBITRATOR MAY NOT CONSOLIDATE MORE THAN ONE PERSON'S
                CLAIMS. YOU AGREE THAT, BY ENTERING INTO THIS AGREEMENT, YOU AND
                EDUQUENCHER ARE EACH WAIVING THE RIGHT TO A TRIAL BY JURY OR TO
                PARTICIPATE IN A CLASS ACTION, COLLECTIVE ACTION, PRIVATE
                ATTORNEY GENERAL ACTION, OR OTHER REPRESENTATIVE PROCEEDING OF
                ANY KIND.
              </div>

              <h4 className="fw-semibold mt-4 mb-2">Entire Agreement</h4>
              <p className="mb-3">
                These Terms constitute the entire agreement between you and
                EduQuencher relating to their subject matter, and cancel and
                supersede any prior versions of the Terms. You may not assign or
                otherwise transfer the Terms or any right granted hereunder. You
                also may be subject to additional terms and conditions that may
                apply when you use the EduQuencher Site or third-party products
                or services.
              </p>
              {/* <hr className="my-5" />
              <h2 className="fw-bold mb-3">Tutor Terms and Agreement</h2>
              <p className="mb-3">
                This legally binding agreement ("Agreement") is made between you
                ("Independent Tutor") and <strong>EduQuencher, Inc.</strong>{" "}
                ("EduQuencher"). Both parties agree to enter into this Agreement
                electronically, in accordance with the New Jersey Uniform
                Electronic Transactions Act (UETA).
              </p>
              <h4 className="fw-semibold mt-4 mb-2">
                1. Access to EduQuencher Marketplace
              </h4>
              <p className="mb-3">
                EduQuencher provides an online platform connecting students
                ("Students") with tutors ("Tutors"). By agreeing to these terms,
                you are granted access to this platform solely to promote and
                offer your independent tutoring services. You may not advertise
                or sell unrelated products or services through the platform.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">2. Independent Status</h4>
              <p className="mb-3">
                You acknowledge that EduQuencher only facilitates connections
                between Tutors and Students and does not employ or contract
                Tutors directly. Any tutoring services you provide are arranged
                solely between you and the Student. This Agreement does not
                create an employment, partnership, or franchise relationship
                between you and EduQuencher.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">
                3. Non-Exclusive Relationship
              </h4>
              <p className="mb-3">
                This Agreement is non-exclusive. You are free to offer your
                services elsewhere, including other tutoring platforms or
                unrelated work, without restriction.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">
                4. Scheduling and Cancellations
              </h4>
              <p className="mb-3">
                You set your own availability and session times. You are also
                responsible for establishing and communicating your own
                cancellation and no-show policies to Students. Students can
                cancel until 4:00 PM on the day prior to the scheduled session
                and entire fee will be refunded. Any cancelations post that time
                frame will not be refunded.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">5. Platform Fee</h4>
              <p className="mb-3">
                You determine your own tutoring rates. EduQuencher charges a
                platform fee of 20%, which will be deducted from payments
                collected from Students on your behalf. You agree not to accept
                direct payments from Students. The Platform Fee shall be
                determined pursuant to EduQuencher's Tutor Payment Policies.
                Independent Tutor agrees that under no circumstances will
                Independent Tutor attempt to seek or receive compensation for
                services provided hereunder directly from Students.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">6. Payment Process</h4>
              <p className="mb-3">
                You must follow EduQuencher’s Tutor Payment Policies and confirm
                that Students have valid billing information and tuition fee is
                paid before beginning sessions. After each session, you must log
                session details on the platform to initiate payment. If
                requested, you may provide a summary of services to the student.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">7. Expenses</h4>
              <p className="mb-3">
                You are responsible for all costs related to your tutoring
                services, including preparation, materials, and transportation.
                EduQuencher will not reimburse any expenses.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">
                8. Supplies and Equipment
              </h4>
              <p className="mb-3">
                You must provide your own tools, materials, and equipment
                necessary to conduct tutoring sessions.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">9. Taxes</h4>
              <p className="mb-3">
                You are solely responsible for reporting and paying all
                applicable federal, state, and local taxes related to your
                earnings. EduQuencher does not withhold any taxes on your
                behalf.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">10. Benefits</h4>
              <p className="mb-3">
                As an independent business operator, you are not eligible for
                any benefits offered by EduQuencher, including health insurance
                or retirement plans.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">11. Insurance</h4>
              <p className="mb-3">
                EduQuencher does not provide Workers’ Compensation or any other
                insurance for Tutors. You are responsible for obtaining any
                necessary insurance coverage.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">12. Confidentiality</h4>
              <p className="mb-3">
                You agree to keep all Student information—such as names, contact
                details, and service requests—strictly confidential, both during
                and after the term of this Agreement. This information may only
                be used to fulfill your tutoring obligations.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">13. Tutor Documents</h4>
              <p className="mb-3">
                Independent Tutor agrees that EduQuencher may retain copies of
                any documents created by or received from the Tutor in
                connection with services provided. These documents ("Tutor
                Documents") may be used solely for administrative or
                record-keeping purposes.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">14. Indemnification</h4>
              <p className="mb-3">
                Independent Tutor agrees to indemnify and hold harmless
                EduQuencher, its subsidiaries, affiliates, other independent
                contractors and their respective directors, officers, employees
                and agents, from and against any and all claims, losses,
                expenses, costs, liabilities and damages (including any legal
                fee and expenses), any and all injuries, whether direct,
                consequential or incidental in nature, which result from, are
                connected with or arise out of the performance by Independent
                Tutor of work performed pursuant to this Agreement, including
                any act by Independent Tutor inconsistent with Independent
                Tutor's obligations and duties under this Agreement. Independent
                Tutor understands that EduQuencher offers an Internet-based
                marketplace for prospective Students to connect with prospective
                Tutors. Accordingly, EduQuencher makes no representations to
                Independent Tutor about the suitability, character or background
                of any EduQuencher user (including, without limitation, Students
                or their parents/guardians), nor does EduQuencher perform any
                type of background check on users (including, without
                limitation, Students or their parents/guardians). It is
                Independent Tutor's sole duty to exercise Independent Tutor's
                own judgment, protocols and/or standards when considering
                whether to engage in tutoring services with a prospective
                Student. Independent Tutor understands and agrees that it is
                Independent Tutor's responsibility to conduct any and all
                background and reference checks regarding prospective Students
                and other Site users.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">
                15. Site Content and Copyright
              </h4>
              <p className="mb-3">
                EduQuencher does not claim ownership of any content you submit
                to the platform, such as lessons, worksheets, videos, or blog
                posts ("Site Content"). However, unless otherwise agreed, all
                Site Content is considered non-confidential. You grant
                EduQuencher a worldwide, royalty-free, nonexclusive license to
                use, modify, distribute, and publish this content. You also
                confirm that you have the right to share and authorize the use
                of any content you upload.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">16. Assignment</h4>
              <p className="mb-3">
                You may not transfer or assign this Agreement to another party
                without EduQuencher’s prior written consent.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">17. Academic Integrity</h4>
              <p className="mb-3">
                You agree not to use the platform to engage in academic
                dishonesty, such as completing assignments, taking tests, or
                violating institutional conduct policies on behalf of a student.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">
                18. Account Deactivation
              </h4>
              <p className="mb-3">
                You may deactivate your account at any time. EduQuencher may
                also deactivate your account for reasons including, but not
                limited to:
              </p>
              <ul className="mb-3 ps-4 list-disc">
                <li>Failure to meet platform requirements.</li>
                <li>Breach of this Agreement or misuse of the platform.</li>
                <li>
                  Attempting to solicit Students off-platform for personal gain.
                </li>
                <li>
                  Legal issues such as restraining orders or convictions
                  involving violence, minors, fraud, or abuse.
                </li>
                <li>Unresolved or excessive Student complaints.</li>
                <li>Repeated failure to respond to messages.</li>
                <li>Or for any reason, with 30 days’ written notice.</li>
              </ul>
              <p className="mb-3">
                If your account is deactivated, you will be notified via email.
                The same applies for professionals – instructor as well.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">19. Amendments</h4>
              <p className="mb-3">
                This Agreement may only be modified in writing, with clear
                reference to this Agreement, and signed by both parties.
                Modifications may be executed electronically in accordance with
                applicable electronic transaction laws.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">20. Severability</h4>
              <p className="mb-3">
                If any part of this Agreement is found to be invalid or
                unenforceable, the remaining provisions will continue in full
                force. Any invalid term will be adjusted as needed to remain
                lawful and enforceable.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">
                21. Incorporation of Terms of Use
              </h4>
              <p className="mb-3">
                The EduQuencher Terms of Use are incorporated into this
                Agreement and form part of its terms.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">22. Governing Law</h4>
              <p className="mb-3">
                This Agreement is governed by the laws of the State of Illinois,
                without regard to conflict of law principles.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">23. Background Check</h4>
              <p className="mb-3">
                EduQuencher may utilize third-party consumer reporting agencies
                that perform background checks, which may include criminal
                background checks, sex offender registry checks, motor vehicle
                records checks, credit checks, and identification verifications
                (“consumer reports”) before onboarding the tutor.
              </p>
              <h4 className="fw-semibold mt-4 mb-2">24. Entire Agreement</h4>
              <p className="mb-3">
                This document represents the full and complete agreement between
                you and EduQuencher regarding your use of the platform. It
                supersedes all prior agreements or understandings, whether
                written or oral.
              </p> */}
              {/* <div className="alert alert-info fw-bold my-4">
                <div className="mb-2 d-flex align-items-start">
                  <input
                    type="checkbox"
                    className="form-check-input me-2 mt-1"
                    id="agreeTerms"
                    name="agreeTerms"
                  />
                  <label htmlFor="agreeTerms" className="form-check-label">
                    I voluntarily agree to be bound by all terms provided in the
                    above Independent Tutor Agreement as of today's date. I
                    understand that I may refuse to conduct this transaction
                    with EduQuencher by electronic means.
                  </label>
                </div>
                <div className="mb-2 d-flex align-items-start">
                  <input
                    type="checkbox"
                    className="form-check-input me-2 mt-1"
                    id="agreeToU"
                    name="agreeToU"
                  />
                  <label htmlFor="agreeToU" className="form-check-label">
                    I have read and agree to the terms of use.
                  </label>
                </div>
                <div className="mb-2 d-flex align-items-start">
                  <input
                    type="checkbox"
                    className="form-check-input me-2 mt-1"
                    id="ssnConfirm"
                    name="ssnConfirm"
                  />
                  <label htmlFor="ssnConfirm" className="form-check-label">
                    I have a valid Social Security number, I am authorized to
                    work in the United States, and I am at least 18 years of age
                    or older.
                  </label>
                </div>
              </div>
              <div className="mb-3">
                <strong>
                  The following is your digital signature. Please use your legal
                  name.
                </strong>
                <div className="row mt-3">
                  <div className="col-md-6 mb-2">
                    <label htmlFor="legalFirstName" className="form-label">
                      Legal first name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="legalFirstName"
                      name="legalFirstName"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="col-md-6 mb-2">
                    <label htmlFor="legalLastName" className="form-label">
                      Legal last name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="legalLastName"
                      name="legalLastName"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
              </div> */}
            </div>

            {/* Tutor Payment Policy Section */}
            {/* <div className="col-xl-8 mx-auto">
              <hr className="my-5" />
              <h2 className="fw-bold mb-3">EduQuencher Tutor Payment Policy</h2>
              <h3 className="mb-3">
                Getting Paid for Lessons
              </h3>
              <p>
                To ensure you get paid for your tutoring sessions, please follow these rules:
              </p>
              <ul className="mb-3 ps-4 list-disc">
                <li>
                  <strong>Accurate Lesson Info:</strong> Make sure the lesson time, subject, and student name are correct.
                </li>
                <li>
                  <strong>Student Payment Method:</strong> Before each lesson, confirm the student has a valid payment method on file and the payment is made prior to the session.
                </li>
                <li>
                  <strong>Approved Lesson Format:</strong> Lessons must be in-person or through EduQuencher’s online tools. If using another method (like email or phone), get written confirmation from the student.
                </li>
                <li>
                  <strong>No Cheating:</strong> Tutoring must support learning—not doing work for the student.
                </li>
                <li>
                  <strong>Timely Entry:</strong> Enter lessons or cancellation fees within 14 days of the session.
                </li>
                <li>
                  <strong>Subject Approval:</strong> You must be approved to tutor in the subject you’re teaching.
                </li>
                <li>
                  <strong>No Direct Payments:</strong> Don’t accept cash, checks, or other direct payments from students.
                </li>
                <li>
                  <strong>Cancellation and No-Show Policy:</strong>
                  <ul className="ms-4 list-disc">
                    <li>
                      <strong>Student Cancellations:</strong> If a student cancels a class by 4:00 PM on the day prior to the scheduled session, they will receive a full refund. Cancellations made after 4:00 PM will not be eligible for a refund.
                    </li>
                    <li>
                      <strong>Student No-Shows:</strong> If a student does not attend a scheduled session without prior notice, the full tuition fee will be paid to the tutor.
                    </li>
                    <li>
                      <strong>Tutor Cancellations or No-Shows:</strong> If a tutor cancels a session or fails to attend, the student will receive a full refund, and EduQuencher will deduct a 20% commission from the tutor for the missed session.
                    </li>
                  </ul> </li>
                <li>
                  <strong>Eligibility:</strong> You must be 18+ and legally allowed to work in the U.S.
                </li>
              </ul>
              <h3 className="fw-semibold mt-4 mb-2">Payment Schedule</h3>
              <ul className="mb-3 ps-4 list-disc">
                <li>
                  Payments are made by<strong> Direct Deposit</strong> on the<strong> 1st and 15th</strong> of each month.
                </li>
                <li>
                  The direct deposit information should be entered through the EduQuencher platform under Tutor dashboard section.
                </li>
                <li>
                  Lessons must be entered <strong>5 days before</strong>  the payment date to be included.
                </li>
                <li>
                  If a payment is returned, update your bank info. Resent payments go out on the <strong>10th and 25th.</strong>
                </li>
              </ul>
              <h3 className="fw-semibold mt-4 mb-2">Tax Info</h3>
              <ul className="mb-3 ps-4 list-disc">
                <li>
                  You must provide a <strong>Social Security Number (SSN) </strong> or <strong> Employer Identification Number (EIN) </strong> before earning over <strong> $50.</strong>
                </li>
                <li>
                  Payments are held until this info is submitted. EduQuencher will not withhold any tax deductions and you are solely responsible for tax payments.
                </li>
              </ul>
              <h3 className="fw-semibold mt-4 mb-2">How Your Pay is Calculated</h3>
              <ul className="mb-3 ps-4 list-disc">
                <li>
                  You set your <strong>own hourly rate.</strong>
                </li>
                <li>
                  EduQuencher takes a <strong> 20% platform fee</strong>, so you receive <strong>80%</strong> of your rate.
                </li>
                <li>
                  Include any extra costs (like travel or prep time) in your hourly rate in case if you have.
                </li>
              </ul>

            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsCondition;


