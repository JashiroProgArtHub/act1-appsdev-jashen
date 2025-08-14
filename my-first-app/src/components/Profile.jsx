import React from 'react';
import AboutMe from './AboutMe';
import Skills from './Skills';
import Button from './Button';
import '../styles/Profile.css';
import ProfilePicture from './ProfilePicture';

function Profile() {
    return (
        <>
        <div className="profile-container">
        <div className="left">
            <ProfilePicture/>
        </div>
        <div className="right">
            <AboutMe/>
            <Skills/>
            <Button label = "Greet" onClick={() => alert("Hello user, how are you?")}/>
        </div>
        </div>
        
        </>
    );
}

export default Profile;