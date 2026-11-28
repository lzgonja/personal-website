import type { Metadata } from "next";

import { AdventureScrapbook } from "@/components/beyond-code/adventure-scrapbook";
import { PhotoAlbum } from "@/components/beyond-code/photo-album";
import { TravelMap } from "@/components/beyond-code/travel-map";
import { leadershipExperiences, outdoorMemories } from "@/data/beyond-code";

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
            <h1>Life beyond <em>the screen.</em></h1>
            <p className="beyond-lead">
              The less linear part of my portfolio: a field journal for the people, places,
              events, and adventures that happen away from a screen.
            </p>
          </div>

          <div className="hero-photo-stack" aria-label="Future personal photographs" role="group">
            <figure className="hero-journal-photo hero-photo-main">
              <div role="img" aria-label="Landscape photograph placeholder">
                <span>HERO PHOTOGRAPH</span>
              </div>
              <figcaption>A favourite view · caption to come</figcaption>
            </figure>
            <figure className="hero-journal-photo hero-photo-small">
              <div role="img" aria-label="Snapshot placeholder">
                <span>SNAPSHOT</span>
              </div>
              <figcaption>A good detour</figcaption>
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
            <p><em>Because saying yes is kind of my thing.</em></p>
          </div>
          <AdventureScrapbook photos={outdoorMemories} />
        </div>
      </section>

      <section className="beyond-section travel-section" aria-labelledby="travel-title">
        <div className="beyond-shell">
          <div className="travel-introduction">
            <div>
              <h2 id="travel-title">A little collection of everywhere my curiosity has taken me.</h2>
            </div>
          </div>
          <TravelMap />
        </div>
      </section>
    </div>
  );
}
