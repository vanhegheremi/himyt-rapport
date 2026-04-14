import SectionWrapper from '../components/SectionWrapper';

function InfoCard({ label, value }) {
  return (
    <div style={{
      padding: '0.9rem 1.1rem',
      background: 'white',
      borderRadius: 4,
      border: '1px solid #ebebeb',
    }}>
      <div style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: '0.65rem',
        fontWeight: 900,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: '#aaa',
        marginBottom: 4,
      }}>{label}</div>
      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#222' }}>{value}</div>
    </div>
  );
}

export default function Section1a() {
  return (
    <SectionWrapper
      id="section-1a"
      badge="Partie I, Section 1a"
      title="Histoire & Structure"
      subtitle="Une agence tech franco-indienne née d'une vision hybride"
    >
      {/* Identity cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: 10,
        marginBottom: '2.5rem',
      }}>
        <InfoCard label="Raison sociale" value="How I Met Your Tech (HIMYT)" />
        <InfoCard label="Fondateur" value="Abraham Thomas" />
        <InfoCard label="Siège" value="Wasquehal, Hauts-de-France (59)" />
        <InfoCard label="Modèle" value="Agence tech franco-indienne" />
        <InfoCard label="Effectif" value="~60 collaborateurs (France + Inde)" />
        <InfoCard label="Prix" value="30–40% sous le marché FR full-local" />
      </div>

      <div className="prose-section">
        <h3>Genèse et vision fondatrice</h3>
        <p>
          HIMYT, acronyme de <em>How I Met Your Tech</em>, est une agence de développement numérique
          fondée par Abraham Thomas, entrepreneur franco-indien dont le parcours illustre parfaitement 
          l'ambition de l'entreprise : réunir le meilleur des deux mondes. La structure s'est construite 
          autour d'une conviction centrale, celle qu'il est possible de délivrer un niveau d'excellence 
          technique comparable aux grandes agences françaises, tout en maintenant une compétitivité 
          tarifaire rendue possible par l'intégration d'une équipe de développeurs indiens expérimentés.
        </p>
        <p>
          Cette origine hybride n'est pas un simple argument commercial, elle constitue l'ADN même de
          l'entreprise. Le reporting s'effectue intégralement en français, les livrables respectent 
          les standards européens de qualité et de conformité, et la relation client est pilotée depuis 
          Wasquehal, dans les Hauts-de-France. HIMYT se positionne ainsi à la jonction de deux marchés 
          traditionnellement distincts : l'exigence de proximité et de dialogue direct propre aux agences 
          locales françaises, et la puissance technique et la capacité de montée en charge 
          caractéristiques des équipes offshore indiennes.
        </p>

        <h3>Structure organisationnelle</h3>
        <p>
          L'équipe française est volontairement réduite et agile. Elle se compose d'Abraham Thomas 
          à la direction générale, de Théo en charge du design UX/UI, et de Rémi Van Heghe, alternant 
          growth marketing, dont la mission est précisément de structurer l'acquisition B2B de l'agence. 
          Cette légèreté côté France est un choix assumé : elle minimise les charges fixes et favorise 
          la réactivité commerciale et relationnelle.
        </p>
        <p>
          L'équipe indienne, composée de développeurs seniors, dont Karthik, Hemanth, Amaresh et Tarun,
          spécialisés en intelligence artificielle et automatisation, assure l'exécution technique des
          projets clients. Leur niveau d'expertise, notamment en développement d'agents IA et en 
          intégration de workflows d'automatisation, positionne HIMYT bien au-delà du simple prestataire 
          de développement classique. L'agence est en mesure de répondre à des problématiques complexes 
          de transformation numérique, d'automatisation de processus métier et de construction 
          d'architectures IA sur mesure.
        </p>

        <h3>Modèle économique et positionnement prix</h3>
        <p>
          Le modèle économique d'HIMYT repose sur une facturation au projet ou en régie, selon la 
          nature des missions. La structure de coûts mixte franco-indienne permet de proposer des 
          tarifs situés entre 30 et 40% en dessous des agences full-françaises comparables en termes 
          de qualité de livraison. Ce différentiel tarifaire constitue un argument de vente 
          particulièrement percutant dans un contexte où les DSI et directions générales cherchent 
          à optimiser leurs enveloppes budgétaires sans sacrifier la qualité technique.
        </p>
        <p>
          La reconnaissance externe ne se limite pas aux retours clients : HIMYT a été lauréat du 
          <strong style={{ color: 'var(--coral)' }}> Prix AFM 2024</strong>, distinction qui valide la 
          crédibilité et l'impact de l'agence dans l'écosystème numérique français. La référence 
          <strong> Décathlon MyHealth</strong>, projet santé et bien-être développé pour l'un des
          leaders mondiaux de la distribution sportive, illustre la capacité d'HIMYT à gérer des
          projets d'envergure pour des donneurs d'ordre exigeants.
        </p>

        <h3>Un parcours atypique comme fil conducteur</h3>
        <p>
          Mon intégration chez HIMYT s'inscrit dans un parcours personnel atypique, qu'il convient 
          de contextualiser pour comprendre la posture que j'adopte dans ce rapport. Management 
          social, puis restauration et voyages, puis entrepreneuriat, j'ai fondé la SARL GRMV et 
          dirigé un restaurant de trente couverts avant que la crise Covid ne remette en question 
          les fondamentaux de ce projet. Le tour management international, avec notamment les 
          Spunyboys en Europe, Asie et Amériques, a suivi. C'est lors de cette période que j'ai 
          commencé à développer en autodidacte des compétences en React, TypeScript, n8n et IA 
          appliquée, concrétisées par la création de rvh.app, mon portfolio freelance. 
          La formation Rocket School, amorcée en mars 2025, puis l'alternance chez HIMYT à 
          partir de juillet 2025, constituent le point de convergence de ces trajectoires multiples.
        </p>
      </div>
    </SectionWrapper>
  );
}
