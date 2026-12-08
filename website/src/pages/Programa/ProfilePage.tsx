import type { Profile } from "../../data/lectii/profiles";
import MainLayout from "../../components/layout/MainLayout";

interface ProfilePageProps {
  profile: Profile;
}

export default function ProfilePage({ profile }: ProfilePageProps) {
  const profileClass = profile.href === "#mate-info"
    ? "profile-page profile-mate-info"
    : "profile-page profile-natural-sciences";

  return (
    <MainLayout>
      <div className={profileClass}>
        <section className="hero profile-hero profile-hero-minimal">
          <div>
            <p className="eyebrow">Profil de studiu</p>
            <h1>{profile.name}</h1>
            <div className="hero-actions compact-actions">
              <a className="primary-button" href="#">
                ← Înapoi la profiluri
              </a>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
