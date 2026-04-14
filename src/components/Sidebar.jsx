import { navStructure } from '../data/navigation';

function NavItem({ item, activeSection, onNavigate, depth = 0 }) {
  const isActive = activeSection === item.id;
  const hasChildren = item.children && item.children.length > 0;

  if (item.type === 'part') {
    return (
      <div style={{ marginTop: '1.25rem' }}>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: '0.65rem', fontWeight: 900,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#aaa', padding: '0 0.75rem', marginBottom: '0.3rem',
        }}>
          {item.label}
        </div>
        {hasChildren && item.children.map(child => (
          <NavItem key={child.id} item={child} activeSection={activeSection} onNavigate={onNavigate} depth={depth + 1} />
        ))}
      </div>
    );
  }

  if (item.type === 'top') {
    return (
      <button onClick={() => onNavigate(item.id)} className={isActive ? 'nav-active' : ''}
        style={{ display:'flex', alignItems:'flex-start', gap:8, width:'100%', textAlign:'left', background:'none', border:'none', cursor:'pointer', padding:'0.4rem 0.75rem', fontSize:'0.82rem', color: isActive ? 'var(--coral)' : '#555', fontWeight: isActive ? 600 : 400, borderLeft: isActive ? '' : '3px solid transparent', transition:'all 0.15s' }}>
        {item.label}
      </button>
    );
  }

  if (item.type === 'chapter') {
    return (
      <div>
        <button onClick={() => onNavigate(item.id)} className={isActive ? 'nav-active' : ''}
          style={{ display:'flex', alignItems:'flex-start', gap:8, width:'100%', textAlign:'left', background:'none', border:'none', cursor:'pointer', padding:'0.4rem 0.75rem', fontSize:'0.82rem', color: isActive ? 'var(--coral)' : '#333', fontWeight: isActive ? 700 : 600, borderLeft: isActive ? '' : '3px solid transparent', transition:'all 0.15s' }}>
          {item.label}
        </button>
        {hasChildren && (
          <div style={{ paddingLeft: '1.25rem' }}>
            {item.children.map(child => (
              <NavItem key={child.id} item={child} activeSection={activeSection} onNavigate={onNavigate} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <button onClick={() => onNavigate(item.id)} className={isActive ? 'nav-active' : ''}
      style={{ display:'flex', alignItems:'flex-start', gap:8, width:'100%', textAlign:'left', background:'none', border:'none', cursor:'pointer', padding:'0.35rem 0.75rem', fontSize:'0.8rem', color: isActive ? 'var(--coral)' : '#666', fontWeight: isActive ? 600 : 400, borderLeft: isActive ? '' : '3px solid transparent', transition:'all 0.15s' }}>
      {item.label}
    </button>
  );
}

export default function Sidebar({ activeSection, onNavigate, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.4)', zIndex:40 }} />
      )}
      <aside style={{
        position:'fixed', top:0, left:0, bottom:0, width:260,
        background:'#fafafa', borderRight:'1px solid #ebebeb',
        zIndex:50, overflowY:'auto',
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition:'transform 0.25s ease',
        display:'flex', flexDirection:'column',
      }}>
        {/* Logo area */}
        <div style={{ background:'var(--coral)', padding:'1.25rem 1rem' }}>
          {/* HIMYT logo */}
          <div style={{ marginBottom:'0.85rem' }}>
            <img
              src="/logo-himyt.png"
              alt="HIMYT"
              style={{ width:'100%', maxWidth:200, height:'auto', display:'block' }}
            />
          </div>
          {/* Divider */}
          <div style={{ borderTop:'1px solid rgba(255,255,255,0.2)', paddingTop:'0.6rem' }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:'0.7rem', fontWeight:900, letterSpacing:'0.08em', textTransform:'uppercase', color:'rgba(255,255,255,0.85)' }}>
              Rapport de Mission
            </div>
            <div style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.65)', marginTop:2 }}>
              Rémi Van Heghe, Rocket School 2025,2026
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding:'0.5rem 0 2rem', flex:1 }}>
          {navStructure.map(item => (
            <NavItem key={item.id} item={item} activeSection={activeSection} onNavigate={onNavigate} depth={0} />
          ))}
        </nav>

        {/* Rocket School logo at bottom */}
        <div style={{ padding:'1rem', borderTop:'1px solid #ebebeb', background:'white' }}>
          <div style={{ fontSize:'0.65rem', color:'#bbb', marginBottom:6, fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:'0.08em', textTransform:'uppercase' }}>Formation</div>
          <img
            src="/logo-rocketschool.svg"
            alt="Rocket School"
            style={{ width:'100%', maxWidth:140, height:'auto', display:'block', display:'block' }}
          />
        </div>
      </aside>
    </>
  );
}
