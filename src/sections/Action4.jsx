import SectionWrapper from '../components/SectionWrapper';

function ActionBlock({ emoji, label, children }) {
  return (
    <div className="action-card">
      <div className="action-label">{emoji} {label}</div>
      <div className="prose-section" style={{ marginTop:'0.5rem' }}>{children}</div>
    </div>
  );
}

export default function Action4() {
  return (
    <SectionWrapper id="action-4" badge="Partie II, Action 4" title="Plaquette Commerciale" subtitle="Formalisation d'un support de vente B2B structuré" accent={true}>
      <ActionBlock emoji="📌" label="Constat">
        <p>L'un des points de friction identifiés lors des premiers rendez-vous commerciaux obtenus via les campagnes de cold email est l'absence de support de présentation structuré. Lors de ces rendez-vous, la présentation de l'agence repose sur un échange oral sans support visuel, ce qui fragilise la cohérence du discours et ne laisse aucun matériau au prospect pour partager ou revisiter l'information après la réunion.</p>
        <p>Cette lacune est d'autant plus problématique que le cycle de décision B2B implique généralement plusieurs interlocuteurs : le décideur qui prend le rendez-vous n'est pas toujours celui qui signe. Il a besoin d'un document à transmettre à sa hiérarchie, à ses associés, à son DSI.</p>
      </ActionBlock>

      <ActionBlock emoji="💡" label="Hypothèse">
        <p>Doter HIMYT d'une plaquette de présentation claire, visuellement soignée et adaptée au cycle de vente B2B d'une agence tech permet de professionnaliser immédiatement la démarche commerciale, de laisser une trace tangible après chaque rendez-vous, et de réduire la friction lors des étapes de décision interne chez le prospect.</p>
      </ActionBlock>

      <ActionBlock emoji="⚙️" label="Action">
        <p>Je conçois et produis une <strong>plaquette de présentation HIMYT en format PowerPoint</strong>, destinée à être utilisée aussi bien en support de réunion qu'en document de suivi post-rendez-vous. La plaquette couvre les dimensions essentielles du discours commercial : proposition de valeur synthétique, domaines d'expertise techniques, méthodologie de travail en mode agile, profils de l'équipe, et un <strong>portfolio de références clients</strong> illustrant la diversité et la qualité des projets réalisés.</p>
        <p>Références intégrées : <strong>Décathlon MyHealth, Décathlon MyVitality, Answer It, NuSense, Archipratique, Chronodrive, Eyes</strong>. Ce choix est délibéré : en présentant des projets variés en termes de secteur, de type de produit et de complexité technique, la plaquette illustre la capacité de HIMYT à s'adapter à des contextes très différents, argument central du positionnement face à des concurrents spécialisés sur une verticale unique.</p>
        <p>La plaquette est conçue pour évoluer : elle peut être adaptée selon le secteur du prospect ou le type de projet envisagé, en sélectionnant les références les plus pertinentes pour chaque rendez-vous. Elle constitue également la base d'une future page portfolio sur le site de l'agence.</p>
      </ActionBlock>

      <ActionBlock emoji="👤" label="Qui / Quand">
        <p>Produit par <strong>Rémi Van Heghe</strong> au cours du premier semestre de l'alternance, en lien avec Abraham Thomas pour la validation du contenu et des références client.</p>
      </ActionBlock>

      <ActionBlock emoji="💰" label="Budget">
        <p><strong>Zéro coût direct.</strong> Production réalisée avec les outils bureautiques disponibles.</p>
      </ActionBlock>

      <ActionBlock emoji="📈" label="ROI prévisionnel & KPIs">
        <p>L'impact de ce livrable est par nature qualitatif à court terme. Indicateurs retenus : taux d'utilisation effective lors des rendez-vous commerciaux, retours qualitatifs des prospects sur la clarté et la crédibilité de la présentation, et à terme corrélation entre la remise de la plaquette et le taux de conversion rendez-vous → proposition commerciale.</p>
      </ActionBlock>
    </SectionWrapper>
  );
}
