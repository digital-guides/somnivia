export function BrandName({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-name ${className}`.trim()} aria-label="Somnivia™">
      <span className="brand-name__dark">Somni</span>
      <span className="brand-name__gold">via</span>
      <sup className="brand-name__mark">™</sup>
    </span>
  );
}
