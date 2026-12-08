import MainLayout from "../components/MainLayout";

export default function Developer() {
  return (
    <MainLayout>
      <section className="hero hero-home">
        <div className="hero-copy">
          <p className="eyebrow">Despre proiect</p>
          <h1>Dezvoltatorul</h1>
          <p className="intro">
            Pagina de prezentare a persoanei din spatele proiectului BAC Informatică.
          </p>
        </div>
      </section>

      <article className="developer-profile">
        <div className="developer-avatar" aria-hidden="true">
          <span>D</span>
        </div>
        <div className="developer-profile-content">
          <p className="eyebrow">Profil</p>
          <h2>Detalii despre dezvoltator</h2>
          <p className="developer-description">
            Numele, descrierea, competențele și linkurile de profil vor fi adăugate
            aici după ce sunt furnizate informațiile dorite.
          </p>
          <a
            className="secondary-button small developer-github-link"
            href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii"
            target="_blank"
            rel="noreferrer"
          >
            Vezi proiectul pe GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </MainLayout>
  );
}
