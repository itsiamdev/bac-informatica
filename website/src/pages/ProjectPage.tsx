import MainLayout from "../components/MainLayout";

export default function ProjectPage() {
  return (
    <MainLayout>
      <section className="project-hero">
        <p className="eyebrow">Despre proiect</p>
        <h1>BAC Informatică</h1>
        <p className="project-hero-intro">
          Un proiect educațional construit pentru a face pregătirea la
          informatică mai clară, mai organizată și mai ușor de parcurs.
        </p>
        <div className="project-hero-actions">
          <a
            className="primary-button"
            href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii"
            target="_blank"
            rel="noreferrer"
          >
            Vezi pe GitHub <span aria-hidden="true">↗</span>
          </a>
          <a className="secondary-button" href="/profiles">
            Explorează profilurile
          </a>
        </div>
      </section>

      <section className="project-story" aria-labelledby="project-story-title">
        <div className="project-story-copy">
          <p className="eyebrow">Ideea din spate</p>
          <h2 id="project-story-title">Mai puțină împrăștiere. Mai multă progresie.</h2>
          <p>
            BAC Informatică organizează teoria, algoritmii, exemplele C++,
            exercițiile și planurile de studiu într-o singură experiență web
            structurată pe cele două profile de Bacalaureat.
          </p>
          <p>
            Proiectul urmărește să transforme informația tehnică într-un parcurs
            ușor de urmat, fără să înlocuiască programa oficială sau să
            prezinte materialele incompletate ca surse definitive.
          </p>
        </div>

        <div className="project-mission-card">
          <p className="eyebrow">Misiunea</p>
          <p>
            Să ajutăm elevii să înțeleagă conceptele, să recapituleze în ritmul
            lor și să practice probleme verificabile.
          </p>
        </div>
      </section>

      <section className="project-section" aria-labelledby="project-capabilities-title">
        <div className="section-header">
          <div>
            <p className="eyebrow">Ce oferă platforma</p>
            <h2 id="project-capabilities-title">Un sistem complet de recapitulare</h2>
          </div>
        </div>

        <div className="project-feature-grid">
          <article className="project-feature-card">
            <span className="project-feature-number">01</span>
            <h3>Conținut pe profiluri</h3>
            <p>
              Materiale separate pentru Mate-Info și Științe ale naturii,
              organizate după capitole și teme.
            </p>
          </article>
          <article className="project-feature-card">
            <span className="project-feature-number">02</span>
            <h3>Algoritmi și C++</h3>
            <p>
              Exemple practice, explicații și exerciții pentru algoritmi,
              structurarea datelor și rezolvarea problemelor.
            </p>
          </article>
          <article className="project-feature-card">
            <span className="project-feature-number">03</span>
            <h3>Studii și progres</h3>
            <p>
              Tematici, planuri orientative și instrumente pentru urmărirea
              recapitulării personale.
            </p>
          </article>
          <article className="project-feature-card">
            <span className="project-feature-number">04</span>
            <h3>Acces oriunde</h3>
            <p>
              Interfață responsive și opțiune de instalare PWA în browserele
              compatibile.
            </p>
          </article>
        </div>
      </section>

      <section className="project-section" aria-labelledby="project-stack-title">
        <div className="section-header">
          <div>
            <p className="eyebrow">Tehnologie</p>
            <h2 id="project-stack-title">Construit cu un stack modern</h2>
          </div>
        </div>

        <div className="project-stack-grid">
          <article>
            <h3>Frontend</h3>
            <div className="tag-row">
              <span className="tag">React</span>
              <span className="tag">TypeScript</span>
              <span className="tag">Vite</span>
            </div>
          </article>
          <article>
            <h3>Conținut</h3>
            <div className="tag-row">
              <span className="tag">Markdown</span>
              <span className="tag">C++</span>
              <span className="tag">Pseudocod</span>
            </div>
          </article>
          <article>
            <h3>Experiență</h3>
            <div className="tag-row">
              <span className="tag">Responsive UI</span>
              <span className="tag">PWA</span>
              <span className="tag">Design accesibil</span>
            </div>
          </article>
        </div>
      </section>

      <section className="project-status" aria-labelledby="project-status-title">
        <p className="eyebrow">Stadiul proiectului</p>
        <h2 id="project-status-title">O platformă în dezvoltare continuă</h2>
        <p>
          Următorul obiectiv este completarea și verificarea tuturor materialelor,
          adăugarea unor exemple C++ testate, noi seturi de exerciții și simulări,
          urmate de publicarea versiunii finale.
        </p>
        <a
          className="secondary-button"
          href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii/issues"
          target="_blank"
          rel="noreferrer"
        >
          Contribuie sau propune o idee <span aria-hidden="true">↗</span>
        </a>
      </section>
    </MainLayout>
  );
}
