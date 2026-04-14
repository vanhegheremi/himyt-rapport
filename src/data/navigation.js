export const navStructure = [
  { id: 'remerciements', label: 'Remerciements', type: 'top', status: 'done' },
  {
    id: 'partie-1', label: 'PARTIE I,Entreprise & Diagnostics', type: 'part', status: 'done',
    children: [
      {
        id: 'presentation-entreprise', label: '1. Présentation de l\'entreprise', type: 'chapter', status: 'done',
        children: [
          { id: 'section-1a', label: '1a. Histoire & structure', status: 'done' },
          { id: 'section-1b', label: '1b. Offres & solutions', status: 'done' },
        ]
      },
      {
        id: 'diagnostics', label: '2. Synthèse des diagnostics', type: 'chapter', status: 'done',
        children: [
          { id: 'section-2a', label: '2a. Diagnostic interne', status: 'done' },
          { id: 'section-2b', label: '2b. Diagnostic externe', status: 'done' },
        ]
      },
      { id: 'section-3', label: '3. Réflexion problématique', status: 'done' },
      { id: 'section-4', label: '4. La problématique', status: 'done' },
    ]
  },
  {
    id: 'partie-2', label: 'PARTIE II,Plan d\'action', type: 'part', status: 'done',
    children: [
      { id: 'action-1', label: 'Action 1,Cold email automatisé', status: 'done' },
      { id: 'action-2', label: 'Action 2,Newsletter L\'Observatoire IA', status: 'done' },
      { id: 'action-3', label: 'Action 3,LinkedIn organique', status: 'done' },
      { id: 'action-4', label: 'Action 4,Plaquette commerciale', status: 'done' },
      { id: 'action-5', label: 'Action 5,Sources & Annexes', status: 'todo' },
    ]
  },
  { id: 'conclusion', label: 'Conclusion', status: 'done' },
  { id: 'preconisations', label: 'Préconisations', status: 'done' },
  { id: 'bilan', label: 'Bilan personnel', status: 'done' },
  { id: 'sources', label: 'Sources & Bibliographie', status: 'todo' },
];

export const statusColors = { done: '#E8504A', wip: '#5BC8D4', todo: '#ccc' };
