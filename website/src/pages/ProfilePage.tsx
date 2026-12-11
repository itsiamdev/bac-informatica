import type { Profile } from "../data/lectii/profiles";
import MainLayout from "../components/MainLayout";

interface ProfilePageProps {
  profile: Profile;
}

export default function ProfilePage({ profile }: ProfilePageProps) {
  const isMateInfo = profile.href === "/mate-info";
  const accentClasses = isMateInfo ? "text-[#1e399e]" : "text-[#075d60]";
  const heroBackgroundClasses = isMateInfo
    ? "bg-[radial-gradient(circle_at_88%_18%,#edf2ff_0,transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.96),#f6f8ff)]"
    : "bg-[radial-gradient(circle_at_88%_18%,#e4f4f1_0,transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.96),#f3fbf9)]";
  const buttonClasses = isMateInfo
    ? "bg-[linear-gradient(135deg,#1d36aa,#2d4bf0)] shadow-[0_14px_28px_rgba(45,75,240,0.2)]"
    : "bg-[linear-gradient(135deg,#075d60,#087c7c)] shadow-[0_14px_28px_rgba(8,124,124,0.2)]";

  return (
    <MainLayout>
      <div className={accentClasses}>
        <section className={`relative my-3 grid min-h-[300px] grid-cols-1 items-center overflow-hidden rounded-[28px] border border-[rgba(146,157,181,0.24)] p-12 shadow-[0_22px_55px_rgba(25,45,82,0.08)] max-[820px]:min-h-0 max-[820px]:px-[26px] max-[820px]:py-[34px] max-[560px]:mt-1.5 max-[560px]:rounded-[20px] max-[560px]:px-5 max-[560px]:py-7 ${heroBackgroundClasses}`}>
          <div>
            <p className="m-0 text-xs font-extrabold tracking-[0.12em] uppercase">Profil de studiu</p>
            <h1 className="mt-3 max-w-[680px] text-[clamp(2.4rem,6vw,5.2rem)] leading-[1.02] tracking-[-0.06em] text-[#1c2a45]">{profile.name}</h1>
            <div className="mt-[18px] flex flex-wrap gap-3">
              <a className={`inline-flex cursor-pointer items-center justify-center rounded-full px-[1.4rem] py-[0.9rem] font-bold text-white no-underline transition-transform duration-150 hover:-translate-y-px ${buttonClasses}`} href="/profiles">
                ← Înapoi la profiluri
              </a>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
