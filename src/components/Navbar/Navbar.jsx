import React from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <div className={styles.logo}></div>
                <ul className={styles.navLinks}>
                    <li><a href="#case-studies">Project</a></li>
                    <li><a href="#experience">Experience</a></li>
                    <li><a href="#contact" className={styles.hireBtn}>Let's collaborate</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
