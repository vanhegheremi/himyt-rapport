import SectionWrapper from '../components/SectionWrapper';

function OfferCard({ num, title, tag, tagColor, children, isScope }) {
  return (
    <div style={{
      border: isScope ? '2px solid var(--coral)' : '1px solid #e8e8e8',
      borderRadius: 6,
      overflow: 'hidden',
      marginBottom: '1.5rem',
    }}>
      <div style={{
        background: isScope ? 'var(--coral)' : '#f8f8f8',
        padding: '0.85rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}>
        <span style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 900,
          fontSize: '1.5rem',
          color: isScope ? 'rgba(255,255,255,0.4)' : '#ddd',
          lineHeight: 1,
        }}>0{num}</span>
        <div>
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800,
            fontSize: '1rem',
            textTransform: 'uppercase',
            color: isScope ? 'white' : '#222',
            letterSpacing: '0.04em',
          }}>{title}</div>
          <span style={{
            display: 'inline-block',
            background: tagColor || (isScope ? 'rgba(255,255,255,0.2)' : '#e8e8e8'),
            color: isScope ? 'white' : '#666',
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: '0.65rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '1px 8px',
            borderRadius: 2,
            marginTop: 2,
          }}>{tag}</span>
        </div>
        {isScope && (
          <div style={{
            marginLeft: 'auto',
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: '0.65rem',
            fontWeight: 900,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            padding: '3px 10px',
            borderRadius: 2,
          }}>
            ← Périmètre du rapport
          </div>
        )}
      </div>
      <div className="prose-section" style={{ padding: '1.25rem' }}>
        {children}
      </div>
    </div>
  );
}

export default function Section1b() {
  return (
    <SectionWrapper
      id="section-1b"
      badge="Partie I, Section 1b"
      title="Offres & Solutions"
      subtitle="Trois activités distinctes, une seule dans le périmètre de ce rapport"
      accent={true}
    >
      <div className="prose-section" style={{ marginBottom: '2rem' }}>
        <p>
          HIMYT structure son offre autour de trois activités distinctes, qui adressent chacune 
          un marché et une logique économique différents. Il est essentiel de préciser d'emblée 
          que ce rapport de mission se concentre exclusivement sur <strong>HIMYT Services</strong>,
          l'activité de développement sur mesure B2B, qui constitue le cœur historique et
          commercial de l'agence. Les deux autres activités, NuSense TryOn et The Good Deals,
          sont mentionnées pour donner une vue d'ensemble de l'écosystème HIMYT, mais ne font 
          pas l'objet des analyses et recommandations développées dans ce rapport.
        </p>
      </div>

      <OfferCard
        num={1}
        title="HIMYT Services, Développement custom B2B"
        tag="Activité cœur · Périmètre du rapport"
        isScope={true}
      >
        <p>
          HIMYT Services est l'activité fondatrice de l'agence. Elle recouvre l'ensemble des 
          prestations de développement numérique sur mesure réalisées pour des clients B2B : 
          développement web et mobile, intégration d'agents IA, automatisation de processus 
          métier, création de solutions SaaS et déploiement d'architectures cloud.
        </p>
        <p>
          La proposition de valeur d'HIMYT Services repose sur trois piliers complémentaires. 
          D'abord, une compétence technique de haut niveau, incarnée par l'équipe indienne dont 
          les seniors maîtrisent les stacks les plus récents en matière d'IA et d'automatisation. 
          Ensuite, une relation client francophone et de proximité, pilotée depuis Wasquehal, 
          qui élimine les frictions habituellement associées aux modèles offshore. Enfin, une 
          compétitivité tarifaire structurelle, rendue possible par la dualité franco-indienne 
          du modèle opérationnel.
        </p>
        <p>
          La référence Décathlon MyHealth, projet développé pour le géant de la distribution
          sportive dans le domaine de la santé connectée, illustre la capacité d'HIMYT à
          délivrer des projets complexes pour des donneurs d'ordre de premier plan. C'est cette 
          activité qui concentre aujourd'hui l'essentiel du chiffre d'affaires de l'agence, et 
          dont la dépendance excessive à un client unique constitue précisément la problématique 
          centrale de ce rapport.
        </p>
      </OfferCard>

      <OfferCard
        num={2}
        title="NuSense TryOn, Essayage virtuel IA"
        tag="Produit interne · Hors périmètre"
        tagColor="var(--sky)"
      >
        <p>
          NuSense TryOn est un produit SaaS développé en interne par HIMYT, distribué via le 
          Shopify App Store. Il permet aux e-commerçants mode et textile de proposer à leurs 
          clients une expérience d'essayage virtuel propulsée par l'intelligence artificielle, 
          directement depuis la fiche produit, sans installation côté acheteur.
        </p>
        <p>
          Sa proposition de valeur est claire : augmenter le taux de conversion en boutique 
          Shopify, réduire les retours produits, et offrir une démonstration en live sur les 
          produits du marchand pour un ROI immédiat visible. Produit en phase de scaling, il 
          cible les e-commerçants mode sur Shopify mais n'entre pas dans le périmètre 
          de la mission de Rémi.
        </p>
      </OfferCard>

      <OfferCard
        num={3}
        title="The Good Deals, Marketplace artisans"
        tag="Projet distinct · Hors périmètre"
        tagColor="#bbb"
      >
        <p>
          The Good Deals est une marketplace dédiée aux artisans français, fonctionnant sur 
          un modèle de commission à 7%. Projet distinct du cœur de métier de l'agence, il 
          illustre la capacité d'HIMYT à porter simultanément des initiatives entrepreneuriales 
          variées, mais n'est pas impliqué dans la mission de Rémi Van Heghe.
        </p>
      </OfferCard>
    </SectionWrapper>
  );
}
