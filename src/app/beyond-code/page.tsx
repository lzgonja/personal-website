import type { Metadata } from "next";
import Image from "next/image";

import { AdventureScrapbook } from "@/components/beyond-code/adventure-scrapbook";
import { PhotoAlbum } from "@/components/beyond-code/photo-album";
import { TravelMap } from "@/components/beyond-code/travel-map";
import { leadershipExperiences, outdoorMemories } from "@/data/beyond-code";
import { withBasePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "Beyond Code",
  description: "Leadership, outdoor adventures, and travel memories from Lana Zgonjanin's life beyond technology.",
};

export default function BeyondCodePage() {
  return (
    <div>
      <header className="beyond-hero">
        <div className="beyond-shell beyond-hero-grid">
          <div className="beyond-hero-copy">
            <h1>Life beyond <em>the screen</em></h1>
            <p className="beyond-lead">
              What can&apos;t be captured in a GitHub contribution graph.
            </p>
          </div>

          <div className="hero-photo-stack" aria-label="Personal photographs" role="group">
            <figure className="hero-journal-photo hero-photo-main">
              <div>
                <Image
                  src={withBasePath("/images/beyond-code/hero/budapest.jpg")}
                  alt="Lana in front of the Hungarian Parliament Building at night"
                  fill
                  priority
                  sizes="(max-width: 759px) 78vw, 510px"
                />
              </div>
            </figure>
            <figure className="hero-journal-photo hero-photo-small">
              <div>
                <Image
                  src={withBasePath("/images/beyond-code/hero/ski-snapshot.jpg")}
                  alt="Lana skiing in the mountains"
                  fill
                  sizes="(max-width: 759px) 42vw, 240px"
                />
              </div>
            </figure>
          </div>
        </div>
      </header>

      <section className="beyond-section leadership-section" aria-label="Leadership and community">
        <div className="beyond-shell">
          <div className="leadership-experiences">
            {leadershipExperiences.map((experience) => (
              <article className="leadership-experience" key={experience.title}>
                <div className="leadership-story">
                  <p className="experience-role">{experience.role}</p>
                  <h3>{experience.title}</h3>
                </div>
                <PhotoAlbum photos={experience.photos} title={experience.title} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="beyond-section outdoor-section" aria-labelledby="outdoor-title">
        <div className="beyond-shell">
          <div className="outdoor-heading">
            <h2 id="outdoor-title">Somewhere, doing something.</h2>
          </div>
          <AdventureScrapbook photos={outdoorMemories} />
        </div>
      </section>

      <section className="beyond-section travel-section" aria-labelledby="travel-title">
        <div className="beyond-shell">
          <div className="travel-introduction">
            <div>
              <h2 id="travel-title">The world (as I&apos;ve seen it)</h2>
            </div>
          </div>
          <TravelMap />
        </div>
      </section>
    </div>
  );
}
