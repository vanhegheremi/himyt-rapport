export default function SectionWrapper({ id, badge, title, subtitle, children, accent = false }) {
  return (
    <section
      id={id}
      className="fade-up"
      style={{
        minHeight: '100vh',
        padding: '4rem',
        background: accent ? '#fafafa' : 'white',
        borderBottom: '1px solid #f0f0f0',
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: '2.5rem', maxWidth: 780 }}>
        {badge && (
          <div className="section-badge">{badge}</div>
        )}
        <h2 style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 900,
          textTransform: 'uppercase',
          color: 'var(--dark)',
          lineHeight: 1.05,
          marginBottom: subtitle ? '0.75rem' : 0,
        }}>
          {title}
        </h2>
        {subtitle && (
          <p style={{
            fontSize: '1rem',
            color: '#888',
            fontStyle: 'italic',
            lineHeight: 1.6,
          }}>
            {subtitle}
          </p>
        )}
        <div style={{ width: 50, height: 3, background: 'var(--coral)', marginTop: '0.75rem', borderRadius: 2 }} />
      </div>

      <div style={{ maxWidth: 820 }}>
        {children}
      </div>
    </section>
  );
}
