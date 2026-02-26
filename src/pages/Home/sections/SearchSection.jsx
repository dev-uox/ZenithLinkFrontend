import ZipSearch from "../components/ZipSearch";

export default function SearchSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-3">
          Find Internet Providers Near You
        </h2>
        <p className="text-gray-600 mb-6">
          Enter any 5-digit ZIP code
        </p>
        <ZipSearch />
      </div>
    </section>
  );
}
