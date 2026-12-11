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
      <section className="mx-auto max-w-[860px] py-20 pb-12 text-center max-[560px]:py-12">
        <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Contribuie la proiect</p>
        <h1 className="mx-auto my-[10px] max-w-[760px] text-[clamp(2.7rem,7vw,5rem)] leading-none tracking-[-0.06em]">Ajută la construirea unei pregătiri mai bune.</h1>
        <p className="mx-auto max-w-[680px] text-[1.12rem] leading-[1.7] text-[#586884]">
          BAC Informatică crește prin idei, corecții și contribuții verificabile.
          Poți ajuta chiar dacă ai timp pentru o singură eroare sau pentru un capitol întreg.
        </p>
        <p className="mx-auto mt-4 max-w-[680px] text-[0.96rem] leading-[1.65] text-[#40557b]">
          Proiectul este <strong>open source</strong>. Codul, conținutul și evoluția
          platformei sunt publice pe GitHub, iar contribuțiile sunt binevenite.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(135deg,#2d4bf0,#3c7ef2)] px-[1.4rem] py-[0.9rem] font-bold text-white no-underline shadow-[0_16px_30px_rgba(45,75,240,0.2)] transition-transform duration-150 hover:-translate-y-px"
            href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii/issues/new/choose"
            target="_blank"
            rel="noreferrer"
          >
            Deschide o sugestie <span aria-hidden="true">↗</span>
          </a>
          <a
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#edf2ff] px-[1.4rem] py-[0.9rem] font-bold text-[#223e9a] no-underline transition-transform duration-150 hover:-translate-y-px"
            href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii"
            target="_blank"
            rel="noreferrer"
          >
            Vezi repository-ul <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="mx-auto mt-[18px] max-w-[860px]" aria-labelledby="contribute-types-title">
        <div className="my-3 mb-[18px] flex items-end justify-between gap-[18px]">
          <div>
            <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Cum poți ajuta</p>
            <h2 className="mt-1 text-[clamp(1.5rem,2vw,2.1rem)] font-bold tracking-[-0.04em]" id="contribute-types-title">Există mai multe feluri de a contribui</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[18px] max-[820px]:grid-cols-1">
          {contributionTypes.map((type) => (
            <article className="min-h-[180px] rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]" key={type.title}>
              <span className="text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0]">{type.number}</span>
              <h3 className="my-2.5 text-[1.2rem] font-bold text-[#1c2a45]">{type.title}</h3>
              <p className="m-0 leading-[1.7] text-[#586884]">{type.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-[18px] max-w-[860px]" aria-labelledby="contribute-flow-title">
        <div className="my-3 mb-[18px] flex items-end justify-between gap-[18px]">
          <div>
            <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Proces simplu</p>
            <h2 className="mt-1 text-[clamp(1.5rem,2vw,2.1rem)] font-bold tracking-[-0.04em]" id="contribute-flow-title">Cum trimiti o contribuție</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 max-[820px]:grid-cols-1">
          {contributionSteps.map((step) => (
            <article className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3.5 rounded-2xl border border-[rgba(146,157,181,0.24)] bg-white/70 p-[18px]" key={step.number}>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#edf2ff] font-extrabold text-[#2d4bf0]">{step.number}</span>
              <div>
                <h3 className="mb-1.5 mt-0.5 text-[1.05rem] font-bold text-[#1c2a45]">{step.title}</h3>
                <p className="m-0 leading-[1.7] text-[#586884]">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-[18px] grid max-w-[860px] grid-cols-[minmax(0,0.9fr)_minmax(300px,1.1fr)] gap-7 rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)] max-[820px]:grid-cols-1 max-[560px]:p-5" aria-labelledby="contribute-guidelines-title">
        <div>
          <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Înainte de trimitere</p>
          <h2 className="my-2 text-[1.65rem] font-bold tracking-[-0.04em]" id="contribute-guidelines-title">Criterii pentru materiale bune</h2>
          <p className="leading-[1.7] text-[#586884]">
            Conținutul trebuie să fie clar, verificabil și util elevilor care
            recapitulează pentru examen.
          </p>
        </div>
        <ul className="m-0 grid list-none gap-2.5 p-0">
          {qualityRules.map((rule) => (
            <li className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-2 leading-[1.55] text-[#586884]" key={rule}>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e3f8ed] font-extrabold text-[#14845a]" aria-hidden="true">✓</span>
              {rule}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-[18px] grid max-w-[860px] grid-cols-2 gap-[18px] max-[820px]:grid-cols-1" aria-label="Resurse pentru contribuții">
        <article className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
          <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Pentru dezvoltatori</p>
          <h2 className="my-2 text-[1.35rem] font-bold tracking-[-0.04em]">Rulează proiectul local</h2>
          <pre className="my-4 overflow-x-auto rounded-xl bg-[#172033] p-4 leading-[1.7] text-[#eef3ff]"><code className="font-mono text-[0.88rem]">{`cd website
npm install
npm run dev`}</code></pre>
          <p className="leading-[1.7] text-[#586884]">Înainte de un pull request, verifică modificările cu <code className="font-mono text-[0.88rem]">npm run build</code>.</p>
        </article>
        <article className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
          <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Pentru materiale</p>
          <h2 className="my-2 text-[1.35rem] font-bold tracking-[-0.04em]">Păstrează un format consistent</h2>
          <p className="leading-[1.7] text-[#586884]">
            Folosește Markdown, organizează informația pe capitole și include
            întotdeauna contextul necesar pentru exemplul propus.
          </p>
          <a
            className="mt-2 inline-flex font-extrabold text-[#2d4bf0] no-underline hover:underline"
            href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii/blob/main/docs/contribution.md"
            target="_blank"
            rel="noreferrer"
          >
            Deschide ghidul de contribuție <span aria-hidden="true">→</span>
          </a>
        </article>
      </section>

      <section className="mx-auto mt-[18px] mb-[18px] max-w-[860px] rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 text-center shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
        <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Ai o întrebare?</p>
        <h2 className="my-2 text-[1.65rem] font-bold tracking-[-0.04em]">Începe o conversație publică</h2>
        <p className="mx-auto my-[10px] mb-[18px] max-w-[650px] leading-[1.7] text-[#586884]">
          Folosește GitHub Issues pentru erori, idei și sugestii. Nu posta
          informații personale sau materiale sensibile în discuții publice.
        </p>
        <a
          className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#edf2ff] px-[1.4rem] py-[0.9rem] font-bold text-[#223e9a] no-underline transition-transform duration-150 hover:-translate-y-px"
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
