import SolutionRow from "../components/SolutionRow";
import { SOLUTIONS } from "../data/solutions";

export default function SolutionsSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {SOLUTIONS.map((s, i) => (
          <SolutionRow key={s.title} s={s} index={i} />
        ))}
      </div>
    </section>
  );
}
