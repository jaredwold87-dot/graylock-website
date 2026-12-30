import { ScrollReveal } from "@/components/ui/ScrollReveal";

const problems = [
  {
    title: "It Does Not Reflect Your Expertise",
    desc: "An outdated or generic site can make the quality of your business harder to recognize.",
  },
  {
    title: "Your Message Is Not Clear Enough",
    desc: "If a visitor cannot quickly understand what you do and who you help, they move on.",
  },
  {
    title: "The Next Step Is Not Clear",
    desc: "When proof, service information, and calls to action are disconnected, good prospects leave without reaching out.",
  },
];

export function ProblemSection() {
  return (
    <section id="website-problems" className="bg-[#FFFFFF] py-14 md:py-16 px-6 md:px-12 border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="max-w-[680px] mb-8 md:mb-10">
            <p className="text-[#B23E16] font-sans font-bold uppercase tracking-[0.2em] text-sm mb-4">The Problem With Most Service Business Websites</p>
            <h2 className="text-3xl md:text-5xl font-display text-[#1a202c] mb-4">
              A Professional Website Has to Do More Than Look Professional.
            </h2>
            <p className="text-[#1a202c]/70 text-lg font-sans leading-relaxed">
              Before a prospect calls, they are already deciding whether your business feels credible, relevant, and easy to choose.
            </p>
          </div>

          <ol className="grid grid-cols-1 lg:grid-cols-3">
            {problems.map((problem, i) => (
              <li key={problem.title} className="py-7 lg:py-0 lg:pt-8 lg:px-8 lg:first:pl-0 lg:last:pr-0 last:pb-0">
                <span aria-hidden="true" className="block font-display font-bold text-3xl leading-none text-[#E85D26] mb-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl leading-tight text-[#18191B] mb-2">{problem.title}</h3>
                <p className="font-sans text-base leading-relaxed text-[#5C5E62]">{problem.desc}</p>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  );
}
