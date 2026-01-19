import React, { useState, useEffect } from 'react';
import styles from './Experience.module.css';
import { experiences as localExperiences } from '../../data/experience';
import { client, isValidProjectId } from '../../sanity/client';
import bgStyles from '../Backgrounds/Backgrounds.module.css';
import expSideLeft from '../../assets/exp_side_left.png';
import expSideRight from '../../assets/exp_side_right.png';

const Experience = () => {
    const [experiences, setExperiences] = useState(localExperiences);

    useEffect(() => {
        const fetchExperience = async () => {
            if (!isValidProjectId()) return;

            try {
                const query = `*[_type == "experience"] | order(_createdAt desc) {
                    _id,
                    company,
                    role,
                    date,
                    description
                }`;
                const data = await client.fetch(query);
                if (data && data.length > 0) {
                    setExperiences(data);
                }
            } catch (error) {
                console.log("Sanity fetch failed, using local data:", error);
            }
        };

        fetchExperience();
    }, []);

    return (
        <section id="experience" className={styles.section}>
            <img src={expSideLeft} alt="" className={styles.leftSideImage} />
            <img src={expSideRight} alt="" className={styles.rightSideImage} />

            <div className={styles.container}>
                <div className={styles.header}>
                    <h2>Experience</h2>
                </div>
                <div className={styles.list}>
                    {experiences.map((exp, index) => (
                        <div key={exp._id || index} className={styles.item}>
                            <div className={styles.headerRow}>
                                <div className={styles.mainInfo}>
                                    <h3 className={styles.company}>{exp.company}</h3>
                                    <span className={styles.role}>{exp.role}</span>
                                </div>
                                <span className={styles.date}>{exp.date}</span>
                            </div>
                            <ul className={styles.descriptionList}>
                                {exp.description && exp.description.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
