import MainLayout from "../components/MainLayout";

export default function NotFound() {
  return (
    <MainLayout>
      <section className="hero hero-home" aria-labelledby="not-found-title">
        <div className="hero-copy">
          <p className="eyebrow">Eroare 404</p>
          <h1 id="not-found-title">Pagina nu a fost găsită</h1>
          <p className="intro">
            Adresa accesată este incorectă sau pagina nu mai este disponibilă.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="/">
              Înapoi la pagina principală
            </a>
            <a className="secondary-button" href="/profiles">
              Alege un profil
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
