import { useState } from 'react';
import './Profile.css';
// Make img in src folder
import profilePic from './assets/react.svg'; 

function Profile() {
  // UseState hook for tracking count
  const [count, setCount] = useState(0);

  return (
    <div className="profile-card">
      <img src={profilePic} className="profile-img" alt="Profile" />
      <h1>User Profile</h1>
      
      <div className="card">
        <p>Likes: {count}</p>
        <button onClick={() => setCount((count) => count + 1)}>
          Click to Like
        </button>
      </div>
    </div>
  )
}

export default Profile