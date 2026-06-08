import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import contentData from '@/data/content.json';

const content = contentData.retreats;

export const metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
};

export default function RetreatsPage() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className="retreats-hero">
        <div className="retreats-hero-orb1" />
        <div className="retreats-hero-orb2" />
        <div className="retreats-hero-orb3" />

        {/* Left */}
        <div className="retreats-hero-left">
          <div className="retreats-hero-label">
            <span className="retreats-hero-line" />
            {content.hero.label}
          </div>
          <h1 className="retreats-hero-h1" dangerouslySetInnerHTML={{ __html: content.hero.title }}></h1>
          <p className="retreats-hero-sub">{content.hero.subtitle}</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {content.hero.buttons.map((b, i) => (
              <button key={i} className={b.type} style={b.style || {}}>{b.label}</button>
            ))}
          </div>
          <div className="retreats-hero-meta">
            {content.hero.meta.map((m, i) => (
              <div key={i}><div className="retreats-meta-label">{m.label}</div><div className="retreats-meta-val">{m.val}</div></div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="retreats-hero-right">
          <div className="retreats-pills-box">
            <div className="retreats-pills-title">{content.hero.pillsTitle}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {content.hero.pills.map((pill, i) => (
                <span key={i} className="retreats-pill">{pill}</span>
              ))}
            </div>
          </div>
          <div className="retreats-stats-grid">
            {content.hero.stats.map((s, i) => (
              <div key={i} className="retreats-stat-box">
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '38px', fontWeight: 300, color: s.color, lineHeight: 1 }}>{s.n}</div>
                <div className="retreats-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grad-line gbar" />

      {/* ABOUT THE RETREAT */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label o">{content.about.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.about.heading }}></h2>
        <div className="retreats-about-grid">
          <div>
            {content.about.paragraphs.map((p, i) => (
              <p key={i} className="sec-body" style={{ marginBottom: i === 0 ? '1rem' : '1.5rem' }}>{p}</p>
            ))}
            <div className="retreats-travel-box">
              <div className="retreats-travel-title">{content.about.travelTitle}</div>
              <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.9, fontWeight: 300 }}>{content.about.travelDesc}</p>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ background: 'var(--warm)', borderRadius: '10px', padding: '1.5rem' }}>
              <div style={{ fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--orange)', fontWeight: 700, marginBottom: '1rem' }}>{content.about.includedTitle}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                {content.about.includedItems.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '.8rem', alignItems: 'flex-start', fontSize: '14px', color: 'var(--muted)', fontWeight: 300 }}>
                    <span style={{ color: 'var(--orange)', fontSize: '16px', marginTop: '1px', flexShrink: 0 }}>✦</span>{item}
                  </div>
                ))}
              </div>
            </div>
            {/* Pricing */}
            <div className="retreats-pricing-box">
              {content.about.pricing.map((p, i) => (
                <div key={i} className="retreats-price-card">
                  <div className="retreats-price-label">{p.label}</div>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '32px', color: p.color, fontWeight: 300 }}>{p.price}</div>
                  <div className="retreats-price-sub">{p.sub}</div>
                </div>
              ))}
            </div>
            <div style={{ background: 'rgba(217,64,64,.08)', border: '1px solid rgba(217,64,64,.2)', borderRadius: '8px', padding: '1.2rem' }}>
              <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--red)', fontWeight: 700, marginBottom: '6px' }}>{content.about.bookingTitle}</div>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: content.about.bookingDesc }}></p>
            </div>
          </div>
        </div>
      </section>

      {/* 5-DAY ITINERARY */}
      <section className="sec" style={{ background: 'var(--warm)' }} id="retreat-itinerary">
        <div className="sec-label r" style={{ textAlign: 'center' }}>{content.itinerary.label}</div>
        <h2 className="sec-h" style={{ textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: content.itinerary.heading }}></h2>
        <div className="retreats-itinerary">
          {content.itinerary.days.map((day, i) => (
            <div key={i} className="retreats-day-card">
              <div style={{ background: day.gradient, padding: '1.2rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '40px', color: '#fff', fontWeight: 300, lineHeight: 1, opacity: 0.6 }}>{day.n}</div>
                <div>
                  <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,.75)', fontWeight: 600 }}>{day.date}</div>
                  <div style={{ fontSize: '18px', color: day.titleColor || '#fff', fontWeight: 700 }}>{day.title}</div>
                </div>
              </div>
              <div className="retreats-day-body">
                {day.cols.map((col, j) => (
                  <div key={j}>
                    <div style={{ fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', color: col.color, fontWeight: 700, marginBottom: '.8rem' }}>{col.label}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                      {col.items.map((item, k) => (
                        <div key={k} style={{ fontSize: '14px', color: 'var(--muted)', display: 'flex', gap: '.6rem', fontWeight: 300 }}>
                          <span style={{ color: col.arrow, flexShrink: 0 }}>→</span>{item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Day 4 special - 3 col temples */}
          <div className="retreats-day-card">
            <div style={{ background: content.itinerary.day4.gradient, padding: '1.2rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '40px', color: '#fff', fontWeight: 300, lineHeight: 1, opacity: 0.6 }}>{content.itinerary.day4.n}</div>
              <div>
                <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,.75)', fontWeight: 600 }}>{content.itinerary.day4.date}</div>
                <div style={{ fontSize: '18px', color: '#fff', fontWeight: 700 }}>{content.itinerary.day4.title}</div>
              </div>
            </div>
            <div style={{ padding: '1.8rem 2rem' }}>
              <div style={{ fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--purple)', fontWeight: 700, marginBottom: '.8rem' }}>{content.itinerary.day4.label}</div>
              <div className="retreats-temples-grid">
                {content.itinerary.day4.temples.map((t, i) => (
                  <div key={i} style={{ background: 'var(--warm)', borderRadius: '8px', padding: '1rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '20px', marginBottom: '.4rem' }}>{t.icon}</div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--black)', marginBottom: '3px' }}>{t.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{t.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HEALING EXPERIENCES */}
      <section className="sec" style={{ background: 'linear-gradient(135deg,#111,#1c0d08)' }}>
        <div className="sec-label g" style={{ textAlign: 'center' }}>{content.healing.label}</div>
        <h2 className="sec-h" style={{ textAlign: 'center', color: '#fff' }} dangerouslySetInnerHTML={{ __html: content.healing.heading }}></h2>
        <div className="retreats-heal-grid">
          {content.healing.experiences.map((h, i) => (
            <div key={i} className="retreats-heal-card hover-lift">
              <div style={{ fontSize: '32px', marginBottom: '.8rem' }}>{h.icon}</div>
              <div style={{ fontSize: '14px', color: '#fff', fontWeight: 700, marginBottom: '.4rem' }}>{h.title}</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,.5)' }}>{h.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label p">{content.gallery.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.gallery.heading }}></h2>
        <div className="retreats-gallery-grid">
          {content.gallery.images.map((g, i) => (
            <div key={i} className="retreats-gallery-card" style={{ background: g.bg || '#fff' }}>
              {g.src ? (
                <div style={{ width: '100%', height: '100%', padding: '8px', boxSizing: 'border-box' }}>
                  <img src={g.src} alt="Retreat moment" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <div style={{ fontSize: '42px', marginBottom: '.8rem' }}>{g.icon}</div>
                  <div style={{ fontSize: '16px', color: 'rgba(255,255,255,.7)', fontWeight: 600 }}>{g.title}</div>
                  <div style={{ fontSize: '15px', color: 'rgba(255,255,255,.4)', marginTop: '4px' }}>{g.sub}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label r" style={{ textAlign: 'center', marginBottom: '1rem' }}>{content.testimonials.label}</div>
        <h2 className="sec-h" style={{ textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: content.testimonials.heading }}></h2>
        <div className="retreats-testi-grid">
          {content.testimonials.items.map((t, i) => (
            <div key={i} style={{ background: 'var(--warm)', borderRadius: '10px', padding: '2rem', position: 'relative' }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '60px', color: t.color, opacity: 0.25, lineHeight: 1, position: 'absolute', top: '1rem', left: '1.5rem' }}>&quot;</div>
              <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.9, fontWeight: 300, marginTop: '1.5rem', fontStyle: 'italic' }}>{t.quote}</p>
              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(0,0,0,.08)' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--black)' }}>{t.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEXT RETREAT CTA */}
      <section id="retreat-next" className="retreats-cta-section">
        <div className="retreats-cta-orb" />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="retreats-cta-badge">{content.nextRetreat.badge}</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '50px', fontWeight: 300, color: '#fff', marginBottom: '1rem' }} dangerouslySetInnerHTML={{ __html: content.nextRetreat.heading }}></h2>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,.62)', maxWidth: '560px', margin: '0 auto 2rem', lineHeight: 2, fontWeight: 300 }}>{content.nextRetreat.body}</p>
          <div className="retreats-cta-details">
            {content.nextRetreat.details.map((d, i) => (
              <div key={i} style={{ textAlign: 'center', ...(d.border ? { borderLeft: '1px solid rgba(255,255,255,.1)', borderRight: '1px solid rgba(255,255,255,.1)', padding: '0 2rem' } : {}) }}>
                <div className="retreats-cta-detail-label">{d.label}</div>
                <div className="retreats-cta-detail-val">{d.val}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {content.nextRetreat.buttons.map((b, i) => (
              <button key={i} className={b.type} style={b.style || {}}>{b.label}</button>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
