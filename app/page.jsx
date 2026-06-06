import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import contentData from '@/data/content.json';

import { isAdminSession } from "@/lib/auth/session";
import { loadVisualContent } from "@/lib/visual-data/loadContent";
import { EditModeProvider } from "@/components/visual-editor/EditModeContext";
import { EditorToolbar } from "@/components/visual-editor/EditorToolbar";
import { SecretAdminLockButton } from "@/components/dev-cms/SecretAdminLockButton";
import { EditableSection } from "@/components/visual-editor/EditableSection";
import { EditableText } from "@/components/visual-editor/EditableText";
import { EditableImage } from "@/components/visual-editor/EditableImage";

const content = contentData.home;

export const metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
};

export default async function Home() {
  const [isAdmin, vc] = await Promise.all([isAdminSession(), Promise.resolve(loadVisualContent())]);

  return (
    <EditModeProvider isEditMode={isAdmin} visualContent={vc}>
      {!isAdmin && <SecretAdminLockButton />}
      <EditorToolbar />
      <Navbar />

      {/* HERO */}
      <EditableSection sectionId="home.hero" label="Hero" className={styles.hero}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />

        <div className={styles.heroTxt}>
          <div className={styles.hEye}><EditableText path="home.hero.eyeBrow" fallback={content.hero.eyeBrow} /></div>

          <div className={styles.heroHeadline}>
            <h1 className={styles.heroH1}><EditableText path="home.hero.headline" fallback={content.hero.headline} isHtml={true} /></h1>

            <div className={styles.heroVisual}>
              <div className={styles.heroRing}>
                <EditableImage
                  path="home.hero.image"
                  fallback={content.hero.image}
                  alt={content.hero.imageAlt}
                  className={styles.heroImage}
                  width={300}
                  height={300}
                />
                <div className={`${styles.hfCard} ${styles.hfTop}`}>
                  <div className={styles.hfTag}><span className={styles.hfDot}/> <EditableText path="home.hero.badge1.tag" fallback={content.hero.badge1.tag} /></div>
                  <div className={styles.hfVal}><EditableText path="home.hero.badge1.value" fallback={content.hero.badge1.value} /></div>
                </div>
                <div className={`${styles.hfCard} ${styles.hfBot}`}>
                  <div className={styles.hfTag}><EditableText path="home.hero.badge2.tag" fallback={content.hero.badge2.tag} /></div>
                  <div className={styles.hfVal} style={{ fontSize: '22px', color: 'var(--orange)' }}><EditableText path="home.hero.badge2.value" fallback={content.hero.badge2.value} /></div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)' }}><EditableText path="home.hero.badge2.sub" fallback={content.hero.badge2.sub} /></div>
                </div>
              </div>
            </div>
          </div>

          <p className={styles.heroSub}>
            <EditableText path="home.hero.subtext" fallback={content.hero.subtext} />
          </p>
          <div className={styles.heroBtns}>
            {content.hero.buttons.map((btn, i) => (
              <Link key={i} href={btn.href} className={btn.type}>{btn.label}</Link>
            ))}
          </div>
          <div className={styles.heroMini}>
            {content.hero.miniContact.map((contact, i) => (
              <div key={i} className={styles.hmi}><label>{contact.label}</label><span>{contact.value}</span></div>
            ))}
          </div>
        </div>
      </EditableSection>

      <div className="grad-line gbar" />

      {/* STATS */}
      <div className={styles.statsBar}>
        {content.stats.map((s, i) => (
          <div key={i} className={styles.stat}>
            <div className={styles.statN}>{s.n}</div>
            <div className={styles.statL}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* 3 PILLARS */}
      <section className={`sec ${styles.pillarsSection}`}>
        <div style={{ textAlign: 'center' }}>
          <div className="sec-label r" style={{ display: 'inline-block' }}>{content.pillars.label}</div>
        </div>
        <h2 className="sec-h" style={{ textAlign: 'center', marginTop: '1rem' }} dangerouslySetInnerHTML={{ __html: content.pillars.heading }}>
        </h2>
        <div className={styles.pillars3}>
          {content.pillars.items.map((p, i) => (
            <Link key={i} href={p.link} className={styles.pillarCard} style={{ borderColor: p.color }}>
              <div className={styles.pillarIcon}>{p.icon}</div>
              <div className={styles.pillarName}>{p.name}</div>
              <p className={styles.pillarDesc}>{p.desc}</p>
              <div style={{ marginTop: '1.5rem' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: p.color, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {p.linkLabel}
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href={content.pillars.cta.href} className="btn-outline">{content.pillars.cta.label}</Link>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className={`sec ${styles.aboutTeaser}`}>
        <div>
          <div className="sec-label o">{content.aboutTeaser.label}</div>
          <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.aboutTeaser.heading }}></h2>
          <p className="sec-body" style={{ marginBottom: '1.5rem' }}>
            {content.aboutTeaser.body}
          </p>
          <Link href={content.aboutTeaser.cta.href} className="btn-outline">{content.aboutTeaser.cta.label}</Link>
        </div>
        <div className={styles.quoteBox}>
          <div className={styles.quoteText}>
            {content.aboutTeaser.quote}
          </div>
          <div className={styles.quoteAuthor}>{content.aboutTeaser.quoteAuthor}</div>
          <div className={styles.quoteTags}>
            {content.aboutTeaser.tags.map((tag, i) => (
              <span key={i} className={`qtag ${tag.colorClass}`}>{tag.text}</span>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className={styles.testiDark}>
        <div className="sec-label r" style={{ textAlign: 'center', marginBottom: '1rem' }}>{content.testimonial.label}</div>
        <p className={styles.testiQ}>
          {content.testimonial.quote}
        </p>
        <div className={styles.testiA}>{content.testimonial.author}</div>
        <div style={{ marginTop: '2rem' }}>
          <Link href={content.testimonial.cta.href} className="btn-gold">{content.testimonial.cta.label}</Link>
        </div>
      </section>

      {/* BRANDS */}
      <div className={styles.brands}>
        <div className={styles.brandsLbl}>{content.brands.label}</div>
        <div className={styles.brandsFlex}>
          {content.brands.items.map((b, i) => (
            <span key={i} className={styles.bchip}>{b}</span>
          ))}
        </div>
      </div>

      <Footer />
    </EditModeProvider>
  );
}
