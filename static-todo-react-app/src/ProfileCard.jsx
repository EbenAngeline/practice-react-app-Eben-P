function ProfileCard(props){
    return(
        <div className="profile-card">
        <h2> Name:{props.name}</h2>
        <h3> Age:{props.age}</h3>
        <h2> Bio:{props.bio}</h2>
        </div>
    );
}

export default ProfileCard;