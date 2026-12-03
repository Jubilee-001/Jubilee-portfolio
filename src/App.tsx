/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {About} from './components/About';
import {Skills} from './components/Skills';
import {Projects} from './components/Projects';
import {Footer} from './components/Footer';
import {ResumePage} from './components/ResumePage';

export default function App() {
  if (window.location.pathname === '/resume' || window.location.pathname === '/resume/') {
    return <ResumePage />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0d1116] text-white">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
