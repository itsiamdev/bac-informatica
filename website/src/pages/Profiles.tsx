import { profiles } from "../data/lectii/profiles";
import MainLayout from "../components/MainLayout";

export default function Profiles() {
  return (
    <MainLayout>
      <section className="hero hero-home">
        <div className="hero-copy">
          <p className="eyebrow">Profiluri</p>
          <h1>Alege profilul</h1>
          <p className="intro">
            Selectează profilul pentru a vedea materialele de pregătire corespunzătoare.
          </p>
        </div>
      </section>

      <section className="profile-grid" aria-label="Alege profilul">
        {profiles.map((profile) => (
          <a className="profile-card" href={profile.href} key={profile.name}>
            <div className="card-head">
              <span className="pill">Profil</span>
              <span className="card-count">{profile.topics.length} teme</span>
            </div>
            <h2>{profile.name}</h2>
            <p>{profile.description}</p>
            <div className="tag-row">
              {profile.highlights.map((highlight) => (
                <span className="tag" key={`${profile.name}-${highlight}`}>
                  {highlight}
                </span>
              ))}
            </div>
            <span className="card-link">Explorează materialele →</span>
          </a>
        ))}
      </section>
    </MainLayout>
  );
}
