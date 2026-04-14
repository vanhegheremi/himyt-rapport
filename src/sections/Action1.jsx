import SectionWrapper from '../components/SectionWrapper';

function ActionBlock({ emoji, label, children }) {
  return (
    <div className="action-card">
      <div className="action-label">{emoji} {label}</div>
      <div className="prose-section" style={{ marginTop: '0.5rem' }}>{children}</div>
    </div>
  );
}

export default function Action1() {
  return (
    <SectionWrapper id="action-1" badge="Partie II, Action 1" title="Cold Email Automatisé" subtitle="Construction d'un système de prospection outbound B2B, Phase 1 : exécution · Phase 2 : infrastructure IA">

      {/* Intro Partie II */}
      <div className="prose-section" style={{ background:'#fafafa', border:'1px solid #ebebeb', borderRadius:6, padding:'1.5rem', marginBottom:'2rem' }}>
        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:'0.7rem', fontWeight:900, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--sky)', marginBottom:'0.6rem' }}>Introduction, Partie II</div>
        <p>La première partie de ce rapport a permis d'établir le diagnostic complet de la situation de HIMYT : une agence dotée d'un positionnement compétitif réel, d'une capacité technique avérée et d'une référence client majeure, mais structurellement fragilisée par une concentration excessive de son chiffre d'affaires sur un compte unique. Face à ce constat, la recommandation centrale de cette mission est sans ambiguïté : il faut construire, de toutes pièces, une capacité d'acquisition B2B autonome, scalable et mesurable, là où il n'en existait aucune.</p>
        <p>Cette partie II documente le plan d'action conçu et déployé au cours de l'alternance. Il ne s'agit pas d'un plan théorique élaboré en chambre, mais d'un travail de terrain mené dans des conditions réelles : contraintes budgétaires fortes, absence de stack commercial préexistant, ressources humaines limitées. Chaque action présentée a été pensée, testée, itérée et documentée pour être transmissible.</p>
      </div>

      <ActionBlock emoji="📌" label="Constat">
        <p>Lorsque j'intègre HIMYT en juillet 2025, l'agence ne dispose d'aucun dispositif d'acquisition outbound structuré. Les quelques clients hors Décathlon ont été obtenus par recommandation, par réseau personnel du dirigeant ou par opportunités inopinées. Il n'existe pas de CRM, pas de base de contacts qualifiés, pas de séquence d'emailing, pas de copywriting adapté au cycle de vente B2B. Pas de budget non plus : les outils devront être financés sur les enveloppes disponibles ou sur des formules gratuites. La contrainte est totale. L'enjeu est de construire quelque chose de fonctionnel dans ces conditions.</p>
        <p>C'est dans ce contexte que je prends la décision de structurer l'acquisition autour du cold email outbound comme premier canal prioritaire. Ce choix est motivé par plusieurs raisons : le cold email est un canal à fort levier pour les agences B2B ciblant des décideurs, il est opérable à faible coût avec les bons outils, il est mesurable dès les premières semaines, et il peut être largement automatisé, essentiel dans une structure où je suis seul à porter cette fonction.</p>
      </ActionBlock>

      <ActionBlock emoji="💡" label="Hypothèse">
        <p>L'hypothèse de travail est la suivante : en construisant une base de prospects qualifiés à partir de signaux d'intention observables, notamment les offres d'emploi publiées par des entreprises cherchant à recruter des développeurs, signal fort d'un besoin de capacité technique non satisfait en interne, et en leur adressant un message court, personnalisé et orienté vers leurs ambitions plutôt que leurs problèmes, il est possible de générer des prises de contact qualifiées avec des décideurs IT de PME et ETI, sans budget media.</p>
        <p>Cette hypothèse repose sur une règle de copywriting formulée dès les premières semaines : <strong>ne jamais pointer un dysfonctionnement, toujours ouvrir une ambition.</strong> Les directeurs généraux et DSI ne répondent pas à quelqu'un qui leur dit qu'ils ont un problème, ils le savent déjà. Ils répondent à quelqu'un qui leur propose d'aller plus vite, plus loin, de concrétiser ce qu'ils ont déjà en tête.</p>
      </ActionBlock>

      <ActionBlock emoji="⚙️" label="Action, Phase 1 : exécution manuelle">
        <p>Le sourcing des leads repose sur deux sources principales. <strong>Welcome to the Jungle</strong> : en scrapant les offres d'emploi publiées par des entreprises recherchant des développeurs full-stack, j'identifie des organisations dont le besoin de capacité technique est non seulement réel mais documenté publiquement, un signal d'intention fort, rarement exploité en B2B agence. <strong>EuraTechnologies</strong> : l'écosystème tech du Nord, dont j'extrais les entreprises membres via l'API Directus, constituant un vivier de startups et PME tech de la région.</p>
        <p>Ces listes sont enrichies via l'API <strong>Pappers</strong> pour les informations légales, <strong>Hunter.io</strong> pour les emails professionnels, et une recherche LinkedIn pour confirmer le bon interlocuteur. Le taux d'enrichissement moyen obtenu tourne autour de <strong>80%</strong>, environ <strong>150 leads qualifiés par semaine</strong>. Les séquences déployées via Emelia suivent une structure J0 / J+5 / J+12, ton sobre, personnalisation dynamique, call-to-action en question ouverte.</p>
        <p>Sur l'ensemble de la phase d'exécution manuelle : <strong>~5 000 emails envoyés</strong>, taux d'ouverture moyen de <strong>60%</strong>, nettement au-dessus de la moyenne secteur (30–45%). 5 rendez-vous obtenus. Un enseignement structurant émerge : la conversion finale ne peut pas être entièrement automatisée. Elle nécessite un interlocuteur commercial capable de porter le discours de l'agence avec clarté. Cette réflexion est l'un des moteurs de la Phase 2.</p>
      </ActionBlock>

      <ActionBlock emoji="⚙️" label="Action, Phase 2 : infrastructure automatisée">
        <p>Fort des enseignements de la première phase, je construis une <strong>infrastructure, six workflows n8n imbriqués</strong>, conçue pour fonctionner de façon autonome et être transmissible après la fin de l'alternance :</p>
        <p><strong>Workflow 1</strong>, Synchronisation automatique Google Sheets → Brevo (élimine la saisie manuelle). <strong>Workflow 2</strong>, Alertes temps réel à chaque ouverture d'email de prospection (déclenche le follow-up humain au moment optimal). <strong>Workflow 3</strong>, Rapport de performance hebdomadaire automatique. <strong>Workflows 4 & 5</strong>, Séquences d'envoi : une générique (J0/J+3/J+7) et une avec <strong>personnalisation par IA via l'API Anthropic (Claude Haiku)</strong>, le modèle reçoit le contexte sectoriel et génère une accroche entièrement sur-mesure. <strong>Workflow 6</strong>, Détection et extraction automatique des prospects ayant répondu.</p>
        <p>Le sourcing est également industrialisé : <strong>Vibe Prospecting (Explorium)</strong> pour le ciblage sectoriel et géographique, <strong>Octoparse</strong> pour le scraping structuré. Base constituée : <strong>~1 000 contacts qualifiés</strong>. Des modes d'emploi pas-à-pas sont rédigés pour garantir la transmissibilité du système après l'alternance.</p>
      </ActionBlock>

      <ActionBlock emoji="👤" label="Qui / Quand">
        <p><strong>Responsable</strong> : Rémi Van Heghe, conception, déploiement, monitoring, itération, documentation.<br/>
        <strong>Abraham Thomas</strong> : validation des orientations stratégiques générales et du ciblage.<br/>
        <strong>Phase 1</strong> : juillet → décembre 2025 (exécution manuelle).<br/>
        <strong>Phase 2</strong> : janvier 2026 → juin 2026 (construction infrastructure, itérations continues).</p>
      </ActionBlock>

      <ActionBlock emoji="💰" label="Budget">
        <p>La contrainte budgétaire est l'une des réalités structurantes de cette mission. Le budget effectivement alloué se limite à <strong>deux mois d'abonnement Emelia</strong>, avant épuisement de l'enveloppe. Le reste du système repose intégralement sur des formules gratuites, périodes d'essai et combinaisons créatives d'outils freemium : Hunter.io gratuit, Pappers accès libre, n8n self-hosted, Brevo plan gratuit. Cette contrainte constitue aussi une preuve de concept : il est possible de construire une infrastructure d'acquisition B2B fonctionnelle avec un <strong>budget quasi nul</strong>, à condition d'y investir du temps et de la compétence technique.</p>
      </ActionBlock>

      <ActionBlock emoji="📈" label="ROI prévisionnel & KPIs">
        <p>Indicateurs retenus : taux d'ouverture (objectif &gt;50%), taux de réponse sur séquences personnalisées IA (objectif 3–5%), rendez-vous qualifiés générés/mois (objectif 2–4 d'ici fin alternance), taux de conversion RDV → proposition commerciale. À horizon juillet 2027, l'objectif est que ce système contribue à faire passer la part de Décathlon sous 25% du CA, en générant a minima 2 à 3 nouveaux clients actifs issus du pipeline outbound.</p>
        <div style={{ display:'flex', flexWrap:'wrap', gap:0, marginTop:'0.75rem' }}>
          {[['60%','taux d\'ouverture observé'],['~5 000','emails envoyés Phase 1'],['80%','taux d\'enrichissement'],['150','leads/semaine'],['6','workflows n8n'],['~1 000','contacts base Phase 2']].map(([v,l],i) => (
            <div key={i} className="kpi-chip"><span>{v}</span> {l}</div>
          ))}
        </div>
      </ActionBlock>
    </SectionWrapper>
  );
}
