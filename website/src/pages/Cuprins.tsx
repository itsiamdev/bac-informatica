import { profiles } from "../data/lectii/profiles";
import MainLayout from "../components/MainLayout";

export default function Cuprins() {
  return (
    <MainLayout>
      <section className="mx-auto max-w-[860px] py-20 pb-8 text-center max-[560px]:py-12 max-[560px]:pb-8">
        <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Materiale de studiu</p>
        <h1 className="mx-auto my-[10px] max-w-[760px] text-[clamp(2.7rem,7vw,5rem)] leading-none tracking-[-0.06em]">Cuprins</h1>
        <p className="mx-auto max-w-[680px] text-[1.12rem] leading-[1.7] text-[#586884]">
          Răsfoiește capitolele și lecțiile disponibile pentru fiecare profil de
          Bacalaureat.
        </p>
      </section>

      <div className="grid gap-[38px]">
        {profiles.map((profile) => (
          <section
            aria-labelledby={`cuprins-${profile.href.slice(1)}`}
            key={profile.href}
          >
            <div className="my-3 flex items-center justify-between gap-[18px] max-[560px]:block">
              <div>
                <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">
                  {profile.chapters?.length ?? 0} capitole
                </p>
                <h2 className="mt-1 text-[clamp(1.5rem,2vw,2.1rem)] font-bold tracking-[-0.04em]" id={`cuprins-${profile.href.slice(1)}`}>{profile.name}</h2>
                <p className="mt-2 max-w-[720px] leading-[1.65] text-[#586884]">{profile.description}</p>
              </div>
              <a className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#edf2ff] px-[1.1rem] py-[0.7rem] font-bold text-[#223e9a] no-underline transition-transform duration-150 hover:-translate-y-px max-[560px]:mt-3" href={profile.href}>
                Pagina profilului
              </a>
            </div>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[18px]">
              {profile.chapters?.map((chapter) => (
                <article className="relative min-h-[220px] overflow-hidden rounded-[18px] border border-[rgba(146,157,181,0.25)] bg-[linear-gradient(145deg,#fff,#f6f8ff)] p-[22px] shadow-[0_10px_25px_rgba(32,48,79,0.06)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_16px_34px_rgba(25,45,82,0.1)] before:absolute before:top-0 before:left-0 before:h-1 before:w-full before:bg-[#2d4bf0]" key={chapter.id}>
                  <h3 className="mb-3 text-[1.05rem] font-bold text-[#1c2a45]">{chapter.title}</h3>
                  <p className="mb-3 mt-[-4px] text-[0.9rem] leading-[1.65] text-[#586884]">
                    {chapter.description}
                  </p>
                  <ul className="m-0 list-disc space-y-1.5 pl-5 leading-[1.65] text-[#586884]">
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
