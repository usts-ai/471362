import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ImpactSection } from '../components/ImpactSection';
import { WorkflowSection } from '../components/WorkflowSection';
import { ArticlesSection } from '../components/ArticlesSection';
import { MetricsSection } from '../components/MetricsSection';
import { Footer } from '../components/Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#1C1C1C] text-white overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C] via-[#2b0505] to-[#1C1C1C]" />
        <div className="absolute -top-32 -left-32 h-72 w-72 rounded-full bg-[#8B0000]/40 blur-3xl" />
        <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-[#FFDB58]/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-[480px] -translate-x-1/2 rounded-[240px] bg-[#FAF3E0]/5 blur-3xl" />
      </div>

      <div className="relative flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <ImpactSection />
          <WorkflowSection />
          <MetricsSection />
          <ArticlesSection />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default HomePage;

