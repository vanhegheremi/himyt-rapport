import SectionWrapper from '../components/SectionWrapper';

function PestelRow({ letter, label, color, items }) {
  return (
    <div style={{ display: 'flex', gap: 0, marginBottom: 2 }}>
      <div style={{
        width: 44,
        background: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        borderRadius: '4px 0 0 4px',
      }}>
        <span style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 900,
          fontSize: '1.3rem',
          color: 'white',
        }}>{letter}</span>
      </div>
      <div style={{
        flex: 1,
        background: 'white',
        padding: '0.75rem 1rem',
        borderRadius: '0 4px 4px 0',
        border: '1px solid #ebebeb',
        borderLeft: 'none',
      }}>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 800,
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: color,
          marginBottom: 4,
        }}>{label}</div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {items.map((item, i) => (
            <li key={i} style={{
              fontSize: '0.82rem',
              color: '#444',
              lineHeight: 1.6,
              paddingLeft: '0.75rem',
              position: 'relative',
              marginBottom: 2,
            }}>
              <span style={{ position: 'absolute', left: 0, color: color }}>›</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PorterForce({ title, level, description }) {
  const colors = { high: '#E8504A', medium: '#f0a500', low: '#5BC8D4' };
  const labels = { high: 'Élevée', medium: 'Moyenne', low: 'Faible' };
  const widths = { high: '85%', medium: '50%', low: '25%' };
  return (
    <div style={{
      background: 'white',
      border: '1px solid #ebebeb',
      borderRadius: 6,
      padding: '1rem 1.25rem',
      marginBottom: 8,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <span style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 800,
          fontSize: '0.9rem',
          textTransform: 'uppercase',
          color: '#222',
          letterSpacing: '0.03em',
        }}>{title}</span>
        <span style={{
          background: colors[level],
          color: 'white',
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.65rem',
          fontWeight: 900,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          padding: '2px 8px',
          borderRadius: 2,
        }}>{labels[level]}</span>
      </div>
      <div style={{ background: '#f5f5f5', borderRadius: 3, height: 6, marginBottom: 8 }}>
        <div style={{ width: widths[level], height: '100%', background: colors[level], borderRadius: 3, transition: 'width 1s ease' }} />
      </div>
      <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: 1.6, margin: 0 }}>{description}</p>
    </div>
  );
}

function CompetitorCard({ name, type, strengths, weaknesses, threat }) {
  const threatColors = { high: '#E8504A', medium: '#f0a500', low: '#5BC8D4' };
  return (
    <div style={{
      border: `2px solid ${threatColors[threat]}`,
      borderRadius: 6,
      overflow: 'hidden',
      marginBottom: '1rem',
    }}>
      <div style={{
        background: threatColors[threat],
        padding: '0.7rem 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: '1rem',
            color: 'white',
            textTransform: 'uppercase',
          }}>{name}</span>
          <span style={{
            marginLeft: 10,
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            fontSize: '0.65rem',
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '1px 7px',
            borderRadius: 2,
          }}>{type}</span>
        </div>
        <span style={{ color: 'white', fontSize: '0.7rem', fontWeight: 600 }}>
          Menace : {threat === 'high' ? 'Élevée' : threat === 'medium' ? 'Moyenne' : 'Faible'}
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
        <div style={{ padding: '0.85rem 1rem', borderRight: '1px solid #f0f0f0' }}>
          <div style={{ fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#aaa', marginBottom: 6 }}>Points forts</div>
          {strengths.map((s, i) => (
            <div key={i} style={{ fontSize: '0.8rem', color: '#333', marginBottom: 3, paddingLeft: 10, position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: '#5BC8D4' }}>+</span>{s}
            </div>
          ))}
        </div>
        <div style={{ padding: '0.85rem 1rem' }}>
          <div style={{ fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#aaa', marginBottom: 6 }}>Points faibles</div>
          {weaknesses.map((w, i) => (
            <div key={i} style={{ fontSize: '0.8rem', color: '#333', marginBottom: 3, paddingLeft: 10, position: 'relative' }}>
              <span style={{ position: 'absolute', left: 0, color: '#E8504A' }}>−</span>{w}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Section2b() {
  return (
    <SectionWrapper
      id="section-2b"
      badge="Partie I, Section 2b"
      title="Diagnostic externe"
      subtitle="PESTEL · 5 Forces de Porter · Analyse concurrentielle"
      accent={true}
    >
      {/* PESTEL */}
      <div style={{ marginBottom: '3rem' }}>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.75rem', fontWeight: 900,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#aaa', marginBottom: '0.75rem',
        }}>Analyse PESTEL, Marché des agences tech en France</div>

        <PestelRow letter="P" label="Politique" color="#E8504A" items={[
          "Soutien public à la transformation numérique des PME (France 2030, BPI)",
          "Contexte franco-indien favorable : accords économiques bilatéraux",
          "Réglementation RGPD : contrainte mais aussi argument de différenciation",
        ]} />
        <PestelRow letter="E" label="Économique" color="#c0392b" items={[
          "Budgets IT sous pression dans les PME/ETI, sensibilité prix élevée",
          "Inflation des TJM des développeurs seniors français (+15%/an)",
          "Différentiel tarifaire Franco-Indien = avantage structurel durable",
          "Récession tech 2023–2024 : ralentissement recrutements internes → externalisation",
        ]} />
        <PestelRow letter="S" label="Socioculturel" color="#5BC8D4" items={[
          "Montée du 'buy local' : préférence pour agences à management français",
          "Explosion du télétravail : normalisation des équipes distribuées",
          "Pénurie de développeurs seniors en France : demande structurelle",
        ]} />
        <PestelRow letter="T" label="Technologique" color="#2980b9" items={[
          "Révolution IA générative : explosion de la demande d'intégration IA",
          "n8n, Make, Zapier : montée du no-code mais besoin d'expertise pour le sur-mesure",
          "Cloud first : standardisation AWS/GCP/Azure comme baseline technique",
          "Agents IA autonomes : nouveau segment en hypercroissance",
        ]} />
        <PestelRow letter="E" label="Environnemental" color="#27ae60" items={[
          "Green IT : critère émergent dans les cahiers des charges",
          "Bilan carbone des équipes offshore vs. full-local : débat en cours",
        ]} />
        <PestelRow letter="L" label="Légal" color="#8e44ad" items={[
          "RGPD : conformité obligatoire, argument commercial pour les clients sensibles",
          "Droit du travail franco-indien : complexité contractuelle maîtrisée par HIMYT",
          "Propriété intellectuelle : clarté des contrats de cession = point d'attention",
        ]} />
      </div>

      <div className="prose-section" style={{ marginBottom: '2.5rem' }}>
        <h3>Lecture macro-environnementale</h3>
        <p>
          L'analyse PESTEL révèle un environnement globalement favorable à l'activité d'HIMYT, 
          porté par trois grandes tendances convergentes : la digitalisation accélérée des PME 
          françaises, la révolution de l'IA générative qui crée une demande structurelle 
          d'intégration sur mesure, et la pression sur les budgets IT qui valorise les modèles 
          hybrides à tarification compétitive. La montée du no-code ne menace pas directement 
          HIMYT, elle déplace la demande vers des projets plus complexes, qui requièrent
          précisément l'expertise que l'agence peut apporter.
        </p>
        <p>
          Le principal risque macro-environnemental est réglementaire : la conformité RGPD 
          et les questions de souveraineté des données dans les projets hébergés partiellement 
          en Inde peuvent constituer un frein à l'entrée chez certains prospects sensibles. 
          Cependant, HIMYT a démontré sa capacité à gérer cette contrainte avec Décathlon, 
          ce qui constitue une référence solide pour rassurer de futurs clients.
        </p>
      </div>

      {/* Porter */}
      <div style={{ marginBottom: '3rem' }}>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.75rem', fontWeight: 900,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#aaa', marginBottom: '0.75rem',
        }}>5 Forces de Porter, Agences digitales & dev custom</div>

        <PorterForce
          title="Rivalité entre concurrents existants"
          level="high"
          description="Le marché des agences tech est fragmenté et très concurrentiel. Les ESN établies (Bocasay, Esokia, CGI, Sopra Steria) cohabitent avec des centaines d'agences boutique. La différenciation par le prix seul ne suffit plus, la spécialisation IA d'HIMYT est un facteur de distinction majeur."
        />
        <PorterForce
          title="Menace de nouveaux entrants"
          level="medium"
          description="Les barrières à l'entrée sont modérées : créer une agence digitale ne nécessite pas de capital important. Cependant, la construction d'une équipe senior franco-indienne rodée prend du temps. La référence Décathlon et le Prix AFM constituent des actifs de crédibilité difficiles à répliquer rapidement."
        />
        <PorterForce
          title="Pouvoir de négociation des clients"
          level="high"
          description="Les clients B2B ont un fort pouvoir de négociation : ils peuvent mettre en concurrence plusieurs agences, exiger des POC gratuits, négocier les TJM. La dépendance à Décathlon illustre ce déséquilibre, un client dominant peut imposer ses conditions. La diversification du portefeuille est la réponse stratégique directe."
        />
        <PorterForce
          title="Pouvoir de négociation des fournisseurs"
          level="low"
          description="HIMYT maîtrise sa chaîne de valeur : l'équipe indienne est internalisée, pas sous-traitée à des tiers. Le risque fournisseur est donc faible. La principale dépendance est aux plateformes cloud (AWS, GCP), dont les tarifs sont stables et contractuels."
        />
        <PorterForce
          title="Menace des produits de substitution"
          level="medium"
          description="Le no-code (Webflow, Bubble, Notion) et les plateformes SaaS clés en main réduisent le besoin de développement custom pour les projets simples. Mais pour les projets complexes intégrant IA, automatisation métier et sur-mesure, il n'existe pas de substitut satisfaisant, c'est précisément le créneau d'HIMYT."
        />
      </div>

      {/* Competitors */}
      <div>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.75rem', fontWeight: 900,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#aaa', marginBottom: '0.75rem',
        }}>Analyse concurrentielle, Acteurs clés</div>

        <CompetitorCard
          name="Bocasay / Esokia"
          type="Agence offshore hybride"
          threat="high"
          strengths={[
            "Modèle franco-malgache établi, notoriété nationale",
            "Forte présence marketing & contenu",
            "Portfolio client diversifié et publié",
          ]}
          weaknesses={[
            "Moins spécialisés IA & automatisation",
            "TJM comparables voire supérieurs à HIMYT",
            "Moins de proximité Hauts-de-France",
          ]}
        />
        <CompetitorCard
          name="Gopadma Technologies"
          type="Agence tech indo-française"
          threat="medium"
          strengths={[
            "Positionnement similaire franco-indien",
            "Expertise tech reconnue",
          ]}
          weaknesses={[
            "Notoriété limitée en France",
            "Moins de références grands comptes",
            "Pas de spécialisation IA marquée",
          ]}
        />
        <CompetitorCard
          name="Agences full-françaises (mid-market)"
          type="Agences locales"
          threat="medium"
          strengths={[
            "Notoriété locale, réseau ancré",
            "Pas de friction 'offshore' dans la perception client",
          ]}
          weaknesses={[
            "TJM 30–40% supérieurs à HIMYT",
            "Moins de compétences IA senior disponibles",
            "Scalabilité limitée",
          ]}
        />
      </div>

      <div className="prose-section" style={{ marginTop: '2rem' }}>
        <h3>Positionnement concurrentiel d'HIMYT</h3>
        <p>
          L'analyse concurrentielle confirme qu'HIMYT occupe un positionnement stratégique 
          distinct : ni ESN généraliste, ni agence boutique full-française, ni pure offshore. 
          L'agence se situe dans un espace que l'on peut qualifier d'hybride premium,
          la qualité et la proximité d'une agence française, la compétitivité tarifaire 
          et la puissance technique d'une équipe offshore senior, avec une spécialisation 
          croissante sur l'IA et l'automatisation qui constitue un avantage différenciant 
          de premier ordre dans le contexte actuel.
        </p>
        <p>
          La principale vulnérabilité concurrentielle est la faiblesse de la notoriété : 
          Bocasay et Esokia ont investi dans leur présence digitale et leur contenu de 
          marque pendant des années. HIMYT part avec un retard à combler, mais dispose 
          des arguments techniques et des références pour le faire rapidement dès lors 
          qu'une stratégie de contenu et d'acquisition sera opérationnelle.
        </p>
      </div>
    </SectionWrapper>
  );
}
