export default function Brand() {
  return (
    <a className="brand-wrap" href="#/">
      <svg className="logo" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M10 46 L10 30 Q10 18 22 18 L32 18 Q44 18 44 30 L44 46"/>
        <path d="M44 46 L54 46 L54 30 Q54 18 42 18"/>
        <circle cx="10" cy="46" r="2.6"/>
        <circle cx="54" cy="46" r="2.6"/>
      </svg>
      <div className="brand">A2Z Software Solutions</div>
    </a>
  );
}
