import SectionWrapper from '../components/SectionWrapper';

function ActionBlock({ emoji, label, children }) {
  return (
    <div className="action-card">
      <div className="action-label">{emoji} {label}</div>
      <div className="prose-section" style={{ marginTop:'0.5rem' }}>{children}</div>
    </div>
  );
}

export default function Action3() {
  return (
    <SectionWrapper id="action-3" badge="Partie II, Action 3" title="LinkedIn, Présence organique" subtitle="Animation éditoriale hebdomadaire de la page entreprise HIMYT">
      <ActionBlock emoji="📌" label="Constat">
        <p>Au démarrage de la mission, la page LinkedIn de HIMYT existe mais ne publie pas de contenu de façon régulière. Elle compte un peu plus de <strong>700 abonnés</strong>, une audience modeste mais captive, qui a consenti à suivre HIMYT et ne reçoit aucun signal d'activité. C'est un actif sous-exploité. Une présence régulière sur LinkedIn constitue un levier complémentaire au cold email : elle crée un signal de présence continu, indépendant de toute sollicitation directe, qui permet à la marque HIMYT d'exister dans le fil d'actualité de ses cibles sans exercer aucune pression commerciale.</p>
      </ActionBlock>

      <ActionBlock emoji="💡" label="Hypothèse">
        <p>En publiant régulièrement un contenu professionnel de qualité sur la page LinkedIn de HIMYT, contenu orienté vers les problèmes et ambitions des décideurs cibles plutôt que vers la promotion directe des services, il est possible de construire progressivement une notoriété organique et d'étendre la portée via les mécanismes d'amplification natifs de la plateforme. Ce canal n'est pas conçu pour générer des rendez-vous à court terme : il est conçu pour que le nom HIMYT soit familier le jour où un prospect reçoit un cold email ou tombe sur la newsletter.</p>
      </ActionBlock>

      <ActionBlock emoji="⚙️" label="Action">
        <p>Je prends en charge la production et la publication d'<strong>un post par semaine sur la page LinkedIn de HIMYT</strong>. Le parti-pris éditorial est cohérent avec celui de la newsletter : contenu sur les enjeux tech et IA appliqués aux organisations, formulé du point de vue des décideurs. Chaque post part d'un constat terrain ou d'une tension réelle avant d'y associer, en filigrane, la proposition de valeur de HIMYT.</p>
        <p>Un post publié en février 2026 illustre bien l'approche : s'appuyant sur le constat que "On cherche un dev full-stack" est devenue l'une des phrases les plus courantes dans les offres d'emploi, il interroge la pertinence du tout-recrutement face à l'alternative de l'externalisation partielle. Ce post génère <strong>218 impressions organiques</strong> et <strong>12 interactions</strong>, dont des engagements de profils qualifiés. Ces chiffres, cohérents avec la taille actuelle de la page, confirment la pertinence du positionnement éditorial.</p>
        <p>Les posts sont publiés sur la <strong>page entreprise HIMYT</strong>, et non sur mon profil personnel, ce qui ancre la notoriété sur la marque plutôt que sur un individu et garantit la pérennité du canal au-delà de la durée de l'alternance.</p>
      </ActionBlock>

      <ActionBlock emoji="👤" label="Qui / Quand">
        <p><strong>Rémi Van Heghe</strong>, conception, rédaction, visuel. 1 post/semaine depuis le démarrage. Temps de production estimé : 1–2 heures par post.</p>
      </ActionBlock>

      <ActionBlock emoji="💰" label="Budget">
        <p><strong>Zéro coût direct.</strong> Publication gratuite sur les pages entreprise LinkedIn. La seule ressource engagée est le temps de production.</p>
      </ActionBlock>

      <ActionBlock emoji="📈" label="ROI prévisionnel & KPIs">
        <p>Croissance abonnés page (objectif : 1 000 d'ici fin alternance), taux d'engagement moyen par post (objectif &gt;3%), impressions organiques cumulées, et, indicateur clé, part des prospects outbound qui suivent déjà la page HIMYT au moment de la prise de contact.</p>
        <div style={{ display:'flex', flexWrap:'wrap', gap:0, marginTop:'0.75rem' }}>
          {[['700+','abonnés au démarrage'],['1/semaine','cadence posts'],['218','impressions meilleur post'],['12','interactions meilleur post'],['0€','coût']].map(([v,l],i) => (
            <div key={i} className="kpi-chip"><span>{v}</span> {l}</div>
          ))}
        </div>
      </ActionBlock>
    </SectionWrapper>
  );
}
