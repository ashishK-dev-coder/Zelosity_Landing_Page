'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './contact.module.css';

const faqs = [
  { q: 'Do I need prior yoga experience to join?', a: 'No, most of our classes welcome complete beginners. Our instructors guide you through modifications suited to your ability. Certain advanced classes like Ashtanga do recommend prior experience.' },
  { q: 'How do I enroll in the Meditation Teacher Training Program?', a: 'Contact us via Instagram (@apurvaa_yoga_) or phone (+91 98112 91012), submit your first installment payment and you\'re enrolled. You will receive all course materials before the first weekend session.' },
  { q: 'Do you offer online classes?', a: 'Yes! We offer online virtual classes and corporate sessions. Apurva has delivered 200+ online sessions for international brands and regularly teaches for Sangha Yoga in San Francisco, California.' },
  { q: 'What individual healing sessions are available?', a: 'We offer one-on-one sessions in Reiki Healing, Hypnotherapy, NLP Coaching, Past Life Regression, Inner Child Healing and Art & Movement Therapy. Contact us to discuss which modality best suits your needs.' },
  { q: 'Is Zelosity affiliated with Yoga Alliance?', a: 'Yes. Apurva is E-RYT500, RPYT and YACEP (Continuing Education Provider) registered with Yoga Alliance International. All teacher training programs are Yoga Alliance certified.' },
  { q: 'Do you offer corporate yoga programs?', a: 'Absolutely. We have extensive corporate experience with brands like Reebok, Adobe, Ernst & Young, Reliance, Walmart, Myntra and more. We customise programs for your team\'s needs — on-site or online.' },
];

const services = [
  'Regular Yoga Classes', 'Meditation Teacher Training Program',
  'Yoga Teacher Training (YTT 200/500)', 'Prenatal Yoga',
  'Reiki / Energy Healing', 'Hypnotherapy & NLP Coaching',
  'Past Life Regression (PLR)', 'Inner Child Healing',
  'Art & Movement Therapy', 'Corporate Yoga Program',
];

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
        label="Get in Touch"
        title={`Visit <em class="gtext">Zelosity</em>`}
        subtitle="Step into a sanctuary of healing and growth. We'd love to welcome you at our studio or connect online."
      />

      {/* CONTACT 2-COL */}
      <section className={`sec ${styles.contact2col}`}>
        <div>
          <div className="sec-label p">Contact Information</div>
          <h2 className="sec-h">Let's <em>Connect</em></h2>
          <p className={styles.cBody}>
            Whether you want to join a class, enquire about a program, book a healing session, or bring Zelosity to your organisation — we're here for you.
          </p>
          <div className={styles.cRows}>
            <div className={styles.cRow}>
              <div className={`${styles.cIco} ${styles.o}`}>📍</div>
              <div className={styles.cInfo}>
                <strong>Studio Address</strong>
                <span>Shop No. 23, 1st Floor, DDA Market<br />KU Block, Pitampura, Delhi – 110034</span>
              </div>
            </div>
            <div className={styles.cRow}>
              <div className={`${styles.cIco} ${styles.r}`}>📞</div>
              <div className={styles.cInfo}>
                <strong>Phone / WhatsApp</strong>
                <span>+91 99531 73966<br />+91 98112 91012</span>
              </div>
            </div>
            <div className={styles.cRow}>
              <div className={`${styles.cIco} ${styles.p}`}>📸</div>
              <div className={styles.cInfo}>
                <strong>Instagram</strong>
                <span>@apurvaa_yoga_</span>
              </div>
            </div>
            <div className={styles.cRow}>
              <div className={`${styles.cIco} ${styles.g}`}>🌐</div>
              <div className={styles.cInfo}>
                <strong>Website</strong>
                <span>zelosity.in</span>
              </div>
            </div>
          </div>
          <div className={styles.cSocial}>
            <a className={`${styles.cSoc} ${styles.ig}`} href="https://instagram.com/apurvaa_yoga_" target="_blank" rel="noreferrer">📸 Instagram</a>
            <a className={`${styles.cSoc} ${styles.wa}`} href="https://wa.me/919953173966" target="_blank" rel="noreferrer">💬 WhatsApp</a>
          </div>
        </div>

        {/* FORM */}
        <div id="book-session" style={{ scrollMarginTop: '80px' }}>
          <div className={styles.formH}>Send an Enquiry</div>
          {submitted ? (
            <div className={styles.successBox}>
              <div className={styles.successIcon}>✅</div>
              <h3 className={styles.successTitle}>Enquiry Sent!</h3>
              <p className={styles.successDesc}>Thank you! We'll get back to you within 24 hours. You can also reach us directly on WhatsApp at +91 99531 73966.</p>
              <button className="btn-gold" onClick={() => setSubmitted(false)}>Send Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className={styles.fg2}>
                <div className={styles.fg}>
                  <label className={styles.fgLabel}>Full Name</label>
                  <input type="text" placeholder="Your name" className={styles.fgInput} required value={formState.name} onChange={e => setFormState({ ...formState, name: e.target.value })} />
                </div>
                <div className={styles.fg}>
                  <label className={styles.fgLabel}>Phone</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" className={styles.fgInput} value={formState.phone} onChange={e => setFormState({ ...formState, phone: e.target.value })} />
                </div>
              </div>
              <div className={styles.fg}>
                <label className={styles.fgLabel}>Email Address</label>
                <input type="email" placeholder="your@email.com" className={styles.fgInput} required value={formState.email} onChange={e => setFormState({ ...formState, email: e.target.value })} />
              </div>
              <div className={styles.fg}>
                <label className={styles.fgLabel}>I'm Interested In</label>
                <select className={styles.fgInput} value={formState.service} onChange={e => setFormState({ ...formState, service: e.target.value })}>
                  <option value="">Select a service...</option>
                  {services.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className={styles.fg}>
                <label className={styles.fgLabel}>Message</label>
                <textarea rows="4" placeholder="Tell us about yourself and what you're looking for..." className={styles.fgInput} value={formState.message} onChange={e => setFormState({ ...formState, message: e.target.value })} />
              </div>
              <button type="submit" className="btn-fire" style={{ width: '100%', padding: '16px', fontSize: '12px' }}>
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </section>

      {/* MAP */}
      <section className="sec" style={{ background: 'var(--warm)', paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div className="sec-label o">Location</div>
        <h2 className="sec-h">Find Us in <em>Pitampura, Delhi</em></h2>
        <div className={styles.mapBox}>
          <div className={styles.mapInner}>
            <div className={styles.mapPin}>📍</div>
            <div className={styles.mapAddr}>Shop No. 23, 1st Floor, DDA Market</div>
            <div className={styles.mapCity}>KU Block, Pitampura, New Delhi – 110034</div>
            <a href="https://maps.google.com?q=Pitampura+DDA+Market+KU+Block+Delhi" target="_blank" rel="noreferrer" className="btn-gold">
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label r">FAQ</div>
        <h2 className="sec-h">Frequently Asked <em>Questions</em></h2>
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
