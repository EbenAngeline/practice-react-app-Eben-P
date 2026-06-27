import React from "react";
import ProfileCard from "./ProfileCard";
function ProfileContainer(){
    const profiles =[
    {name:'Sudhan', age: 40 ,bio:"A software engineer who loves Hockey."},
    {name:'Alan',age: 21,bio: 'A software Engineer who loves soccer'},    
    {name:'Jesselin',age:15,bio:'A student who loves to play Lacrosse' }];
return (
<div className="profile-container">
    <h1> User Profile</h1>
    {profiles.map((profiles, index) =>(
        <ProfileCard key={index}
        name={profiles.name}
        age={profiles.age}
        bio={profiles.bio}/>
    ))} </div>
);
    }
    
export default ProfileContainer;