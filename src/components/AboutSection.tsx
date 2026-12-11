import { profile } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" tabIndex={-1} className="scroll-mt-nav border-t border-border" aria-labelledby="about-heading">
      <div className="mx-auto grid max-w-[1200px] gap-6 px-5 py-16 md:grid-cols-12 md:px-12 md:py-24">
        <h2 id="about-heading" className="font-heading text-3xl font-semibold md:col-span-4 md:text-[2.5rem]">
          About
        </h2>
        <div className="max-w-2xl space-y-4 text-base leading-relaxed text-secondary md:col-span-8 md:text-[17px]">
          <p>
            I study computer science at the {profile.university}, with minors in mathematics and statistics.
            I expect to graduate in {profile.graduation}.
          </p>
          <p>
            My regional science research earned first place in 2022 and third place in 2023 at the
            Youreka Research Awards. I also hold the AWS Cloud Practitioner certificate.
          </p>
        </div>
      </div>
    </section>
  );
}
