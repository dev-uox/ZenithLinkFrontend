export default function SectionHeading({ eyebrow, title, sub }) {
  return (
    <div className="text-center py-10">
      {eyebrow && (
        <p className="text-xs tracking-widest font-semibold text-gray-500 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-1 text-2xl md:text-5xl font-semibold">{title}</h2>
      {sub && <p className="mt-2 text-gray-600">{sub}</p>}
    </div>
  );
}
