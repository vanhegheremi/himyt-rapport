export default function Header({ onMenuToggle }) {
  const handlePrint = () => window.print();

  return (
    <header
      className="no-print"
      style={{
        position:'fixed', top:0, left:260, right:0, height:56,
        background:'white', borderBottom:'1px solid #ebebeb',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0 2rem', zIndex:30,
      }}
    >
      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
        <button onClick={onMenuToggle} style={{ background:'none', border:'none', cursor:'pointer', padding:4, display:'flex', flexDirection:'column', gap:4 }} aria-label="Menu">
          {[0,1,2].map(i => <span key={i} style={{ display:'block', width:20, height:2, background:'#333' }} />)}
        </button>
        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:'1rem', color:'var(--coral)', letterSpacing:'0.05em', textTransform:'uppercase' }}>
          Rapport de Mission
        </div>
        <span style={{ background:'var(--sky)', color:'white', fontFamily:"'Barlow Condensed',sans-serif", fontSize:'0.65rem', fontWeight:900, letterSpacing:'0.1em', textTransform:'uppercase', padding:'2px 8px', borderRadius:2 }}>
          Rapport complet
        </span>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:16 }}>
        <div style={{ fontSize:'0.8rem', color:'#999', fontStyle:'italic' }}>
          Bachelor Growth Marketing, Rocket School, 2025/2026
        </div>
        <button
          onClick={handlePrint}
          title="Télécharger en PDF"
          style={{
            display:'flex', alignItems:'center', gap:7,
            background:'var(--coral)', color:'white', border:'none', cursor:'pointer',
            fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:'0.78rem',
            letterSpacing:'0.08em', textTransform:'uppercase',
            padding:'7px 16px', borderRadius:3,
            transition:'opacity 0.15s',
          }}
          onMouseOver={e => e.currentTarget.style.opacity='0.82'}
          onMouseOut={e => e.currentTarget.style.opacity='1'}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          PDF
        </button>
      </div>
    </header>
  );
}
