import styles from './Navbar.module.css';
import ThemeButton from '../themeToggleButton/ThemeToggleButton';
import { useTheme } from '../../context/ThemeProvider';
import { useState } from 'react';

const Navbar = () => {

    const { darkMode } = useTheme();
    const [flag, setFlag] = useState(-1);

    return (
        <div className={styles.container}>
            <nav className={`${styles.nav1}`}>
                <a href="https://iitr.ac.in" target="_blank" rel="noopener noreferrer" className={styles.iitrlogopng}>
                    {darkMode ? 
                        <img src="/images/iitrlogopngdark.png" alt="Indian Institute of Technology Roorkee" className={styles.iitrlogo} draggable="false" /> :
                        <img src="/images/iitrLogoPng.png" alt="Indian Institute of Technology Roorkee" className={styles.iitrlogo} draggable="false" />
                    }</a>
                <ul className={styles.navigationButton}>
                    <ThemeButton />
                </ul>
            </nav>
            <nav className={styles.nav2}>
                <ul className={styles.seminav}>
                    <li onMouseEnter={() => setFlag(0)}>About</li>
                    <li onMouseEnter={() => setFlag(1)}>Events</li>
                    <li onMouseEnter={() => setFlag(2)}>Committee</li>
                    <li onMouseEnter={() => setFlag(3)}>Human ethics</li>
                    <li onMouseEnter={() => setFlag(4)}>Applications</li>
                    <li onMouseEnter={() => setFlag(5)}>Downloads</li>
                    <li onMouseEnter={() => setFlag(6)}>Resources</li>
                </ul>

                {flag === 1 && (
                    <div className={styles.seminav_dropdown} onMouseLeave={() => setFlag(null)}>
                    <div className={styles.content}>
                        <div className={styles.box}>
                        <h4>Workshops</h4>
                        <div className={styles.list}>
                            <li>Faculty Workshops</li>
                            <li>Student Workshops</li>
                        </div>
                        </div>
                        <div className={styles.box}>
                        <h4>Ethics Committee Meetings</h4>
                        <div className={styles.list}>
                            <li>Upcoming Meeting</li>
                            <li>Past Meetings</li>
                        </div>
                        </div>
                    </div>
                    </div>
                )}

                {flag === 2 && (
                    <div className={styles.seminav_dropdown} onMouseLeave={() => setFlag(null)}>
                    <div className={styles.content}>
                        <div className={styles.box}>
                        <h4>Current Committee Members</h4>
                        <div className={styles.list}>
                            <li><a href="/docs/CurrentCommitteeMembers.pdf">Authority Letter</a></li>
                            <li>Members</li>
                        </div>
                        </div>
                        <div className={styles.box}>
                        <h4>Past Committee Members</h4>
                        <div className={styles.list}>
                            <li><a href="/docs/PastCommitteeMembers.pdf">Authority Letter</a></li>
                        </div>
                        </div>
                    </div>
                    </div>
                )}

                {flag === 3 && (
                    <div className={styles.seminav_dropdown} onMouseLeave={() => setFlag(null)}>
                    <div className={styles.content}>
                        <div className={styles.box}>
                        <h4>Clinical Trials</h4>
                        <div className={styles.list}>
                        </div>
                        </div>
                        <div className={styles.box}>
                        <h4>Research Integrity</h4>
                        <div className={styles.list}>
                        </div>
                        </div>
                        <div className={styles.box}>
                        <h4>Research Risks</h4>
                        <div className={styles.list}>
                        </div>
                        </div>
                        <div className={styles.box}>
                        <h4>Research Data Management</h4>
                        <div className={styles.list}>
                        </div>
                        </div>
                    </div>
                    </div>
                )}

                {flag === 4 && (
                    <div className={styles.seminav_dropdown} onMouseLeave={() => setFlag(null)}>
                    <div className={styles.content}>
                        <div className={styles.box}>
                        <h4>Approved Projects</h4>
                        <div className={styles.list}>
                            <li>Meething 21 Mar 2025</li>
                            <li>Meething 10 Jan 2025</li>
                            <li>Meething 16 Dec 2024</li>
                        </div>
                        </div>
                        <div className={styles.box}>
                        <h4>Pending Approvals</h4>
                        <div className={styles.list}>
                        </div>
                        </div>
                        <div className={styles.box}>
                        <h4>Rejected Projects</h4>
                        <div className={styles.list}>
                        </div>
                        </div>
                    </div>
                    </div>
                )}

                {flag === 5 && (
                    <div className={styles.seminav_dropdown} onMouseLeave={() => setFlag(null)}>
                    <div className={styles.content}>
                        <div className={styles.box}>
                        <h4>Templates</h4>
                        <div className={styles.list}>
                        </div>
                        </div>
                    </div>
                    </div>
                )}

                {flag === 6 && (
                    <div className={styles.seminav_dropdown} onMouseLeave={() => setFlag(null)}>
                    <div className={styles.content}>
                        <div className={styles.box}>
                        <h4>Bio Safety</h4>
                        <div className={styles.list}>
                            <li>Animal Safety Ethics Committee</li>
                            <li>Glacier Safety</li>
                            <li>Gene Academics</li>
                        </div>
                        </div>
                        <div className={styles.box}>
                        <h4>Internal Resources</h4>
                        <div className={styles.list}>
                        </div>
                        </div>
                        <div className={styles.box}>
                        <h4>External Resources</h4>
                        <div className={styles.list}>
                        </div>
                        </div>
                    </div>
                    </div>
                )}
                </nav>
        </div>
    );
};

export default Navbar;