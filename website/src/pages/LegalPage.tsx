import MainLayout from "../components/MainLayout";

type LegalDocument = "privacy" | "terms";

interface LegalPageProps {
  document: LegalDocument;
}

const legalDocuments: Record<
  LegalDocument,
  {
    title: string;
    introduction: string;
    sections: { title: string; text: string }[];
  }
> = {
  privacy: {
    title: "Politica de confidențialitate",
    introduction:
      "Această pagină explică pe scurt modul în care site-ul BAC Informatică tratează datele și linkurile externe.",
    sections: [
      {
        title: "Date personale",
        text: "Site-ul nu solicită crearea unui cont și nu include formulare de înregistrare. Nu colectăm intenționat date personale prin paginile și materialele educaționale ale site-ului.",
      },
      {
        title: "Linkuri către servicii externe",
        text: "Linkurile de contact duc către GitHub, care funcționează conform propriei politici de confidențialitate. Comentariile publicate în GitHub Issues pot fi vizibile public; evită să incluzi acolo informații personale sau confidențiale.",
      },
      {
        title: "Actualizări",
        text: "Dacă funcționalitățile site-ului se schimbă, această pagină poate fi actualizată pentru a reflecta practicile curente.",
      },
    ],
  },
  terms: {
    title: "Termeni și condiții",
    introduction:
      "Prin utilizarea site-ului BAC Informatică, ești de acord cu termenii de mai jos.",
    sections: [
      {
        title: "Scop educațional",
        text: "Materialele sunt oferite ca suport pentru învățare și recapitulare. Ele nu înlocuiesc programa oficială, indicațiile profesorilor sau subiectele publicate de instituțiile responsabile de examen.",
      },
      {
        title: "Acuratețea materialelor",
        text: "Depunem eforturi pentru a păstra conținutul clar și corect, însă nu garantăm că toate materialele sunt lipsite de erori sau actualizate în orice moment. Verifică informațiile importante în sursele oficiale.",
      },
      {
        title: "Servicii externe",
        text: "Linkurile către site-uri terțe sunt oferite pentru informare. Utilizarea acelor servicii este supusă propriilor termeni și politici.",
      },
    ],
  },
};

export default function LegalPage({ document }: LegalPageProps) {
  const content = legalDocuments[document];

  return (
    <MainLayout>
      <div className="legal-page">
        <section className="hero hero-home">
          <div className="hero-copy">
            <p className="eyebrow">Informații</p>
            <h1>{content.title}</h1>
            <p className="intro">{content.introduction}</p>
          </div>
        </section>

        <section className="legal-content" aria-label={content.title}>
          {content.sections.map((section) => (
            <article className="info-card" key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </article>
          ))}
        </section>

        <a className="secondary-button small" href="/profiles">
          Înapoi la profiluri
        </a>
      </div>
    </MainLayout>
  );
}
