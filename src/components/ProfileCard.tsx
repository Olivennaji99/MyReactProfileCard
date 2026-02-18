import '../styles/style.css'
// import { MdOutlineStar } from "react-icons/md";
import { FaStar } from "react-icons/fa";

export default function ProfileCard(props: { name: string, role: string, location: string, image: string, iconCount?: number }) {
    const { name, role, location, image, iconCount = 5 } = props;
    return (
        <div className="card-container">

            <div className="card">
                <div>
                    <img src={image} alt="profile picture" className="profile-image" />
                    <h2 className="profile-name">{name}</h2>
                    <p className="profile-role">{role}</p>
                    <p className="profile-location">{location}</p>
                    {/* {icon && <img src={icon} alt="icon" className="profile-icon" />} */}
                    <div className='profile-icon'>{iconCount > 0 ? Array(iconCount).fill(0).map((_, i) => <FaStar key={i} className="star-icon" />) : null}</div>
                </div>
            </div>
        </div>
    );


}

