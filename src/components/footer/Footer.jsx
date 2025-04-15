import DesignContainer from '../designContainer/DesignContainer';
import Socials from '../socials/Socials';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.container}>
      <DesignContainer/>

      <div className={styles.line}></div>

      <div className={styles.upperSectionContainer}>
        <div className={styles.upperSection}>
          <div className={styles.box}>
            <h4>Contact Us</h4>
            <p>Phone: +91-1332-285XXX</p>
            <p>Email: humanethics@iitr.ac.in</p>
            <Socials/>
          </div>
          <div className={styles.box}>
            <h4>Quick Links</h4>
            <p>About</p>
            <p>Resources</p>
            <p>Team</p>
          </div>
          <div className={styles.box}>
            <h4>Location</h4>
            <p>IIT Roorkee</p>
            <p>Uttarakhand, India</p>
          </div>
        </div>
      </div>

      <div className={styles.line} style={{marginTop: "0"}}></div>

      <div className={styles.lowerLine}>
        © 2025 Indian Institute of Technology Roorkee
      </div>
    </footer>
  );
};

export default Footer;