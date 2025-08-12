import React from "react";
import CourseList from "../Courses/course-list/courseList";
import CourseGrid from "../Courses/courses-grid/courseGrid";
import InstructorGrid from "../student/explore/instructorGrid";
import MicrosoftCourses from "./Explore/professionalCourses/MicrosoftCourses";

const explore = () => {
    return (
        <div className="explore-page">
            <h1>Explore Courses</h1>
            {/* <p>Discover a variety of courses to enhance your skills and knowledge.</p> */}
            <CourseGrid />
            <h1>Explore Tutors</h1>
            <InstructorGrid />
            <MicrosoftCourses />
        </div>
    );
}

export default explore;