import type { Profile } from "../data/lectii/profiles";
import MainLayout from "../components/MainLayout";

interface ProfilePageProps {
  profile: Profile;
}

export default function ProfilePage({ profile }: ProfilePageProps) {
  const accentClasses = profile.href === "/mate-info"
    ? "bg-[#edf2ff] text-[#1e399e]"
    : "bg-[#e4f4f1] text-[#075d60]";

  return (
    <MainLayout>
      <div className={accentClasses}>
        <section className="relative my-3 grid min-h-[300px] grid-cols-1 items-center overflow-hidden rounded-[28px] border border-[rgba(146,157,181,0.24)] bg-[linear-gradient(135deg,rgba(255,255,255,0.96),#f6f8ff)] p-12 shadow-[0_22px_55px_rgba(25,45,82,0.08)] max-[820px]:min-h-0 max-[820px]:px-[26px] max-[820px]:py-[34px] max-[560px]:mt-1.5 max-[560px]:rounded-[20px] max-[560px]:px-5 max-[560px]:py-7">
          <div>
            <p className="m-0 text-xs font-extrabold tracking-[0.12em] uppercase">Profil de studiu</p>
            <h1 className="mt-3 max-w-[680px] text-[clamp(2.4rem,6vw,5.2rem)] leading-[1.02] tracking-[-0.06em]">{profile.name}</h1>
            <div className="mt-[18px] flex flex-wrap gap-3">
              <a className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(135deg,#2d4bf0,#3c7ef2)] px-[1.4rem] py-[0.9rem] font-bold text-white no-underline shadow-[0_14px_28px_rgba(45,75,240,0.2)] transition-transform duration-150 hover:-translate-y-px" href="/profiles">
                ← Înapoi la profiluri
              </a>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
