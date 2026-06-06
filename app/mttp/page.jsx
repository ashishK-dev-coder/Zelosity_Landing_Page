import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import contentData from '@/data/content.json';

const content = contentData.mttp;

export const metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
};

export default function MTTPPage() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className="page-hero" style={{ background: 'linear-gradient(135deg,#0d1a0d 0%,#1a2e1a 50%,#0a1410 100%)' }}>
        <div className="page-hero-inner">
          <div className="ph-label" style={{ color: 'var(--gold)' }}>{content.hero.label}</div>
          <h1 style={{ color: '#fff' }} dangerouslySetInnerHTML={{ __html: content.hero.title }}></h1>
          <p className="page-hero-sub">{content.hero.subtitle}</p>
          <div className="mttp-hero-btns">
            {content.hero.buttons.map((b, i) => (
              <button key={i} className={b.type} style={b.style || {}}>{b.label}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="grad-line gbar" />

      {/* QUICK STATS */}
      <div className="mttp-stats-bar">
        {content.stats.map((s, i) => (
          <div key={i} className="stat"><div className="stat-n" style={{ color: s.color }}>{s.n}</div><div className="stat-l">{s.l}</div></div>
        ))}
      </div>

      {/* PROGRAM OVERVIEW */}
      <section className="sec mttp-overview" style={{ background: 'var(--warm)' }}>
        <div>
          <div className="sec-label g">{content.overview.label}</div>
          <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.overview.heading }}></h2>
          {content.overview.paragraphs.map((p, i) => (
            <p key={i} className="sec-body" style={{ marginBottom: i === 0 ? '1rem' : '1.5rem' }}>{p}</p>
          ))}
          <div className="mttp-info-grid">
            {content.overview.infoCards.map((c, i) => (
              <div key={i} className="mttp-info-card" style={{ borderLeft: `3px solid ${c.border}` }}>
                <div className="mttp-info-label" style={{ color: c.color }}>{c.label}</div>
                <div className="mttp-info-val">{c.val}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ background: 'linear-gradient(135deg,#111,#1c0d08)', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,.15)' }}>
            <div style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '180px', height: '180px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(240,192,32,.15),transparent 70%)' }} />
              <div style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 700, marginBottom: '.8rem' }}>{content.overview.instructor.label}</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '28px', color: '#fff', fontWeight: 300, marginBottom: '.4rem' }}>{content.overview.instructor.name}</div>
              <div style={{ fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', color: 'rgba(255,255,255,.55)', marginBottom: '1.5rem' }}>{content.overview.instructor.title}</div>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,.65)', lineHeight: 1.9, fontWeight: 300 }}>{content.overview.instructor.desc}</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,.06)', borderTop: '1px solid rgba(255,255,255,.1)', padding: '1.5rem 2.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {content.overview.instructor.tags.map((t, i) => (
                  <span key={i} className={`qtag ${t.c}`}>{t.t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL LEARN */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label o" style={{ textAlign: 'center' }}>{content.learningOutcomes.label}</div>
        <h2 className="sec-h" style={{ textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: content.learningOutcomes.heading }}></h2>
        <div className="mttp-learn-grid">
          {content.learningOutcomes.items.map((item, i) => (
            <div key={i} className="mttp-learn-card" style={{ borderTop: `4px solid ${item.border}` }}>
              <div style={{ fontSize: '32px', marginBottom: '1rem' }}>{item.icon}</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '20px', fontWeight: 500, color: 'var(--black)', marginBottom: '.6rem' }}>{item.title}</div>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 300 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CURRICULUM */}
      <section className="prog-dark" id="mttp-curriculum">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="sec-label g">{content.curriculum.label}</div>
          <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.curriculum.heading }}></h2>
          <p className="pd-body">{content.curriculum.body}</p>
          <div className="pd-dets">
            {content.curriculum.details.map((d, i) => (
              <div key={i} className="pd-det"><div className="pd-det-l">{d.l}</div><div className="pd-det-v">{d.v}</div></div>
            ))}
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <ul className="cur-list">
            {content.curriculum.modules.map((m, i) => (
              <li key={i} className="cur-item"><span className="cur-n">{m.n}</span><div><span className="cur-s">{m.s}</span><span className="cur-sub">{m.sub}</span></div></li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHO SHOULD ATTEND */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label p" style={{ textAlign: 'center' }}>{content.whoShouldAttend.label}</div>
        <h2 className="sec-h" style={{ textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: content.whoShouldAttend.heading }}></h2>
        <div className="who-grid">
          {content.whoShouldAttend.items.map((w, i) => (
            <div key={i} className="who-card">
              <div className="who-icon">{w.icon}</div>
              <div className="who-title">{w.title}</div>
              <p className="who-desc">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label r" style={{ textAlign: 'center' }}>{content.benefits.label}</div>
        <h2 className="sec-h" style={{ textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: content.benefits.heading }}></h2>
        <div className="mttp-benefits-grid">
          {content.benefits.items.map((b, i) => (
            <div key={i} className="mttp-benefit-item">
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: b.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', margin: '0 auto 1rem' }}>{b.icon}</div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--black)', marginBottom: '.5rem' }}>{b.title}</div>
              <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7 }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ENROLLMENT STEPS */}
      <section className="steps-dark">
        <div className="sec-label g" style={{ textAlign: 'center', marginBottom: '1rem' }}>{content.enrollment.label}</div>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '40px', fontWeight: 300, color: '#fff', textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: content.enrollment.heading }}></h2>
        <div className="steps-grid">
          {content.enrollment.steps.map((s, i) => (
            <div key={i} className="step-box">
              <div className="step-n" style={{ color: s.color }}>{s.n}</div>
              <div className="step-t">{s.t}</div>
              <div className="step-d" dangerouslySetInnerHTML={{ __html: s.d }}></div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {content.enrollment.buttons.map((b, i) => (
            <button key={i} className={b.type} style={b.style || {}}>{b.label}</button>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
