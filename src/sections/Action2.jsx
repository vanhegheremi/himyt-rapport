import SectionWrapper from '../components/SectionWrapper';

function ActionBlock({ emoji, label, children }) {
  return (
    <div className="action-card">
      <div className="action-label">{emoji} {label}</div>
      <div className="prose-section" style={{ marginTop:'0.5rem' }}>{children}</div>
    </div>
  );
}

export default function Action2() {
  return (
    <SectionWrapper id="action-2" badge="Partie II, Action 2" title="Newsletter B2B, L'Observatoire de l'IA" subtitle="Déploiement d'un canal de légitimation et de nurturing éditorial">
      <ActionBlock emoji="📌" label="Constat">
        <p>L'un des enseignements majeurs de la phase de cold email est que la conversion d'un contact froid en rendez-vous qualifié ne dépend pas uniquement de la qualité du message initial. Elle dépend du niveau de confiance et de crédibilité que l'émetteur a su installer en amont. Dans un marché où les décideurs IT reçoivent quotidiennement des sollicitations commerciales, la différence entre un email qui génère un rendez-vous et un email qui finit en corbeille tient souvent à une seule chose : <em>est-ce que ce nom, cette entreprise, me dit quelque chose ?</em></p>
        <p>HIMYT, en dehors de son cercle de clients existants, est une agence invisible. Elle ne publie pas de contenu, ne produit pas de prises de position sur son marché, ne génère pas de signal de présence régulier auprès de ses cibles. La newsletter est conçue pour résoudre exactement ce problème, non pas en vendant, mais en existant.</p>
      </ActionBlock>

      <ActionBlock emoji="💡" label="Hypothèse">
        <p>En produisant et diffusant régulièrement un contenu éditorial à forte valeur ajoutée sur les enjeux de l'intelligence artificielle pour les organisations, adressé aux décideurs qui constituent par ailleurs la cible des campagnes outbound, il est possible de créer une relation de confiance progressive qui augmente significativement la probabilité de conversion lors des prises de contact commerciales. La newsletter n'est pas un canal d'acquisition directe, c'est un canal de légitimation et de nurturing, qui fait le travail de fond que le cold email ne peut pas faire seul.</p>
      </ActionBlock>

      <ActionBlock emoji="⚙️" label="Action">
        <p>La newsletter est baptisée <strong>L'Observatoire de l'IA</strong> et lancée sur <strong>MailerLite</strong>. Dès le premier numéro, un parti-pris éditorial fort est arrêté : chaque édition traite de trois à quatre signaux faibles ou tendances fortes du monde de l'IA appliquée aux organisations, avec pour chacun une analyse courte, un "à retenir" opérationnel et une mise en perspective stratégique. Le ton est délibérément celui d'un observateur informé plutôt que d'un vendeur.</p>
        <p>Le format visuel est soigné : identité graphique cohérente avec HIMYT, sections structurées par icônes colorées, encadrés "Key Takeaway", blocs d'action sur fond sombre. Chaque numéro se conclut par une section "Notre analyse" suivie d'un appel à l'action sobre.</p>
        <p>Le contenu est co-produit avec <strong>Abraham Thomas</strong>, qui fournit la matière première, veille, signaux sectoriels, angles d'analyse, tandis que je prends en charge la mise en forme éditoriale, la rédaction et la production HTML. La base de diffusion est constituée à partir des contacts du CRM de prospection, dans le cadre de la relation commerciale et de prospection B2B : <strong>~450 contacts</strong>. L'inscription est également proposée dans les séquences de cold email, créant un pont explicite entre les deux canaux.</p>
        <p>Au moment de la rédaction : <strong>8 numéros publiés</strong>. Performances du dernier numéro : 473 envois, 472 délivrés (délivrabilité <strong>99,79%</strong>), zéro plainte spam, zéro désabonnement. Taux d'ouverture : <strong>13,32%</strong> (63 ouvertures, 7 clics, CTOR 11,11%). Ces chiffres, en deçà des benchmarks B2B niche (25–40%), doivent être lus à l'aune de la composition de la liste, encore dominée par des contacts froids plutôt que des abonnés volontaires.</p>
      </ActionBlock>

      <ActionBlock emoji="👤" label="Qui / Quand">
        <p><strong>Opéré intégralement par Rémi</strong>, de la conception à l'envoi. Abraham Thomas : fournisseur de contenu éditorial. Cadence visée : hebdomadaire. 8 numéros produits entre le lancement et avril 2026. Temps de production par numéro : 3–4 heures (veille, rédaction, intégration HTML, envoi).</p>
      </ActionBlock>

      <ActionBlock emoji="💰" label="Budget">
        <p><strong>Zéro coût direct.</strong> MailerLite plan gratuit : jusqu'à 1 000 abonnés et 12 000 emails/mois sans frais. Le seul coût est le temps de production.</p>
      </ActionBlock>

      <ActionBlock emoji="📈" label="ROI prévisionnel & KPIs">
        <p>Indicateurs retenus : taux d'ouverture (objectif dépasser 25% à mesure que la liste se qualifie), taux de clic (objectif 3–5%), nombre d'abonnés actifs (objectif 500 abonnés qualifiés d'ici fin alternance). À moyen terme, l'objectif est que <em>L'Observatoire de l'IA</em> devienne un actif éditorial reconnu dans l'écosystème tech des Hauts-de-France, réduisant le coût marginal de chaque nouvelle prise de contact commerciale.</p>
        <div style={{ display:'flex', flexWrap:'wrap', gap:0, marginTop:'0.75rem' }}>
          {[['8','numéros publiés'],['450','contacts base'],['99,79%','délivrabilité'],['13,32%','taux d\'ouverture NL8'],['0','désabonnements'],['0€','coût outil']].map(([v,l],i) => (
            <div key={i} className="kpi-chip"><span>{v}</span> {l}</div>
          ))}
        </div>
      </ActionBlock>
    </SectionWrapper>
  );
}
