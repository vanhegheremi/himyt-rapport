import SectionWrapper from '../components/SectionWrapper';

export default function Section2a() {
  return (
    <SectionWrapper
      id="section-2a"
      badge="Partie I, Section 2a"
      title="Diagnostic interne"
      subtitle="SWOT · Marketing Mix 4P · Stratégie d'acquisition actuelle"
    >
      {/* SWOT Visual */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.75rem',
          fontWeight: 900,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#aaa',
          marginBottom: '0.75rem',
        }}>Analyse SWOT, HIMYT Services</div>

        <div className="swot-grid">
          <div className="swot-cell forces">
            <h4>Forces</h4>
            <ul>
              <li>Compétitivité tarifaire structurelle (−30 à −40% vs. agences FR)</li>
              <li>Équipe technique senior spécialisée IA & automatisation</li>
              <li>Référence Décathlon MyHealth (crédibilité grand compte)</li>
              <li>Prix AFM 2024, reconnaissance externe</li>
              <li>Reporting francophone + proximité client</li>
              <li>Agilité et time-to-market réduit</li>
              <li>Stack technique moderne (agents IA, n8n, cloud)</li>
            </ul>
          </div>
          <div className="swot-cell faiblesses">
            <h4>Faiblesses</h4>
            <ul>
              <li>Dépendance critique à Décathlon (+50% du CA)</li>
              <li>Notoriété faible hors réseau direct</li>
              <li>Absence de stratégie d'acquisition structurée</li>
              <li>Équipe commerciale inexistante avant la mission</li>
              <li>Peu de contenu de marque (LinkedIn, blog, SEO)</li>
              <li>Pipeline prospects vide au démarrage</li>
            </ul>
          </div>
          <div className="swot-cell opportunites">
            <h4>Opportunités</h4>
            <ul>
              <li>Marché IA & automatisation en explosion (+40%/an)</li>
              <li>PME/ETI sous-équipées en solutions IA sur mesure</li>
              <li>Bassins industriels Hauts-de-France (cibles prioritaires)</li>
              <li>Cold email B2B : faible concurrence sur les créneaux IA</li>
              <li>Partenariats apporteurs d'affaires (ESN, cabinets conseil)</li>
              <li>Montée du "buy local tech" post-Covid</li>
            </ul>
          </div>
          <div className="swot-cell menaces">
            <h4>Menaces</h4>
            <ul>
              <li>Concurrence des ESN établies (Bocasay, Esokia)</li>
              <li>Pression de no-code / low-code (réduction des projets dev)</li>
              <li>Volatilité budget IT grands comptes</li>
              <li>Perte ou réduction du contrat Décathlon = impact immédiat</li>
              <li>Montée des solutions IA "clés en main" (Salesforce, HubSpot)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Written development */}
      <div className="prose-section">
        <h3>Lecture stratégique de la SWOT</h3>
        <p>
          La matrice SWOT d'HIMYT révèle une tension fondamentale entre la solidité de 
          son positionnement technique et la fragilité de sa structure commerciale. 
          L'agence dispose d'actifs réels et différenciants, une équipe senior, une
          compétitivité tarifaire structurelle, une référence grand compte crédible,
          mais ces atouts restent insuffisamment valorisés sur le marché, faute d'une 
          stratégie de visibilité et d'acquisition systématisée.
        </p>
        <p>
          La dépendance à Décathlon est la faiblesse la plus critique. Elle n'est pas 
          seulement un risque financier, une renégociation, un gel budgétaire ou une 
          internalisation partielle de la DSI Décathlon peut avoir un impact immédiat 
          et disproportionné sur le chiffre d'affaires global. Elle est aussi un signal 
          sur l'état du pipeline commercial : l'agence n'a pas, avant la mission, 
          de processus d'acquisition formalisé. Les clients existent, mais ils sont 
          arrivés par le réseau et la recommandation, sans construction délibérée.
        </p>

        <h3>Marketing Mix 4P</h3>
        <h4>Produit</h4>
        <p>
          L'offre HIMYT Services couvre un spectre large : développement web et mobile 
          sur mesure, intégration d'agents IA, automatisation de workflows métier via 
          n8n et APIs, construction de solutions SaaS et déploiement cloud. La 
          différenciation produit repose moins sur la spécialisation sectorielle que 
          sur la combinaison expertise technique senior + tarification accessible.
        </p>
        <h4>Prix</h4>
        <p>
          Le positionnement prix est un avantage compétitif structurel. Les TJM pratiqués 
          par HIMYT sont 30 à 40% inférieurs aux agences full-françaises de niveau 
          comparable. Ce différentiel est rendu possible par l'intégration d'une équipe 
          indienne, sans compromis sur la qualité, le reporting ou la conformité.
        </p>
        <h4>Distribution (Place)</h4>
        <p>
          Au démarrage de la mission, la distribution repose quasi exclusivement sur 
          le réseau direct du fondateur et la recommandation. Il n'existe pas de 
          présence digitale active (SEO nul, LinkedIn peu actif, aucune campagne 
          outbound structurée). L'objectif de la mission est précisément de construire 
          des canaux d'acquisition complémentaires et scalables.
        </p>
        <h4>Promotion</h4>
        <p>
          La promotion est embryonnaire : un site vitrine, quelques publications 
          LinkedIn ponctuelles, aucune newsletter B2B, aucun contenu de thought 
          leadership. Le capital de notoriété d'HIMYT est réel dans son réseau 
          proche mais n'a pas encore été converti en actif marketing exploitable 
          à grande échelle.
        </p>

        <h3>Stratégie d'acquisition au démarrage de la mission</h3>
        <p>
          À mon arrivée en juillet 2025, HIMYT ne dispose pas de stratégie d'acquisition 
          formalisée. Les quelques clients actifs (hors Décathlon) sont arrivés via 
          des recommandations directes ou des rencontres dans l'écosystème entrepreneurial 
          nordiste. Il n'existe pas de CRM, pas de séquences de prospection, pas de 
          base de contacts enrichie, pas de contenu de marque régulier. Le pipeline 
          commercial est vide au sens structurel du terme.
        </p>
        <p>
          Ce constat d'absence est en réalité une opportunité : tout est à construire, 
          mais rien n'est à défaire. La mission de Rémi Van Heghe consiste à ériger 
          from scratch un système d'acquisition B2B multicanal, cold email automatisé,
          prospection LinkedIn, newsletter B2B, création de contenu, partenariats,
          avec pour objectif mesurable de ramener la part de Décathlon sous le seuil 
          des 25% du chiffre d'affaires d'ici juillet 2027.
        </p>
      </div>
    </SectionWrapper>
  );
}
