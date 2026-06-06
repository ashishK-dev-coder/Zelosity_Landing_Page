'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './contact.module.css';
import contentData from '@/data/content.json';

const content = contentData.contact;
const faqs = content.faqs;
const services = content.services;

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);
  const [formState, setFormState] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <PageHero
        label={content.hero.label}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
      />

      {/* CONTACT 2-COL */}
      <section className={`sec ${styles.contact2col}`}>
        <div>
          <div className="sec-label p">{content.contactInfo.label}</div>
          <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.contactInfo.heading }}></h2>
          <p className={styles.cBody}>
            {content.contactInfo.body}
          </p>
          <div className={styles.cRows}>
            {content.contactInfo.rows.map((r, i) => (
              <div key={i} className={styles.cRow}>
                <div className={`${styles.cIco} ${styles[r.colorClass]}`}>{r.icon}</div>
                <div className={styles.cInfo}>
                  <strong>{r.label}</strong>
                  <span dangerouslySetInnerHTML={{ __html: r.val }}></span>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.cSocial}>
            {content.contactInfo.social.map((s, i) => (
              <a key={i} className={`${styles.cSoc} ${styles[s.colorClass]}`} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>
        </div>

        {/* FORM */}
        <div id="book-session" style={{ scrollMarginTop: '80px' }}>
          <div className={styles.formH}>{content.form.heading}</div>
          {submitted ? (
            <div className={styles.successBox}>
              <div className={styles.successIcon}>✅</div>
              <h3 className={styles.successTitle}>{content.form.success.title}</h3>
              <p className={styles.successDesc}>{content.form.success.desc}</p>
              <button className="btn-gold" onClick={() => setSubmitted(false)}>{content.form.success.btn}</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className={styles.fg2}>
                <div className={styles.fg}>
                  <label className={styles.fgLabel}>{content.form.fields.nameLabel}</label>
                  <input type="text" placeholder={content.form.fields.namePlaceholder} className={styles.fgInput} required value={formState.name} onChange={e => setFormState({ ...formState, name: e.target.value })} />
                </div>
                <div className={styles.fg}>
                  <label className={styles.fgLabel}>{content.form.fields.phoneLabel}</label>
                  <input type="tel" placeholder={content.form.fields.phonePlaceholder} className={styles.fgInput} value={formState.phone} onChange={e => setFormState({ ...formState, phone: e.target.value })} />
                </div>
              </div>
              <div className={styles.fg}>
                <label className={styles.fgLabel}>{content.form.fields.emailLabel}</label>
                <input type="email" placeholder={content.form.fields.emailPlaceholder} className={styles.fgInput} required value={formState.email} onChange={e => setFormState({ ...formState, email: e.target.value })} />
              </div>
              <div className={styles.fg}>
                <label className={styles.fgLabel}>{content.form.fields.serviceLabel}</label>
                <select className={styles.fgInput} value={formState.service} onChange={e => setFormState({ ...formState, service: e.target.value })}>
                  <option value="">{content.form.fields.servicePlaceholder}</option>
                  {services.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className={styles.fg}>
                <label className={styles.fgLabel}>{content.form.fields.messageLabel}</label>
                <textarea rows="4" placeholder={content.form.fields.messagePlaceholder} className={styles.fgInput} value={formState.message} onChange={e => setFormState({ ...formState, message: e.target.value })} />
              </div>
              <button type="submit" className="btn-fire" style={{ width: '100%', padding: '16px', fontSize: '12px' }}>
                {content.form.submitBtn}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* MAP */}
      <section className="sec" style={{ background: 'var(--warm)', paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div className="sec-label o">{content.location.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.location.heading }}></h2>
        <div className={styles.mapBox}>
          <div className={styles.mapInner}>
            <div className={styles.mapPin}>📍</div>
            <div className={styles.mapAddr}>{content.location.addr1}</div>
            <div className={styles.mapCity}>{content.location.addr2}</div>
            <a href={content.location.href} target="_blank" rel="noreferrer" className="btn-gold">
              {content.location.btn}
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label r">{content.faqSection.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.faqSection.heading }}></h2>
        <div className={styles.faqList}>
          {faqs.map((f, i) => (
            <div key={i} className={`${styles.faqItem} ${openFaq === i ? styles.faqOpen : ''}`}>
              <div className={styles.faqQ} onClick={() => toggleFaq(i)}>
                {f.q}
                <span className={styles.faqIcon}>{openFaq === i ? '×' : '+'}</span>
              </div>
              <div className={`${styles.faqA} ${openFaq === i ? styles.faqAOpen : ''}`}>
                <div className={styles.faqAInner}>{f.a}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
