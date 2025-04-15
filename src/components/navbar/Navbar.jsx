import styles from './Navbar.module.css';
import ThemeButton from '../themeToggleButton/ThemeToggleButton';
import { useTheme } from '../../context/ThemeProvider';

const Navbar = () => {

    const { darkMode } = useTheme();

    return (
        <div className={styles.container}>
            <nav className={`${styles.nav1}`}>
                {darkMode ? 
                    <img src="/images/iitrlogopngdark.png" alt="Indian Institute of Technology Roorkee" className={styles.iitrlogo} /> :
                    <img src="/images/iitrLogoPng.png" alt="Indian Institute of Technology Roorkee" className={styles.iitrlogo} />
                }
                <ul className={styles.navigationButton}>
                    <ThemeButton />
                </ul>
            </nav>
            <nav className={`${styles.nav2}`}>
                <ul className={`${styles.seminav}`}>
                    <li>About</li>
                    <li>Events</li>
                    <li>Committee</li>
                    <li>Human ethics</li>
                    <li>Research Integrity</li>
                    <li>Research Risk</li>
                    <li>Research Data Management</li>
                    <li>Downloads</li>
                    <li>Resources</li>
                </ul>
            </nav>
            <div className={styles.falseNav}></div>
        </div>
    );
};

export default Navbar;