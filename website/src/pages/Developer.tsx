import MainLayout from "../components/MainLayout";

export default function Developer() {
  return (
    <MainLayout>
      <section className="hero hero-home">
        <div className="hero-copy">
          <p className="eyebrow">Despre proiect</p>
          <h1>Dezvoltatorul</h1>
          <p className="intro">
            Profilul va fi completat cu detaliile de prezentare ale dezvoltatorului.
          </p>
        </div>
      </section>

      <article className="developer-profile">
        <div className="developer-avatar" aria-hidden="true">
          <span>D</span>
        </div>
        <div className="developer-profile-content">
          <p className="eyebrow">BAC Informatică</p>
          <h2>Profil în curs de completare</h2>
          <p className="developer-description">
            Numele, descrierea, competențele și linkurile vor apărea aici după ce
            sunt furnizate detaliile dorite.
          </p>
        </div>
      </article>
    </MainLayout>
  );
}
