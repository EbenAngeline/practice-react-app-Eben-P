function ProfileCard(props){
    return(
        <div className="profile-card">
        <h2> Name:{props.name}</h2>
        <h2> Age:{props.age}</h2>
        <h3> Bio:{props.bio}</h3>
        </div>
    );
}
export default ProfileCard;