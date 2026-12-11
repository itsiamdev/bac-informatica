import { profiles } from "../data/lectii/profiles";
import MainLayout from "../components/MainLayout";

export default function Profiles() {
  return (
    <MainLayout>
      <section className="grid grid-cols-1 items-center gap-7 pt-20 pb-10 max-[560px]:pt-12">
        <div className="max-w-[760px]">
          <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Profiluri</p>
          <h1 className="my-4 max-w-[760px] text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.02] tracking-[-0.06em]">Alege profilul</h1>
          <p className="max-w-[620px] text-[1.08rem] leading-[1.7] text-[#5a6884]">
            Selectează profilul pentru a vedea materialele de pregătire corespunzătoare.
          </p>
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
