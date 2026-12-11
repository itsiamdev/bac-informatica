import { examDifferences, profiles } from "../data/lectii/profiles";
import MainLayout from "../components/MainLayout";
// @ts-ignore Countdown is implemented in JSX and does not export TypeScript declarations
import Countdown from "../components/Countdown";

export default function Home() {
  return (
    <MainLayout>
      <section className="grid grid-cols-1 items-center gap-7 pt-20 pb-10 max-[560px]:pt-12">
        <div className="max-w-[760px]">
          <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Bacalaureat la informatică</p>
          <h1 className="my-4 max-w-[760px] text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.02] tracking-[-0.06em]">
            Învață pas cu pas. Alege-ți profilul și construiește-ți ritmul.
          </h1>
          <p className="max-w-[620px] text-[1.08rem] leading-[1.7] text-[#5a6884]">
            Materiale organizate pe capitole, exerciții, explicații și simulări pentru
            pregătirea eficientă a examenului.
          </p>
          <Countdown/>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(135deg,#2d4bf0,#3c7ef2)] px-[1.4rem] py-[0.9rem] font-bold text-white no-underline shadow-[0_16px_30px_rgba(45,75,240,0.2)] transition-transform duration-150 hover:-translate-y-px" href="/mate-info">
              Explorează Mate-Info
            </a>
            <a className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#edf2ff] px-[1.4rem] py-[0.9rem] font-bold text-[#223e9a] no-underline transition-transform duration-150 hover:-translate-y-px" href="/stiinte-ale-naturii">
              Explorează Științe ale naturii
            </a>
          </div>
        </div>
      </section>

      <section className="my-[10px] mb-[42px] grid grid-cols-1 gap-[18px] min-[821px]:grid-cols-3" aria-label="Avantaje platformă">
        <article className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/75 p-[22px_20px] shadow-[0_16px_38px_rgba(16,32,58,0.06)] backdrop-blur-lg">
          <h2 className="mb-2 text-[1.2rem] font-bold tracking-[-0.04em]">Recapitulare clară</h2>
          <p className="m-0 leading-[1.6] text-[#5a6884]">Explicații scurte, structurate și adaptate programelor studiate.</p>
        </article>
        <article className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/75 p-[22px_20px] shadow-[0_16px_38px_rgba(16,32,58,0.06)] backdrop-blur-lg">
          <h2 className="mb-2 text-[1.2rem] font-bold tracking-[-0.04em]">Exerciții practice</h2>
          <p className="m-0 leading-[1.6] text-[#5a6884]">Probleme de tip BAC cu algoritmi, C++ și explicații pas cu pas.</p>
        </article>
        <article className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/75 p-[22px_20px] shadow-[0_16px_38px_rgba(16,32,58,0.06)] backdrop-blur-lg">
          <h2 className="mb-2 text-[1.2rem] font-bold tracking-[-0.04em]">Progres personal</h2>
          <p className="m-0 leading-[1.6] text-[#5a6884]">Urmărește capitolele studiate și lucrează în ritmul tău.</p>
        </article>
      </section>

      <section className="my-[10px] mb-[42px] rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/75 p-[26px] shadow-[0_16px_38px_rgba(16,32,58,0.06)] max-[560px]:px-[14px] max-[560px]:py-5" aria-labelledby="exam-differences-title">
        <div className="mb-5 flex items-end justify-between gap-[18px]">
          <div>
            <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Modelele 2026</p>
            <h2 className="mt-1 text-[clamp(1.5rem,2vw,2.1rem)] font-bold tracking-[-0.04em]" id="exam-differences-title">Diferențele dintre varianta MI și varianta SN</h2>
          </div>
        </div>
        <p className="my-3 mb-5 leading-[1.7] text-[#586884]">
          Cele două variante au același punctaj pe subiecte. Conținutul itemilor diferă în modelele 2026.
        </p>
        <div className="overflow-hidden rounded-[14px] border border-[rgba(146,157,181,0.28)]" role="table" aria-label="Comparația itemilor MI și SN">
          <div className="grid grid-cols-[0.55fr_1fr_1fr] bg-[#edf2ff] text-[0.82rem] font-extrabold text-[#223e9a] max-[560px]:hidden" role="row">
            <div className="p-[13px_16px]" role="columnheader">Item</div>
            <div className="border-l border-[rgba(146,157,181,0.22)] p-[13px_16px]" role="columnheader">Matematică-informatică</div>
            <div className="border-l border-[rgba(146,157,181,0.22)] p-[13px_16px]" role="columnheader">Științe ale naturii</div>
          </div>
          {examDifferences.map((difference) => (
            <div className="grid grid-cols-[0.55fr_1fr_1fr] border-t border-[rgba(146,157,181,0.22)] max-[560px]:grid-cols-1" role="row" key={difference.item}>
              <div className="p-[13px_16px] font-extrabold text-[#1c2a45] max-[560px]:border-b max-[560px]:border-[rgba(146,157,181,0.22)]" role="rowheader">{difference.item}</div>
              <div className="min-w-0 border-l border-[rgba(146,157,181,0.22)] p-[13px_16px] leading-[1.55] text-[#586884] max-[560px]:border-l-0 max-[560px]:border-b max-[560px]:border-[rgba(146,157,181,0.22)]" role="cell" data-label="Matematică-informatică">
                <span className="mb-1 hidden text-xs font-extrabold text-[#3358d6] max-[560px]:block">Matematică-informatică</span>
                {difference.mateInfo}
              </div>
              <div className="min-w-0 border-l border-[rgba(146,157,181,0.22)] p-[13px_16px] leading-[1.55] text-[#586884] max-[560px]:border-l-0" role="cell" data-label="Științe ale naturii">
                <span className="mb-1 hidden text-xs font-extrabold text-[#3358d6] max-[560px]:block">Științe ale naturii</span>
                {difference.stiinteNaturii}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="my-3 mb-[18px] flex items-end justify-between gap-[18px]">
        <div>
          <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Alege profilul</p>
          <h2 className="mt-1 text-[clamp(1.5rem,2vw,2.1rem)] font-bold tracking-[-0.04em]">Pregătire structurată pe domenii</h2>
        </div>
      </section>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5 pb-[34px]" aria-label="Alege profilul">
        {profiles.map((profile) => (
          <a className="flex min-h-[290px] flex-col rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/75 p-[22px_20px_18px] text-inherit no-underline shadow-[0_16px_38px_rgba(16,32,58,0.06)] backdrop-blur-lg transition-all duration-200 hover:-translate-y-[3px] hover:border-[rgba(45,75,240,0.42)]" href={profile.href} key={profile.name}>
            <div className="mb-[18px] flex items-center justify-between gap-2.5">
              <span className="inline-flex items-center justify-center rounded-full bg-[#eff4ff] px-[0.7rem] py-[0.4rem] text-[0.72rem] font-bold text-[#3358d6]">Profil</span>
              <span className="inline-flex items-center justify-center rounded-full bg-[#eff4ff] px-[0.7rem] py-[0.4rem] text-[0.72rem] font-bold text-[#3358d6]">{profile.topics.length} teme</span>
            </div>
            <h2 className="mb-2.5 text-[clamp(1.5rem,2vw,2.1rem)] font-bold tracking-[-0.04em]">{profile.name}</h2>
            <p className="m-0 leading-[1.7] text-[#586884]">{profile.description}</p>
            <div className="mt-[18px] flex flex-wrap gap-2">
              {profile.highlights.map((highlight) => (
                <span className="inline-block rounded-full border border-[rgba(91,112,177,0.25)] bg-[rgba(244,247,255,0.9)] px-[0.6rem] py-[0.4rem] text-[0.72rem] font-bold text-[#40557b]" key={`${profile.name}-${highlight}`}>
                  {highlight}
                </span>
              ))}
            </div>
            <span className="mt-auto pt-5 font-extrabold text-[#2d4bf0]">Explorează materialele →</span>
          </a>
        ))}
      </section>
    </MainLayout>
  );
}
