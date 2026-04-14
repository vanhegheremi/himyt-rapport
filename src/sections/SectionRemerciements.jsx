import SectionWrapper from '../components/SectionWrapper';

export default function SectionRemerciements() {
  return (
    <SectionWrapper
      id="remerciements"
      badge="Avant-propos"
      title="Remerciements"
    >
      <div className="prose-section">
        <p>
          Je tiens en premier lieu à exprimer ma profonde gratitude à <strong style={{ color: 'var(--coral)' }}>Abraham Thomas</strong>, 
          CEO et fondateur d'HIMYT, pour la confiance qu'il m'a accordée en m'intégrant à son équipe en qualité 
          d'alternant growth marketing. Sa vision entrepreneuriale singulière, à la croisée des cultures française 
          et indienne, et sa capacité à bâtir une structure agile dans un secteur aussi compétitif que celui des 
          agences tech m'ont profondément inspiré tout au long de cette mission.
        </p>
        <p>
          Je remercie également <strong>Théo</strong>, alternant UX/UI, pour les nombreux échanges constructifs 
          qui ont nourri ma réflexion sur le positionnement de l'agence et l'expérience client. 
          Côté équipe indienne, ma reconnaissance va à <strong>Karthik</strong>, <strong>Hemanth</strong>, 
          <strong>Amaresh</strong> et <strong>Tarun</strong>, développeurs seniors dont l'expertise en IA et
          en automatisation constitue le cœur technique de l'offre HIMYT, pour leur disponibilité et leur
          pédagogie dans la transmission de leurs savoir-faire.
        </p>
        <p>
          Je remercie l'équipe pédagogique de <strong>Rocket School Lille</strong> pour la qualité de la 
          formation dispensée et pour avoir créé les conditions d'un apprentissage ancré dans la réalité 
          opérationnelle des entreprises. Le format bootcamp puis alternance m'a permis de mobiliser 
          immédiatement les outils et méthodes acquis en formation dans un contexte professionnel exigeant.
        </p>
        <p>
          Enfin, ce rapport doit beaucoup aux <strong>stagiaires</strong> que j'ai eu la responsabilité 
          d'encadrer lors de deux périodes de trois semaines. Leur engagement, leurs questions et leur regard 
          neuf sur nos actions ont souvent été source d'ajustements précieux dans ma propre pratique.
        </p>
      </div>
    </SectionWrapper>
  );
}
