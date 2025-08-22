import React from 'react';
import ImageWithBasePath from '../../../core/common/imageWithBasePath';
import { Link } from 'react-router-dom';

const StaticBlogDetail = () => (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-800 bg-white min-h-screen border border-dashed border-indigo-300 rounded-xl shadow-sm">
        <article className="prose prose-indigo max-w-none">
            <h1 className="text-3xl md:text-4xl font-bold text-center text-indigo-700 mb-8 leading-snug">
                Train Like a Pro: How EduQuencher’s AI Communication Coach Helps You Speak with Confidence
            </h1>

            <div className="flex justify-center mb-8">
                <ImageWithBasePath
                    className="rounded-2xl w-full max-w-2xl object-cover"
                    alt="AI Communication Coach"
                    src="assets/img/blog/homeblog1.jpeg"
                />
            </div>

            <section className="space-y-6">
                <p><strong>Strong communication skills are no longer optional.</strong> They influence job interviews, client meetings, public speaking, and everyday team interactions. However, gaining confidence as a speaker can be hard without the right tools. That’s why EduQuencher created a private, AI-powered communication coach that gives you real-time practice and feedback in a low-pressure space.</p>

                <p>This powerful AI communication app helps you improve your speaking skills through roleplay speech practice, real-time communication feedback, and goal-based sessions. It's built for professionals, job seekers, students, and anyone who wants to speak clearly and confidently.</p>

                <h2>Why Communication Training Still Falls Short</h2>
                <p>Most people know they need to improve their speaking, but traditional communication skills training can be expensive, slow, or intimidating. Live coaching often feels uncomfortable or unrealistic, and practicing with friends or colleagues doesn’t always offer honest feedback.</p>

                <p>EduQuencher changes that with a solution that fits your time, goals, and schedule. The AI speech coach works like a personal trainer for your voice. It listens, evaluates, and provides instant tips to help you improve one session at a time.</p>

                <h2>The Coach That Listens and Learns With You</h2>
                <p>The AI communication coach is part of EduQuencher’s learning platform. It uses advanced speech recognition and behavior analysis to guide you through realistic speaking situations. From job interviews to team pitches, you get customized support in a private space that helps you build confidence over time.</p>

                <p>You don’t have to wait for feedback. The app gives you input as you speak, helping you track small changes in pacing, tone, and word choice. You get better, more natural, and effective with each session.</p>

                <h2>Features That Make Practice Productive</h2>
                <ul className="list-disc list-inside space-y-2">
                    <li><strong>Interactive Roleplays:</strong> Practice for real-life scenarios like interviews, sales calls, presentations, or leadership updates. Choose the type of session you want, and the AI generates a realistic roleplay partner who responds based on your input.</li>
                    <li><strong>Real-Time Feedback:</strong> Get live feedback on pacing, filler words, tone, and clarity. You don’t have to guess if your message is working—the app shows you.</li>
                    <li><strong>Customizable Practice:</strong> Focus on specific goals and drill down into parts of your presentation until they feel natural.</li>
                    <li><strong>Analytics That Show Progress:</strong> Track metrics like word speed, filler usage, tone variation, and more through a personal dashboard.</li>
                    <li><strong>Advanced Roleplay With Multi-Personas:</strong> Simulate multi-audience situations like group presentations, sales panels, or interview boards.</li>
                </ul>

                <h2>Built for People Who Need to Perform</h2>
                <ul className="list-disc list-inside space-y-1">
                    <li>Job seekers who need interview preparation</li>
                    <li>Sales teams looking for pitch coaching</li>
                    <li>Public speakers prepping for big moments</li>
                    <li>Students and educators gaining confidence</li>
                    <li>Professionals presenting updates or strategies</li>
                </ul>

                <p>Each user gets access to unlimited practice and personalized feedback—train your timing, voice, and message like a pro.</p>

                <h2>Practice Like an Athlete, Perform Like a Pro</h2>
                <p>Just like athletes drill to improve form, speakers need safe, consistent practice. EduQuencher provides a space to rehearse without judgment—refine your opener, fine-tune your pitch, and automate your responses.</p>

                <h2>Start Training Today</h2>
                <p>EduQuencher’s AI speech coach helps you build life-changing speaking skills with privacy, flexibility, and real feedback you can act on.</p>

                <h2>Start Strong, Finish Stronger</h2>
                <p>We go beyond roleplay. EduQuencher also offers structured learning paths, professional certifications, and resume prep tools—all in one platform with affordable pricing and low tutor commissions.</p>

                <h3 className="text-xl font-semibold">Why You Should Join the Early Access Program:</h3>
                <ul className="list-disc list-inside space-y-1">
                <p>If you’re one of the first 100 households to join on Launch Day, you’ll get:</p>   
                    <li>3 months for free subscription for all learners and tutors.</li>
                    <li>A $10 credit per friend/learner you refer.</li>
                    <li>Gift cards for Providing feedback/testimonials.</li>
                    <li>And if you’re a tutor — 90% of the earnings for your first few classes.</li>
                    <li>So don’t wait — early adopter spots are limited. Go to EduQuencher.com right now and grab your 3 months free starting today.</li>
                </ul>

            </section>
        </article>
        <div className="flex justify-center mt-12">
            <div className="bg-blue-100 text-blue-800 px-6 py-4 rounded-lg border border-blue-300 text-center font-semibold shadow-sm">
                Join the Early Access Program
            </div>
        </div>
    </div>
);

export default StaticBlogDetail;
