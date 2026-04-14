import SectionWrapper from '../components/SectionWrapper';

function ComingSoon({ id, badge, title, subtitle }) {
  return (
    <SectionWrapper id={id} badge={badge} title={title} subtitle={subtitle} accent={true}>
      <div style={{
        border: '2px dashed #e0e0e0',
        borderRadius: 8,
        padding: '4rem 3rem',
        textAlign: 'center',
        background: 'white',
      }}>
        {/* Mascotte */}
        <div style={{ marginBottom: '1.5rem' }}>
          <svg width="60" height="60" viewBox="0 0 80 80" fill="none" style={{ opacity: 0.3 }}>
            <ellipse cx="40" cy="22" rx="18" ry="13" fill="#E8504A"/>
            <circle cx="40" cy="45" r="18" fill="#E8504A"/>
            <circle cx="34" cy="45" r="6" fill="none" stroke="white" strokeWidth="3"/>
            <circle cx="47" cy="45" r="6" fill="none" stroke="white" strokeWidth="3"/>
            <path d="M35 52 Q40 57 45 52" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
          </svg>
        </div>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 900,
          fontSize: '1.1rem',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: '#ccc',
          marginBottom: '0.5rem',
        }}>
          Section en cours de rédaction
        </div>
        <div style={{ fontSize: '0.85rem', color: '#bbb' }}>
          Cette section sera développée lors de la prochaine session de travail.
        </div>
        <div style={{
          marginTop: '1.5rem',
          display: 'inline-block',
          background: 'var(--sky)',
          color: 'white',
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.7rem',
          fontWeight: 900,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          padding: '4px 14px',
          borderRadius: 2,
        }}>
          À venir
        </div>
      </div>
    </SectionWrapper>
  );
}

export function Action2() {
  return <ComingSoon id="action-2" badge="Partie II, Action 2" title="Newsletter B2B" subtitle="L'Observatoire de l'IA, positionnement thought leadership" />;
}
export function Action3() {
  return <ComingSoon id="action-3" badge="Partie II, Action 3" title="LinkedIn Outreach" subtitle="Prospection sociale ciblée DSI / DG / CTO" />;
}
export function Action4() {
  return <ComingSoon id="action-4" badge="Partie II, Action 4" title="SEO & Contenu" subtitle="Construction de l'autorité digitale HIMYT" />;
}
export function Action5() {
  return <ComingSoon id="action-5" badge="Partie II, Action 5" title="Partenariats & Apporteurs d'affaires" subtitle="Construction d'un réseau de prescripteurs qualifiés" />;
}
export function Conclusion() {
  return <ComingSoon id="conclusion" badge="Conclusion" title="Conclusion" subtitle="Synthèse des résultats et perspectives" />;
}
export function Preconisations() {
  return <ComingSoon id="preconisations" badge="Préconisations" title="Préconisations" subtitle="Recommandations stratégiques à horizon 18 mois" />;
}
export function Bilan() {
  return <ComingSoon id="bilan" badge="Bilan personnel" title="Bilan personnel" subtitle="Compétences développées, apprentissages, perspectives" />;
}
export function Sources() {
  return <ComingSoon id="sources" badge="Sources" title="Sources & Bibliographie" subtitle="" />;
}
