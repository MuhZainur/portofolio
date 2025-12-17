import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import ProjectSection from './components/ProjectSection/ProjectSection';
import Experience from './components/Experience/Experience';
import Footer from './components/Footer/Footer';
import AdminPage from './components/Admin/Studio';
import {
  dataAnalystProjects,
  dataScienceProjects,
  mlProjects,
  aiProjects
} from './data/projects';
import bgStyles from './components/Backgrounds/Backgrounds.module.css';

import bgDataAnalyst from './assets/bg_data_analyst.png';
import bgDataScience from './assets/bg_data_science.png';
import bgMachineLearning from './assets/bg_machine_learning.png';
import bgAIEngineer from './assets/bg_ai_engineer.png';

function MainLayout() {
  return (
    <div>
      <Navbar />
      <Hero />

      <div className={bgStyles.grayThemeWrapper}>
        <div id="case-studies">
          <ProjectSection title="Data Analyst" projects={dataAnalystProjects} bgImage={bgDataAnalyst} />
          <ProjectSection title="Data Science" projects={dataScienceProjects} bgImage={bgDataScience} />
          <ProjectSection title="Machine Learning Engineer" projects={mlProjects} bgImage={bgMachineLearning} />
          <ProjectSection title="Artificial Intelligence Engineer" projects={aiProjects} bgImage={bgAIEngineer} />
        </div>

        <Experience />
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminPage />} />
        <Route path="/" element={<MainLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
