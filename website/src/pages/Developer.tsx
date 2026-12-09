import MainLayout from "../components/MainLayout";

export default function Developer() {
  return (
    <MainLayout>
      <section className="hero hero-home developer-hero">
        <div className="hero-copy">
          <p className="eyebrow">itsiamdev · Frontend & Software Developer</p>
          <h1>Construiesc produse digitale utile, de la interfață la impact.</h1>
          <p className="intro">
            Ioniță Aurel-Mihai este frontend și software developer, orientat către
            interfețe bine gândite, rezolvarea practică a problemelor și produse
            care fac informația complexă mai ușor de folosit.
          </p>
        </div>
      </section>

      <article className="developer-profile" aria-label="Despre Ioniță Aurel-Mihai">
        <div className="developer-avatar">
          <img src="/developer-avatar.jpg" alt="Ioniță Aurel-Mihai" />
        </div>
        <div className="developer-profile-content">
          <p className="eyebrow">Despre mine</p>
          <h2>Ioniță Aurel-Mihai</h2>
          <p className="developer-role">Frontend & Software Developer</p>

          <div className="developer-description">
            <p>
              Construiesc cu curiozitate, structură și atenție la oamenii aflați
              la celălalt capăt al ecranului. Activitatea mea combină dezvoltarea
              frontend modernă cu o mentalitate de inginerie formată prin
              algoritmi, C++ și disciplina împărțirii problemelor mari în pași
              clari.
            </p>
            <p>
              Unul dintre cele mai relevante proiecte ale mele este BAC
              Informatică: o platformă educațională construită cu React și
              TypeScript, care organizează materiile de Bacalaureat, exemplele C++,
              exercițiile, planurile de studiu și resursele într-o experiență de
              învățare concentrată.
            </p>
            <p>
              Mă interesează în mod special zona în care se întâlnesc software-ul,
              designul și utilitatea reală. Pun accent pe interacțiuni clare,
              cod ușor de înțeles, experiențe responsive și produse care reduc
              dificultățile în loc să adauge noi niveluri de complexitate.
            </p>
            <p>
              Consider dezvoltarea software un proces continuu de învățare.
              Fiecare proiect reprezintă oportunitatea de a înțelege mai bine o
              problemă, de a-mi perfecționa deprinderile și de a transforma idei
              noi în lucruri pe care oamenii le pot folosi efectiv.
            </p>
          </div>

          <p className="developer-social-title">Dacă vrei să mă urmărești sau să-mi scrii:</p>
          <nav className="developer-social-links" aria-label="Profiluri sociale">
            <a
              href="https://instagram.com/itsiamdev"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                <circle cx="12" cy="12" r="4.25" />
                <circle className="developer-social-dot" cx="17.25" cy="6.75" r="1.25" />
              </svg>
            </a>
            <a
              href="https://github.com/itsiamdev"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.88c-2.77.6-3.36-1.18-3.36-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.87c.85 0 1.7.11 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.72c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/itsiamdev"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5.2 8.1H2.1V21.5h3.1V8.1ZM3.65 3A1.82 1.82 0 1 0 3.65 6.64 1.82 1.82 0 0 0 3.65 3ZM21.9 13.85c0-4.02-2.15-5.9-5.02-5.9-2.31 0-3.35 1.27-3.93 2.16V8.1H9.85V21.5h3.1v-6.65c0-1.76.33-3.46 2.51-3.46 2.15 0 2.17 2.01 2.17 3.57v6.54h3.27v-7.65Z" />
              </svg>
            </a>
            <a
              href="https://youtube.com/@itsiamdev"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              title="YouTube"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21.58 6.42a2.67 2.67 0 0 0-1.88-1.88C18.02 4.13 12 4.13 12 4.13s-6.02 0-7.7.41A2.67 2.67 0 0 0 2.42 6.42 27.91 27.91 0 0 0 2 12a27.91 27.91 0 0 0 .42 5.58 2.67 2.67 0 0 0 1.88 1.88c1.68.41 7.7.41 7.7.41s6.02 0 7.7-.41a2.67 2.67 0 0 0 1.88-1.88A27.91 27.91 0 0 0 22 12a27.91 27.91 0 0 0-.42-5.58Z" />
                <path className="developer-social-cutout" d="m9.75 8.75 5.5 3.25-5.5 3.25V8.75Z" />
              </svg>
            </a>
            <a
              href="https://stackoverflow.com/users/32829777/itsiamdev"
              target="_blank"
              rel="noreferrer"
              aria-label="Stack Overflow"
              title="Stack Overflow"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5.3 14.2h2v5.1h9.4v-5.1h2v7.1H5.3v-7.1Z" />
                <path d="M8.1 16.8h7.8v2H8.1v-2ZM8.7 13l7.5 1.58-.41 1.96-7.5-1.58L8.7 13ZM10.1 8.85l6.82 3.19-.85 1.81-6.82-3.19.85-1.81ZM12.65 5.2l5.38 5.2-1.38 1.43-5.38-5.2 1.38-1.43ZM16.05 2l3.1 6.78-1.81.83-3.1-6.78L16.05 2Z" />
              </svg>
            </a>
          </nav>
        </div>
      </article>
    </MainLayout>
  );
}
