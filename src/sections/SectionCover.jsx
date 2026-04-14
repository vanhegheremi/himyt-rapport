export default function SectionCover({ onNavigate }) {
  return (
    <section id="cover" style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>

      {/* Top red block */}
      <div style={{
        background:'var(--coral)', padding:'5rem 4rem 3.5rem',
        flex:1, display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'space-between',
        position:'relative', overflow:'hidden', gap:'3rem',
      }}>
        {/* Decorative circles */}
        <div style={{ position:'absolute', right:-80, top:-80, width:400, height:400, borderRadius:'50%', background:'rgba(255,255,255,0.06)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', right:60, bottom:-120, width:250, height:250, borderRadius:'50%', background:'rgba(255,255,255,0.04)', pointerEvents:'none' }} />

        {/* Mascotte watermark bottom right */}
        <div style={{ position:'absolute', bottom:24, right:32, opacity:0.15 }}>
          <svg width="90" height="90" viewBox="0 0 80 80" fill="none">
            <ellipse cx="40" cy="22" rx="18" ry="13" fill="white"/>
            <circle cx="40" cy="45" r="18" fill="white"/>
            <circle cx="34" cy="45" r="6" fill="none" stroke="#E8504A" strokeWidth="3"/>
            <circle cx="47" cy="45" r="6" fill="none" stroke="#E8504A" strokeWidth="3"/>
            <line x1="40" y1="45" x2="41" y2="45" stroke="#E8504A" strokeWidth="3"/>
            <line x1="28" y1="45" x2="24" y2="43" stroke="#E8504A" strokeWidth="3"/>
            <line x1="53" y1="45" x2="57" y2="43" stroke="#E8504A" strokeWidth="3"/>
            <path d="M35 52 Q40 57 45 52" stroke="#E8504A" strokeWidth="3" fill="none" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Left : text */}
        <div style={{ display:'flex', flexDirection:'column', justifyContent:'center', flex:1 }}>
          {/* Badge */}
          <div style={{ display:'inline-block', background:'rgba(255,255,255,0.15)', color:'white', fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:'0.7rem', letterSpacing:'0.15em', textTransform:'uppercase', padding:'4px 14px', borderRadius:2, marginBottom:'1.5rem', width:'fit-content' }}>
            Rocket School, Bachelor Growth Marketing
          </div>

          <h1 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:'clamp(2.5rem, 5vw, 4.5rem)', fontWeight:900, color:'white', lineHeight:1.0, textTransform:'uppercase', marginBottom:'1.5rem', maxWidth:700 }}>
            RAPPORT<br />DE MISSION
          </h1>

          <div style={{ width:60, height:4, background:'var(--sky)', marginBottom:'1.5rem', borderRadius:2 }} />

          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:'clamp(1rem, 2vw, 1.3rem)', color:'rgba(255,255,255,0.9)', maxWidth:620, lineHeight:1.55, fontWeight:400 }}>
            "Dans un contexte où un client unique représente plus de 50% du chiffre d'affaires,
            comment la mise en place d'une stratégie d'acquisition B2B multicanale peut-elle
            permettre à HIMYT de rééquilibrer son portefeuille clients et de ramener la part
            de Décathlon à 25% du CA d'ici juillet 2027 ?"
          </div>
        </div>

        {/* Right : logos */}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:24, flexShrink:0, zIndex:1 }}>
          <img src="/logo-himyt.png" alt="HIMYT" style={{ height:64, width:'auto', display:'block' }} />
          <div style={{ width:80, height:1, background:'rgba(255,255,255,0.3)' }} />
          <img src="/logo-rocketschool.svg" alt="Rocket School" style={{ height:64, width:'auto', display:'block' }} />
        </div>
      </div>

      {/* Bottom white block */}
      <div style={{
        background:'white', padding:'2.5rem 4rem',
        borderTop:'4px solid var(--sky)',
        display:'flex', justifyContent:'space-between', alignItems:'center',
        flexWrap:'wrap', gap:'1.5rem',
      }}>
        <div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:'1.5rem', fontWeight:900, color:'var(--coral)', textTransform:'uppercase' }}>
            Rémi Van Heghe
          </div>
          <div style={{ fontSize:'0.85rem', color:'#888', marginTop:2 }}>
            Alternant Growth Marketing, HIMYT, Wasquehal, Juillet 2025 / Juin 2026
          </div>
        </div>

        <button
          onClick={() => onNavigate('remerciements')}
          style={{ background:'var(--coral)', color:'white', border:'none', cursor:'pointer', fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:'0.85rem', letterSpacing:'0.08em', textTransform:'uppercase', padding:'10px 24px', borderRadius:3 }}
          onMouseOver={e => e.currentTarget.style.opacity='0.85'}
          onMouseOut={e => e.currentTarget.style.opacity='1'}
        >
          Lire le rapport
        </button>
      </div>
    </section>
  );
}
