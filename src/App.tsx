/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AdmissionsSection } from './components/AdmissionsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { LevelsOfLearning } from './components/LevelsOfLearning';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { ValuesShowcase } from './components/ValuesShowcase';
import { WelcomePillars } from './components/WelcomePillars';

export default function App() {
  const [preselectedGrade, setPreselectedGrade] = useState('');

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-slate-800">
      <Header />
      <main>
        <HeroCarousel />
        <WelcomePillars />
        <LevelsOfLearning onSelectGradeForInquiry={setPreselectedGrade} />
        <TestimonialsCarousel />
        <ValuesShowcase />
        <AdmissionsSection preselectedGrade={preselectedGrade} />
      </main>
      <Footer />
    </div>
  );
}
