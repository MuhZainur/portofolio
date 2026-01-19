import React from 'react';
import { FaLinkedinIn, FaGithub, FaMedium } from 'react-icons/fa';
import styles from './Footer.module.css';
import { footerData } from '../../data/general';

import profilePic from '../../assets/profile_pic.png';

const Footer = () => {
    return (
        <footer id="contact" className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.ctaWrapper}>
                    <div className={styles.profileContainer}>
                        <img src={profilePic} alt="Profile" className={styles.profilePic} />
                    </div>
                    <div className={styles.ctaContent}>
                        <h2>{footerData.title}</h2>
                        <a href={`mailto:${footerData.email}`} className={styles.email}>{footerData.email}</a>

                        <div className={styles.socials}>
                            <a
                                href={footerData.socialLinks.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${styles.icon} ${styles.linkedin}`}
                            >
                                <FaLinkedinIn />
                            </a>
                            <a
                                href={footerData.socialLinks.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${styles.icon} ${styles.github}`}
                            >
                                <FaGithub />
                            </a>
                            <a
                                href={footerData.socialLinks.medium}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${styles.icon} ${styles.medium}`}
                            >
                                <FaMedium />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
