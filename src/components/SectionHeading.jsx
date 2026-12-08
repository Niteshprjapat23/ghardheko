export default function SectionHeading({ title, subtitle, align = 'center' }) {
  const center = align === 'center';
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      <h2 className="text-3xl font-extrabold md:text-4xl">{title}</h2>
      {subtitle && <p className={`mt-3 max-w-2xl text-slate-500 ${center ? 'mx-auto' : ''}`}>{subtitle}</p>}
      <div className={`mt-4 h-1 w-14 rounded bg-saff ${center ? 'mx-auto' : ''}`} />
    </div>
  );
}
