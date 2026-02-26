export default function DealCard({ d }) {
  return (
    <article className="rounded-2xl overflow-hidden bg-[#F5FAFF] border border-gray-200 shadow-sm hover:shadow-md transition">
      {/* Image */}
      <img
        src={d.img}
        alt={d.title}
        className="h-44 w-full object-cover"
        loading="lazy"
        decoding="async"
      />

      {/* Content */}
      <div className="p-5">
        {d.kicker && (
          <p className="text-[12px] font-semibold text-gray-600 uppercase tracking-wide">
            {d.kicker}
          </p>
        )}

        <h3 className="mt-1 font-extrabold text-xl text-gray-900">
          {d.title}
        </h3>

        {d.copy && (
          <p className="mt-2 text-gray-700 text-sm">
            {d.copy}
          </p>
        )}

        {(d.legal || d.legalLinkText) && (
          <p className="mt-3 text-[12px] leading-5 text-gray-600">
            {d.legal}{" "}
            {d.legalLinkText && (
              <a
                href={d.legalLinkHref || "#"}
                className="font-semibold underline hover:text-red-700"
              >
                {d.legalLinkText}
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  );
}
