import SectionWrapper from '../components/SectionWrapper';

export default function Section4() {
  return (
    <SectionWrapper
      id="section-4"
      badge="Partie I, Section 4"
      title="La problématique"
      subtitle="Question centrale de la mission"
    >
      {/* Big problématique statement */}
      <div style={{
        background: 'var(--coral)',
        borderRadius: 8,
        padding: '3rem 3.5rem',
        marginBottom: '2.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative */}
        <div style={{
          position: 'absolute', right: -40, top: -40,
          width: 200, height: 200, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)',
        }} />
        {/* Mascotte watermark */}
        <div style={{ position: 'absolute', bottom: 16, right: 24, opacity: 0.12 }}>
          <svg width="70" height="70" viewBox="0 0 80 80" fill="none">
            <ellipse cx="40" cy="22" rx="18" ry="13" fill="white"/>
            <circle cx="40" cy="45" r="18" fill="white"/>
            <circle cx="34" cy="45" r="6" fill="none" stroke="#E8504A" strokeWidth="3"/>
            <circle cx="47" cy="45" r="6" fill="none" stroke="#E8504A" strokeWidth="3"/>
            <path d="M35 52 Q40 57 45 52" stroke="#E8504A" strokeWidth="3" fill="none" strokeLinecap="round"/>
          </svg>
        </div>

        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.7rem',
          fontWeight: 900,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.6)',
          marginBottom: '1rem',
        }}>
          Problématique centrale
        </div>

        <blockquote style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 'clamp(1.2rem, 2.5vw, 1.75rem)',
          fontWeight: 700,
          color: 'white',
          lineHeight: 1.45,
          margin: 0,
          fontStyle: 'normal',
        }}>
          "Dans un contexte où un client unique représente plus de 50% du chiffre d'affaires,
          comment la mise en place d'une stratégie d'acquisition B2B multicanale
          peut-elle permettre à HIMYT de rééquilibrer son portefeuille clients
          et de ramener la part de Décathlon à 25% du CA d'ici juillet 2027 ?"
        </blockquote>

        <div style={{ width: 50, height: 3, background: 'var(--sky)', marginTop: '1.5rem', borderRadius: 2 }} />
      </div>

      {/* SMART breakdown */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.75rem', fontWeight: 900,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#aaa', marginBottom: '0.75rem',
        }}>Validation SMART</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
          {[
            { letter: 'S', label: 'Spécifique', text: 'Réduction de la dépendance à Décathlon via acquisition B2B multicanale' },
            { letter: 'M', label: 'Mesurable', text: 'Part de Décathlon < 25% du CA, indicateur quantifié et suivi' },
            { letter: 'A', label: 'Atteignable', text: 'Ressources IA + automatisation disponibles, outils maîtrisés par Rémi' },
            { letter: 'R', label: 'Réaliste', text: 'Marché favorable, demande IA structurelle, cycle de vente B2B maîtrisé' },
            { letter: 'T', label: 'Temporel', text: 'Horizon juillet 2027, 24 mois, cohérent avec cycles de vente B2B' },
          ].map(({ letter, label, text }) => (
            <div key={letter} style={{
              background: 'white',
              border: '1px solid #ebebeb',
              borderTop: '3px solid var(--coral)',
              borderRadius: '0 0 4px 4px',
              padding: '0.9rem 0.75rem',
            }}>
              <div style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900, fontSize: '1.8rem',
                color: 'var(--coral)', lineHeight: 1,
                marginBottom: 4,
              }}>{letter}</div>
              <div style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800, fontSize: '0.7rem',
                textTransform: 'uppercase', letterSpacing: '0.08em',
                color: '#888', marginBottom: 6,
              }}>{label}</div>
              <div style={{ fontSize: '0.75rem', color: '#555', lineHeight: 1.5 }}>{text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="prose-section">
        <h3>Portée et périmètre de la question</h3>
        <p>
          Cette problématique délimite précisément le périmètre d'action de la mission. 
          Elle ne porte pas sur la qualité technique des livrables HIMYT, sur le 
          recrutement, sur la gestion des projets en cours, ni sur les autres activités 
          de l'agence (NuSense TryOn, The Good Deals). Elle se concentre exclusivement 
          sur la construction d'un système d'acquisition B2B capable de générer 
          suffisamment de nouveaux clients et de chiffre d'affaires additionnel pour 
          diluer mécaniquement le poids relatif de Décathlon dans la structure de revenus.
        </p>
        <p>
          La formulation retenue souligne intentionnellement le caractère <em>multicanal</em> 
          de la stratégie : une action unique, aussi performante soit-elle, ne suffit pas 
          à construire un portefeuille clients diversifié. C'est la combinaison et 
          l'articulation de plusieurs canaux d'acquisition, outbound, inbound, réseau,
          partenariats, qui permet d'atteindre une résilience commerciale durable.
        </p>
      </div>
    </SectionWrapper>
  );
}
