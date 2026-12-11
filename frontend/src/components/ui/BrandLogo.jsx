// The Mudabbir logo, exactly as in the navbar: public/brand/mudabbir-logo.png
// (385 x 200, white background). On dark backgrounds pass `plate` to sit it on
// a white rounded card so its white background reads as intentional.
// Size it with a height class, e.g. className="h-16".
export default function BrandLogo({ className = "h-16", plate = false, alt = "Mudabbir" }) {
  const img = <img src="/brand/mudabbir-logo.png" alt={alt} width="385" height="200" className={`w-auto ${plate ? "" : className}`} />;
  if (!plate) return img;
  return (
    <span className={`inline-flex rounded-2xl bg-surface px-3 py-2 shadow-lg shadow-black/20 ring-1 ring-gold-accent/40 ${className}`}>
      <img src="/brand/mudabbir-logo.png" alt={alt} width="385" height="200" className="h-full w-auto" />
    </span>
  );
}
