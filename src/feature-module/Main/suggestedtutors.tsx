import React from 'react';
import FeatureTutor from './FeatureTutor';
import Browsetutor from './components/Browsetutor';

const SuggestedTutors = () => {
    return (
        <div>
            <h2>Suggested Tutors</h2>
            {/* <FeatureTutor /> */}
            <Browsetutor title=''/>
            {/* Render suggested tutors here */}
        </div>
    );
};

export default SuggestedTutors;
