export default function PageHero({ label, title, subtitle }) {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="ph-label">{label}</div>
          <h1 dangerouslySetInnerHTML={{ __html: title }} />
          <p className="page-hero-sub">{subtitle}</p>
        </div>
      </div>
      <div className="grad-line gbar" />
    </>
  );
}
