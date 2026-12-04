// Copyright notice from the repository's LICENSE (MIT).
const COPYRIGHT = "Copyright © 2026 Sumeru Gowda. MIT License.";

export default function Footer({ lines }) {
  return (
    <footer className="foot">
      <div className="wrap">
        {lines.filter(Boolean).map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        <p className="copyright">{COPYRIGHT}</p>
      </div>
    </footer>
  );
}
