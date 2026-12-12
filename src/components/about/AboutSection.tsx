import profileImage from "@/assets/profile.png";
import { awards, profile } from "@/data/portfolio";
import { GithubContributions } from "@/components/about/GithubContributions";
import { MusicBox } from "@/components/about/MusicBox";

export function AboutSection() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="border-t border-border">
      <div className="px-5 py-16 sm:px-8 lg:px-[clamp(2rem,4vw,3.5rem)] lg:py-24">
        <div className="grid max-w-[72rem] gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div>
            <h2 id="about-heading" className="font-heading text-[2rem] text-foreground lg:text-[2.5rem]">
              About
            </h2>
            <div className="mt-6 max-w-[38rem] space-y-4 text-[17px] leading-relaxed text-foreground">
              <p>
                I study computer science at the {profile.university}, with minors in mathematics and statistics, and
                expect to graduate in {profile.graduation}.
              </p>
              <p>
                I am an AI engineer intern at Seagulls Labs, working on OpenStage. Before that I interned at Applied
                Optimal, Inclusifai and PashMotors, mostly on full-stack product work.
              </p>
              <p>
                My regional science research placed first in 2022 and third in 2023 at the Youreka Research Awards. I
                hold the AWS Cloud Practitioner certificate. {profile.availability}
              </p>
            </div>
          </div>

          <div>
            <img
              src={profileImage.src}
              alt={`Portrait of ${profile.name}`}
              width={96}
              height={96}
              className="h-24 w-24 rounded-full border border-border object-cover"
            />
            <dl className="mt-6 divide-y divide-border border-y border-border text-[15px]">
              <div className="py-3">
                <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-secondary">Education</dt>
                <dd className="mt-1 text-foreground">
                  {profile.university}, {profile.degree}, expected {profile.graduation}
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-secondary">Recognition</dt>
                {awards.map((award) => (
                  <dd key={award.id} className="mt-1 text-foreground">
                    {award.title}, {award.issuer}
                  </dd>
                ))}
              </div>
              <div className="py-3">
                <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-secondary">Based in</dt>
                <dd className="mt-1 text-foreground">
                  {profile.location}. {profile.citizenship}.
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 grid max-w-[72rem] gap-12 border-t border-border pt-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="min-w-0">
            <GithubContributions />
          </div>
          <MusicBox />
        </div>
      </div>
    </section>
  );
}
