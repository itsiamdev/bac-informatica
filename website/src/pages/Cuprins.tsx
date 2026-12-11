import { profiles } from "../data/lectii/profiles";
import MainLayout from "../components/MainLayout";

export default function Cuprins() {
  return (
    <MainLayout>
      <section className="project-hero cuprins-hero">
        <p className="eyebrow">Materiale de studiu</p>
        <h1>Cuprins</h1>
        <p className="project-hero-intro">
          Răsfoiește capitolele și lecțiile disponibile pentru fiecare profil de
          Bacalaureat.
        </p>
      </section>

      <div className="cuprins-profiles">
        {profiles.map((profile) => (
          <section
            className="cuprins-profile"
            aria-labelledby={`cuprins-${profile.href.slice(1)}`}
            key={profile.href}
          >
            <div className="section-header cuprins-profile-header">
              <div>
                <p className="eyebrow">
                  {profile.chapters?.length ?? 0} capitole
                </p>
                <h2 id={`cuprins-${profile.href.slice(1)}`}>{profile.name}</h2>
                <p className="cuprins-description">{profile.description}</p>
              </div>
              <a className="secondary-button small" href={profile.href}>
                Pagina profilului
              </a>
            </div>

            <div className="curriculum-grid">
              {profile.chapters?.map((chapter) => (
                <article className="curriculum-card" key={chapter.id}>
                  <h3>{chapter.title}</h3>
                  <p className="cuprins-chapter-description">
                    {chapter.description}
                  </p>
                  <ul>
                    {chapter.lessons.map((lesson) => (
                      <li key={lesson.id}>{lesson.title}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </MainLayout>
  );
}
