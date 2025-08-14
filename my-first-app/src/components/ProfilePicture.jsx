import React from 'react';
import '../styles/Profile.css';

function ProfilePicture() {
    return (
        <>
        <div className = "profile-picture">
        <img 
            src="./src/assets/profile-photo.jpeg" 
            alt="Profile" 
        />
        </div>
        </>
    );
}

export default ProfilePicture;