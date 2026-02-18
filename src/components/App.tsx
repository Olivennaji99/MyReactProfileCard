import ProfileCard from "./ProfileCard";
import '../styles/style.css'
import styles from './App.module.css';
export default function App() {
    return (
        <div>
            <h1 style={{textAlign:"center"}}>MY REACT PROFILE CARD</h1>
            <div className={styles.container}>

                <ProfileCard
                    name="Olive Nnaji"
                    role="Software Engineer"
                    location="Lagos, Nigeria"
                    image="/bd-edit.jpeg"
                    iconCount={5}
                
    
                    
                />
                <ProfileCard
                    name="Ngozi Nnaji"
                    role="Web Developer"
                    location="Abuja, Nigeria"
                    image="/myself.png"
                    iconCount={4}
                />

                <ProfileCard
                    name="Olive Ngozika"
                    role="FullStack Developer"
                    location="Enugu, Nigeria"
                    image="/me.png"
                    iconCount={3}
                />
            </div>
        </div>
    )
}