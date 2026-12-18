// The "01 —— LABEL" heading used at the top of every section
export default function SectionHeader({ number, label, title, subtitle }) {
  return (
    <div className="section-header reveal">
      <p className="eyebrow">
        <span className="eyebrow-num">{number}</span>
        <span className="eyebrow-line" />
        {label}
      </p>
      <h2>{title}</h2>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}
