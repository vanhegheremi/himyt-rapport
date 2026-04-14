export default function Header({ onMenuToggle }) {
  return (
    <header style={{
      position:'fixed', top:0, left:260, right:0, height:56,
      background:'white', borderBottom:'1px solid #ebebeb',
      display:'flex', alignItems:'center', justifyContent:'space-between',
      padding:'0 2rem', zIndex:30,
    }}>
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
      <div style={{ fontSize:'0.8rem', color:'#999', fontStyle:'italic' }}>
        Bachelor Growth Marketing, Rocket School, 2025/2026
      </div>
    </header>
  );
}
