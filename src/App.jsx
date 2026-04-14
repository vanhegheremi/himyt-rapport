import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SectionCover from './sections/SectionCover';
import SectionRemerciements from './sections/SectionRemerciements';
import Section1a from './sections/Section1a';
import Section1b from './sections/Section1b';
import Section2a from './sections/Section2a';
import Section2b from './sections/Section2b';
import Section3 from './sections/Section3';
import Section4 from './sections/Section4';
import Action1 from './sections/Action1';
import Action2 from './sections/Action2';
import Action3 from './sections/Action3';
import Action4 from './sections/Action4';
import Conclusion from './sections/Conclusion';
import Preconisations from './sections/Preconisations';
import Bilan from './sections/Bilan';
import { Action5, Sources } from './sections/PlaceholderSections';

const ALL_IDS = ['cover','remerciements','section-1a','section-1b','section-2a','section-2b','section-3','section-4','action-1','action-2','action-3','action-4','action-5','conclusion','preconisations','bilan','sources'];

export default function App() {
  const [activeSection, setActiveSection] = useState('cover');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { threshold: 0.15, rootMargin: '-56px 0px -35% 0px' }
    );
    ALL_IDS.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handle = () => setSidebarOpen(window.innerWidth >= 1024);
    handle();
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, []);

  const navigateTo = (id) => {
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); setActiveSection(id); }
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Sidebar activeSection={activeSection} onNavigate={navigateTo} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div style={{ marginLeft: sidebarOpen ? 260 : 0, paddingTop: 56, transition: 'margin-left 0.25s ease' }}>
        <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        <main>
          <SectionCover onNavigate={navigateTo} />
          <SectionRemerciements />
          <Section1a />
          <Section1b />
          <Section2a />
          <Section2b />
          <Section3 />
          <Section4 />
          <Action1 />
          <Action2 />
          <Action3 />
          <Action4 />
          <Action5 />
          <Conclusion />
          <Preconisations />
          <Bilan />
          <Sources />
        </main>
        <footer style={{ background:'var(--coral)', padding:'2rem 4rem', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
              <ellipse cx="18" cy="11" rx="8" ry="6" fill="white"/>
              <circle cx="18" cy="19" r="7" fill="white"/>
              <circle cx="15" cy="19" r="2.5" fill="none" stroke="#E8504A" strokeWidth="1.5"/>
              <circle cx="21" cy="19" r="2.5" fill="none" stroke="#E8504A" strokeWidth="1.5"/>
              <path d="M16 22.5 Q18 24.5 20 22.5" stroke="#E8504A" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            </svg>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, color:'white', fontSize:'1rem' }}>HIMYT,How I Met Your Tech</span>
          </div>
          <div style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.7)' }}>Rapport de mission · Rémi Van Heghe · Rocket School 2025/2026</div>
        </footer>
      </div>
    </div>
  );
}
