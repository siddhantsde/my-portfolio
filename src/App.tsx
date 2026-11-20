import React, { useState, useEffect } from 'react';
import { Header } from './components/Header/Header';
import { VoxelHero } from './components/VoxelHero/VoxelHero';
import { LivingEnvironment } from './components/LivingEnvironment/LivingEnvironment';
import { AboutSection } from './sections/About/AboutSection';
import { ProjectsSection } from './sections/Projects/ProjectsSection';
import { ExperienceSection } from './sections/Experience/ExperienceSection';
import { InventorySection } from './sections/Inventory/InventorySection';
import { FavoritesSection } from './sections/Favorites/FavoritesSection';
import { EducationSection } from './sections/Education/EducationSection';
import { ContactSection } from './sections/Contact/ContactSection';
import { soundEngine } from './utils/sound';

export const App: React.FC = () => {
  const [soundEnabled, setSoundEnabled] = useState(soundEngine.getEnabled());
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isNight ? 'night' : 'day');
  }, [isNight]);

  const handleToggleSound = () => {
    const nextState = soundEngine.toggle();
    setSoundEnabled(nextState);
  };

  const handleTimeChange = (night: boolean) => {
    setIsNight(night);
  };

  return (
    <div className="app-root" style={{ position: 'relative', overflowX: 'hidden', minHeight: '100vh' }}>
      {/* Living Minecraft Environment Layer (Atmospheric spores, clouds, floating islands & blocks) */}
      <LivingEnvironment />

      {/* 56px Sticky Minimal Header */}
      <Header
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Main Centered 900px Editorial Layout */}
      <main className="page-container" style={{ position: 'relative', zIndex: 2 }}>
        {/* 01. SPAWN POINT — Voxel Hero Landscape */}
        <VoxelHero onTimeChange={handleTimeChange} />

        {/* 02. PLAYER PROFILE — Complete Redesigned Profile */}
        <AboutSection />

        {/* 03. BUILT BLOCKS — Project Showcase */}
        <ProjectsSection />

        {/* 04. PROGRESSION — Experience Timeline */}
        <ExperienceSection />

        {/* 05. INVENTORY — Core Skills & Curriculum Chest */}
        <InventorySection />

        {/* 06. MY FAVORITES — The Hidden Collection Vault */}
        <FavoritesSection />

        {/* 07. ACHIEVEMENT LOG — Academic Terrain Elevation */}
        <EducationSection />

        {/* 08. EXIT PORTAL — Contact & End Portal */}
        <ContactSection />
      </main>
    </div>
  );
};

export default App;
