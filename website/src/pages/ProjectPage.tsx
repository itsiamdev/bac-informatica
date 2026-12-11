import MainLayout from "../components/MainLayout";

export default function ProjectPage() {
  return (
    <MainLayout>
      <section className="mx-auto max-w-[860px] py-20 pb-12 text-center max-[560px]:py-12">
        <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Despre proiect</p>
        <h1 className="mx-auto my-[10px] max-w-[760px] text-[clamp(2.7rem,7vw,5rem)] leading-none tracking-[-0.06em]">BAC Informatică</h1>
        <p className="mx-auto max-w-[680px] text-[1.12rem] leading-[1.7] text-[#586884]">
          Un proiect educațional construit pentru a face pregătirea la
          informatică mai clară, mai organizată și mai ușor de parcurs.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(135deg,#2d4bf0,#3c7ef2)] px-[1.4rem] py-[0.9rem] font-bold text-white no-underline shadow-[0_16px_30px_rgba(45,75,240,0.2)] transition-transform duration-150 hover:-translate-y-px"
            href="https://github.com/itsiamdev/bac-informatica-stiintele-naturii"
            target="_blank"
            rel="noreferrer"
          >
            Vezi pe GitHub <span aria-hidden="true">↗</span>
          </a>
          <a className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#edf2ff] px-[1.4rem] py-[0.9rem] font-bold text-[#223e9a] no-underline transition-transform duration-150 hover:-translate-y-px" href="/profiles">
            Explorează profilurile
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-[860px] grid-cols-[minmax(0,1.45fr)_minmax(280px,0.55fr)] gap-[18px] max-[820px]:grid-cols-1" aria-labelledby="project-story-title">
        <div className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
          <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Ideea din spate</p>
          <h2 className="my-2 text-[1.65rem] leading-[1.2] tracking-[-0.04em]" id="project-story-title">Mai puțină împrăștiere. Mai multă progresie.</h2>
          <p className="leading-[1.7] text-[#586884]">
            BAC Informatică organizează teoria, algoritmii, exemplele C++,
            exercițiile și planurile de studiu într-o singură experiență web
            structurată pe cele două profile de Bacalaureat.
          </p>
          <p className="leading-[1.7] text-[#586884]">
            Proiectul urmărește să transforme informația tehnică într-un parcurs
            ușor de urmat, fără să înlocuiască programa oficială sau să
            prezinte materialele incompletate ca surse definitive.
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-[linear-gradient(145deg,#edf2ff,rgba(255,255,255,0.92))] p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
          <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Misiunea</p>
          <p className="text-[1.1rem] font-bold leading-[1.7] text-[#243353]">
            Să ajutăm elevii să înțeleagă conceptele, să recapituleze în ritmul
            lor și să practice probleme verificabile.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-[18px] max-w-[860px]" aria-labelledby="project-capabilities-title">
        <div className="my-3 mb-[18px] flex items-end justify-between gap-[18px]">
          <div>
            <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Ce oferă platforma</p>
            <h2 className="mt-1 text-[clamp(1.5rem,2vw,2.1rem)] font-bold tracking-[-0.04em]" id="project-capabilities-title">Un sistem complet de recapitulare</h2>
          </div>
        </div>

        <div className="mt-[18px] grid grid-cols-2 gap-[18px] max-[820px]:grid-cols-1">
          <article className="min-h-[180px] rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
            <span className="text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0]">01</span>
            <h3 className="my-2.5 text-[1.2rem] font-bold text-[#1c2a45]">Conținut pe profiluri</h3>
            <p className="leading-[1.7] text-[#586884]">
              Materiale separate pentru Mate-Info și Științe ale naturii,
              organizate după capitole și teme.
            </p>
          </article>
          <article className="min-h-[180px] rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
            <span className="text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0]">02</span>
            <h3 className="my-2.5 text-[1.2rem] font-bold text-[#1c2a45]">Algoritmi și C++</h3>
            <p className="leading-[1.7] text-[#586884]">
              Exemple practice, explicații și exerciții pentru algoritmi,
              structurarea datelor și rezolvarea problemelor.
            </p>
          </article>
          <article className="min-h-[180px] rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
            <span className="text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0]">03</span>
            <h3 className="my-2.5 text-[1.2rem] font-bold text-[#1c2a45]">Studii și progres</h3>
            <p className="leading-[1.7] text-[#586884]">
              Tematici, planuri orientative și instrumente pentru urmărirea
              recapitulării personale.
            </p>
          </article>
          <article className="min-h-[180px] rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
            <span className="text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0]">04</span>
            <h3 className="my-2.5 text-[1.2rem] font-bold text-[#1c2a45]">Acces oriunde</h3>
            <p className="leading-[1.7] text-[#586884]">
              Interfață responsive și opțiune de instalare PWA în browserele
              compatibile.
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto mt-[18px] max-w-[860px]" aria-labelledby="project-stack-title">
        <div className="my-3 mb-[18px] flex items-end justify-between gap-[18px]">
          <div>
            <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Tehnologie</p>
            <h2 className="mt-1 text-[clamp(1.5rem,2vw,2.1rem)] font-bold tracking-[-0.04em]" id="project-stack-title">Construit cu un stack modern</h2>
          </div>
        </div>

        <div className="mt-[18px] grid grid-cols-2 gap-[18px] max-[820px]:grid-cols-1">
          <article className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-[18px] shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
            <h3 className="my-2.5 text-[1.2rem] font-bold text-[#1c2a45]">Frontend</h3>
            <div className="mt-[18px] flex flex-wrap gap-2">
              <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]">React</span>
              <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]">TypeScript</span>
              <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]">Vite</span>
            </div>
          </article>
          <article className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-[18px] shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
            <h3 className="my-2.5 text-[1.2rem] font-bold text-[#1c2a45]">Conținut</h3>
            <div className="mt-[18px] flex flex-wrap gap-2">
              <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]">Markdown</span>
              <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]">C++</span>
              <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]">Pseudocod</span>
            </div>
          </article>
          <article className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-[18px] shadow-[0_16px_38px_rgba(16,32,58,0.06)]">
            <h3 className="my-2.5 text-[1.2rem] font-bold text-[#1c2a45]">Experiență</h3>
            <div className="mt-[18px] flex flex-wrap gap-2">
              <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]">Responsive UI</span>
              <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]">PWA</span>
              <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]">Design accesibil</span>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto mt-[18px] mb-[18px] max-w-[860px] rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/80 p-6 text-center shadow-[0_16px_38px_rgba(16,32,58,0.06)]" aria-labelledby="project-status-title">
        <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Stadiul proiectului</p>
        <h2 className="my-2 text-[1.65rem] font-bold tracking-[-0.04em]" id="project-status-title">O platformă în dezvoltare continuă</h2>
        <p className="mx-auto my-[10px] mb-[18px] max-w-[650px] leading-[1.7] text-[#586884]">
          Următorul obiectiv este completarea și verificarea tuturor materialelor,
          adăugarea unor exemple C++ testate, noi seturi de exerciții și simulări,
          urmate de publicarea versiunii finale.
        </p>
        <a
          className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#edf2ff] px-[1.4rem] py-[0.9rem] font-bold text-[#223e9a] no-underline transition-transform duration-150 hover:-translate-y-px"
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
