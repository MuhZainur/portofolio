import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import styles from './ProjectSection.module.css';
import { client, isValidProjectId } from '../../sanity/client';

const ProjectCard = ({ project }) => {
    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            whileHover={{ y: -5 }}
        >
            <div className={styles.imageContainer}>
                {project.mediumLink ? (
                    <a href={project.mediumLink} target="_blank" rel="noopener noreferrer">
                        <img src={project.image} alt={project.title} className={styles.image} />
                    </a>
                ) : (
                    <img src={project.image} alt={project.title} className={styles.image} />
                )}
            </div>
            <div className={styles.info}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                {project.mediumLink && (
                    <a href={project.mediumLink} target="_blank" rel="noopener noreferrer" className={styles.link}>
                        Read on Medium
                    </a>
                )}
            </div>
        </motion.div>
    );
};

const ProjectSection = ({ title, projects: initialProjects, id, bgImage }) => {
    const [projects, setProjects] = useState(initialProjects);
    const [startIndex, setStartIndex] = useState(0);

    useEffect(() => {
        const fetchProjects = async () => {
            if (!isValidProjectId()) return;

            try {
                const query = `*[_type == "project" && "${title}" in categories[]] | order(_createdAt desc) {
                     _id,
                     title,
                     "description": desc,
                     "image": image.asset->url,
                     mediumLink
                 }`;
                const sanityProjects = await client.fetch(query);
                if (sanityProjects && sanityProjects.length > 0) {
                    setProjects(sanityProjects);
                }
            } catch (error) {
                console.log("Sanity fetch failed, using local data:", error);
            }
        };

        fetchProjects();
    }, [title]);

    const visibleProjects = projects.slice(startIndex, startIndex + 3);
    const showLeftArrow = startIndex > 0;
    const showRightArrow = startIndex + 3 < projects.length;

    const nextProjects = () => {
        if (startIndex + 3 < projects.length) {
            setStartIndex(prev => prev + 1);
        }
    };

    const prevProjects = () => {
        if (startIndex > 0) {
            setStartIndex(prev => prev - 1);
        }
    };

    return (
        <section id={id} className={styles.section}>
            {bgImage && (
                <div className={styles.bgImageContainer}>
                    <img src={bgImage} alt="" className={styles.bgImage} />
                    <div className={styles.bgGradientOverlay}></div>
                </div>
            )}
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2>{title}</h2>
                    <div className={styles.underline}></div>
                </div>

                <div className={styles.carouselWrapper}>
                    {showLeftArrow && (
                        <button
                            className={`${styles.arrow} ${styles.leftArrow}`}
                            onClick={prevProjects}
                            aria-label="Previous projects"
                        >
                            <FaChevronLeft />
                        </button>
                    )}

                    <div className={styles.grid}>
                        <AnimatePresence mode='wait'>
                            {visibleProjects.map((project) => (
                                <ProjectCard key={project._id || project.id} project={project} />
                            ))}
                        </AnimatePresence>
                    </div>

                    {showRightArrow && (
                        <button
                            className={`${styles.arrow} ${styles.rightArrow}`}
                            onClick={nextProjects}
                            aria-label="Next projects"
                        >
                            <FaChevronRight />
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ProjectSection;
