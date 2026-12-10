import MainLayout from "../components/MainLayout";

const contributionTypes = [
  {
    number: "01",
    title: "Conținut educațional",
    description:
      "Explicații, definiții, lecții noi, exemple C++, rezolvări și simulări pentru profilurile Mate-Info și Științe ale naturii.",
  },
  {
    number: "02",
    title: "Corectări și verificări",
    description:
      "Identifică erori de redactare, formulări ambigue, soluții incorecte sau cazuri-limită neacoperite.",
  },
  {
    number: "03",
    title: "Interfață și accesibilitate",
    description:
      "Îmbunătățește navigarea, afișarea pe mobil, contrastul, structura semantică și experiența de utilizare.",
  },
  {
    number: "04",
    title: "Rapoarte și sugestii",
    description:
      "Propune funcționalități noi sau semnalează probleme astfel încât să existe un context clar pentru echipă.",
  },
];

const contributionSteps = [
  {
    number: "1",
    title: "Citește ghidul",
    description:
      "Verifică structura proiectului, licența și regulile existente pentru conținut și cod.",
  },
  {
    number: "2",
    title: "Verifică lucrul existent",
    description:
      "Caută o problemă sau o solicitare similară pentru a evita duplicarea unui răspuns sau a unei schimbări.",
  },
  {
    number: "3",
    title: "Propune modificarea",
    description:
      "Deschide o issue pentru idei mari sau creează direct o ramură pentru o corectură clară și izolată.",
  },
  {
    number: "4",
    title: "Testează și trimite",
    description:
      "Verifică conținutul și, pentru modificări web, rulează build-ul înainte de a deschide pull request-ul.",
  },
];

const qualityRules = [
  "Păstrează denumirile, organizarea și limbajul existent.",
  "Respectă programa și diferențele dintre profile.",
  "Verifică exemplele C++ cu intrări și ieșiri relevante.",
  "Explică soluția pas cu pas și acoperă cazurile-limită.",
  "Nu include date personale sau materiale protejate fără permisiune.",
];

export default function Contribute() {
  return (
    <MainLayout>
      <section className="contribute-hero">
        <p className="eyebrow">Contribuie la proiect</p>
        <h1>Ajută la construirea unei pregătiri mai bune.</h1>
        <p className="contribute-hero-intro">
          BAC Informatică crește prin idei, corecții și contribuții verificabile.
          Poți ajuta chiar dacă ai timp pentru o singură eroare sau pentru un capitol întreg.
        </p>
        <p className="contribute-open-source">
          Proiectul este <strong>open source</strong>. Codul, conținutul și evoluția
          platformei sunt publice pe GitHub, iar contribuțiile sunt binevenite.
        </p>
        <div className="contribute-hero-actions">
          <a
            className="primary-button"
            href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii/issues/new/choose"
            target="_blank"
            rel="noreferrer"
          >
            Deschide o sugestie <span aria-hidden="true">↗</span>
          </a>
          <a
            className="secondary-button"
            href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii"
            target="_blank"
            rel="noreferrer"
          >
            Vezi repository-ul <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="contribute-section" aria-labelledby="contribute-types-title">
        <div className="section-header">
          <div>
            <p className="eyebrow">Cum poți ajuta</p>
            <h2 id="contribute-types-title">Există mai multe feluri de a contribui</h2>
          </div>
        </div>

        <div className="contribute-type-grid">
          {contributionTypes.map((type) => (
            <article className="contribute-card" key={type.title}>
              <span className="contribute-card-number">{type.number}</span>
              <h3>{type.title}</h3>
              <p>{type.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contribute-section" aria-labelledby="contribute-flow-title">
        <div className="section-header">
          <div>
            <p className="eyebrow">Proces simplu</p>
            <h2 id="contribute-flow-title">Cum trimiti o contribuție</h2>
          </div>
        </div>

        <div className="contribute-flow">
          {contributionSteps.map((step) => (
            <article className="contribute-step" key={step.number}>
              <span className="contribute-step-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contribute-guidelines" aria-labelledby="contribute-guidelines-title">
        <div className="contribute-guidelines-copy">
          <p className="eyebrow">Înainte de trimitere</p>
          <h2 id="contribute-guidelines-title">Criterii pentru materiale bune</h2>
          <p>
            Conținutul trebuie să fie clar, verificabil și util elevilor care
            recapitulează pentru examen.
          </p>
        </div>
        <ul className="contribute-rule-list">
          {qualityRules.map((rule) => (
            <li key={rule}>
              <span aria-hidden="true">✓</span>
              {rule}
            </li>
          ))}
        </ul>
      </section>

      <section className="contribute-resources" aria-label="Resurse pentru contribuții">
        <article>
          <p className="eyebrow">Pentru dezvoltatori</p>
          <h2>Rulează proiectul local</h2>
          <pre><code>{`cd website
npm install
npm run dev`}</code></pre>
          <p>Înainte de un pull request, verifică modificările cu <code>npm run build</code>.</p>
        </article>
        <article>
          <p className="eyebrow">Pentru materiale</p>
          <h2>Păstrează un format consistent</h2>
          <p>
            Folosește Markdown, organizează informația pe capitole și include
            întotdeauna contextul necesar pentru exemplul propus.
          </p>
          <a
            className="text-link"
            href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii/blob/main/docs/contribution.md"
            target="_blank"
            rel="noreferrer"
          >
            Deschide ghidul de contribuție <span aria-hidden="true">→</span>
          </a>
        </article>
      </section>

      <section className="contribute-status">
        <p className="eyebrow">Ai o întrebare?</p>
        <h2>Începe o conversație publică</h2>
        <p>
          Folosește GitHub Issues pentru erori, idei și sugestii. Nu posta
          informații personale sau materiale sensibile în discuții publice.
        </p>
        <a
          className="secondary-button"
          href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii/issues"
          target="_blank"
          rel="noreferrer"
        >
          Vezi sau deschide o problemă <span aria-hidden="true">↗</span>
        </a>
      </section>
    </MainLayout>
  );
}
