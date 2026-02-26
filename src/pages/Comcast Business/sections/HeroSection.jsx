export default function HeroSection() {
  return (
    <section className="relative bg-cover bg-center h-[450px]"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1600')",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-white">
        <h1 className="text-sm tracking-wide">BUSINESS INTERNET</h1>
        <h2 className="mt-2 text-4xl md:text-5xl font-bold">
          Internet that works as hard as you
        </h2>
        <p className="mt-4 max-w-xl">
          Fast, reliable Business Internet with 24/7 support.
        </p>
        <a
          href="tel:18557442407"
          className="inline-block mt-6 px-6 py-3 rounded-full bg-red-700"
        >
          1-855 744 2407
        </a>
      </div>
    </section>
  );
}
