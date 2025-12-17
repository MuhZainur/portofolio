import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import { heroData } from '../../data/general';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <ParticleBackground />
            <div className={styles.content}>
                <motion.h1
                    className={styles.greeting}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {heroData.greeting}
                </motion.h1>
                <motion.p
                    className={styles.intro}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    {heroData.intro}
                </motion.p>
                <motion.div
                    className={styles.status}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <span className={styles.dot}></span> {heroData.status}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
