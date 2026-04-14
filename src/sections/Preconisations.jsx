import SectionWrapper from '../components/SectionWrapper';

function Preco({ num, title, children }) {
  return (
    <div style={{ borderLeft:'4px solid var(--coral)', background:'white', padding:'1.5rem 1.75rem', marginBottom:'1.25rem', borderRadius:'0 6px 6px 0', boxShadow:'0 2px 12px rgba(0,0,0,0.05)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:'0.75rem' }}>
        <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:'2rem', color:'var(--coral)', lineHeight:1 }}>{num}</span>
        <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:'1rem', textTransform:'uppercase', letterSpacing:'0.04em', color:'#222' }}>{title}</span>
      </div>
      <div className="prose-section">{children}</div>
    </div>
  );
}

export default function Preconisations() {
  return (
    <SectionWrapper id="preconisations" badge="Préconisations" title="Préconisations" subtitle="Recommandations stratégiques à horizon juillet 2027" accent={true}>
      <div className="prose-section" style={{ marginBottom:'2rem' }}>
        <p>Les actions déployées au cours de cette mission ont permis de poser les bases d'un système d'acquisition B2B fonctionnel. Elles ont également mis en lumière des axes d'amélioration et des leviers complémentaires dont la mise en œuvre conditionne l'atteinte des objectifs fixés à horizon juillet 2027. Ces préconisations s'adressent à HIMYT dans sa continuité, elles sont conçues pour être opérables, avec ou sans la présence de l'alternant qui les formule.</p>
      </div>

      <Preco num="01" title="Renforcer la capacité commerciale humaine">
        <p>Le système d'acquisition mis en place est efficace pour générer des prises de contact qualifiées. Il l'est beaucoup moins pour les transformer en contrats signés, faute d'un interlocuteur dédié capable de porter le discours commercial de l'agence avec fluidité lors des rendez-vous. Cette contrainte ne peut pas être résolue par l'automatisation. Elle nécessite soit le recrutement d'un profil commercial, interne, freelance ou apporteur d'affaires, soit un investissement dans la montée en compétence commerciale du dirigeant lui-même. Sans ce maillon humain renforcé, le pipeline continuera à produire des rendez-vous qui ne se convertissent pas.</p>
      </Preco>

      <Preco num="02" title="Intégrer un CRM dédié">
        <p>Le suivi Excel actuel atteint rapidement ses limites dès que le volume de prospects dépasse quelques centaines de contacts et que plusieurs canaux alimentent simultanément le pipeline. Un outil comme <strong>HubSpot en version gratuite</strong> ou <strong>Pipedrive</strong> en entrée de gamme permettrait de centraliser les interactions, d'automatiser les relances, de visualiser le pipeline en temps réel et de mesurer avec précision le taux de conversion à chaque étape. Cette évolution est un prérequis à toute montée en puissance du système d'acquisition.</p>
      </Preco>

      <Preco num="03" title="Diversifier géographiquement le ciblage">
        <p>L'essentiel des efforts de prospection a été concentré sur les Hauts-de-France, cohérent avec une logique de démarrage. Mais le positionnement de HIMYT, agence franco-indienne, tarifs compétitifs, qualité sans compromis, est pertinent bien au-delà de la région. <strong>L'Île-de-France, le Grand Est, Lyon, Bordeaux</strong> constituent des bassins de PME et ETI dont les problématiques sont identiques, avec souvent une pression budgétaire plus forte qui rend l'argument tarifaire de HIMYT encore plus différenciant. Une extension progressive du périmètre, appuyée sur les workflows n8n déjà en place, représente un levier de croissance accessible à court terme.</p>
      </Preco>

      <Preco num="04" title="Activer une stratégie de croissance de la newsletter">
        <p>Le format éditorial de <em>L'Observatoire de l'IA</em> est solide. Ce qui manque, c'est une stratégie de croissance de la liste qui ne repose pas exclusivement sur le pipeline outbound. Leviers à coût quasi nul : formulaire d'inscription mis en avant sur le site HIMYT, mention systématique dans les signatures d'email de l'équipe, promotion régulière sur LinkedIn, campagnes de co-inscription avec des partenaires de l'écosystème tech régional, incubateurs, associations professionnelles, clusters numériques. Atteindre <strong>1 000 abonnés qualifiés</strong> transformerait la newsletter en un véritable actif éditorial avec une valeur propre.</p>
      </Preco>

      <Preco num="05" title="Formaliser une offre d'entrée de gamme">
        <p>L'une des frictions principales du cycle de vente est le saut perçu entre "prendre contact" et "signer un contrat de développement". Pour les PME n'ayant jamais travaillé avec une agence offshore, ce saut est souvent trop grand. Proposer une <strong>offre d'entrée accessible</strong>, un audit stratégique de cas d'usage IA, un prototype en deux semaines, une mission de conseil délimitée, permettrait de réduire ce seuil de décision et d'initier des relations commerciales destinées à s'approfondir. Cette logique du "pied dans la porte", bien documentée en marketing B2B, est particulièrement adaptée au contexte de HIMYT où la qualité du travail délivré est le meilleur argument commercial.</p>
      </Preco>
    </SectionWrapper>
  );
}
