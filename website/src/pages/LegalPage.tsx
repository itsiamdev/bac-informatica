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
    sections: { title: string; text: string; items?: string[] }[];
  }
> = {
  privacy: {
    title: "Politica de confidențialitate",
    introduction:
      "Această politică explică cum tratăm informațiile atunci când folosești platforma BAC Informatică, inclusiv versiunea instalată ca aplicație web.",
    sections: [
      {
        title: "Responsabil și domeniu de aplicare",
        text: "BAC Informatică este o platformă educațională independentă pentru organizarea și recapitularea conținuturilor de informatică. Prezenta politică se aplică utilizării paginilor și materialelor incluse în proiect.",
      },
      {
        title: "Informațiile pe care le procesăm",
        text: "În versiunea curentă, site-ul nu cere crearea unui cont, nu include formulare de înregistrare și nu solicită numere de telefon, adrese sau alte informații personale pentru accesarea conținutului.",
        items: [
          "Nu colectăm informații din formulare sau profiluri personale.",
          "Nu folosim în mod cunoscut cookie-uri de analiză sau sisteme proprii de monitorizare.",
          "Progresul afișat în interfață depinde de implementarea locală a paginii; nu transferăm automat aceste informații către un cont.",
        ],
      },
      {
        title: "Memoria locală și stocarea offline",
        text: "Aplicația poate utiliza tehnologia Cache Storage și un service worker pentru a păstra fișierele necesare funcționării offline și pentru a încărca mai rapid paginile vizitate. Aceste fișiere sunt stocate local în browser și pot fi șterse prin opțiunea de curățare a datelor site-ului.",
      },
      {
        title: "Servicii externe",
        text: "Platforma poate trimite utilizatorul către GitHub, rețele sociale sau alte servicii externe. Accesarea acestor linkuri se realizează în afara mediului aplicării directe a acestei politici, iar utilizarea fiecărui serviciu este guvernată de termenii și politicile providerului respectiv.",
      },
      {
        title: "Contribuții publice",
        text: "Dacă deschizi o problemă pe GitHub sau ai transmite o sugestie printr-un canal public, conținutul transmis poate fi vizibil pentru alți utilizatori. Nu include informații personale sensibile într-un mesaj public.",
      },
      {
        title: "Securitate",
        text: "Luăm măsuri rezonabile pentru structura publică și distribuirea proiectului. Totuși, nicio transmisie pe internet sau metodă locală de stocare nu poate garanta o securitate absolută.",
      },
      {
        title: "Copii și domeniu educațional",
        text: "Conținutul este destinat în principal elevilor și persoanelor interesate de informatică. Site-ul nu colectează voluntar date personale despre copii.",
      },
      {
        title: "Actualizări ale politicii",
        text: "Această politică poate fi revizuită atunci când apar noi funcționalități, servicii sau cerințe legale. Modificările semnificative vor fi publicate pe această pagină împreună cu data ultimei actualizări.",
      },
    ],
  },
  terms: {
    title: "Termeni și condiții",
    introduction:
      "Prin accesarea sau utilizarea site-ului BAC Informatică, confirmi că ai citit și ai acceptat termenii de mai jos.",
    sections: [
      {
        title: "Scop educațional",
        text: "Platforma oferă explicații, exemple, exerciții, planuri de studiu și resurse organizate pentru pregătirea la informatică. Conținutul este un suport auxiliar pentru învățare și recapitulare.",
      },
      {
        title: "Surse oficiale",
        text: "BAC Informatică nu este o instituție oficială de examinare. Materialele nu înlocuiesc programa, metodele profesorilor, subiectele publicate de autorități sau alte surse oficiale. Utilizatorul este responsabil să verifice informațiile importante înainte de folosirea lor în contexte de evaluare.",
      },
      {
        title: "Acuratețea materialelor",
        text: "Depunem eforturi pentru a păstra exemplele și explicațiile clare și utile, însă conținutul poate conține omisiuni, erori sau materiale în curs de completare. Nu garantăm că orice pagină este perfect actualizată în orice moment.",
      },
      {
        title: "Contribuții și utilizarea proiectului",
        text: "Codul și conținutul sunt distribuite conform licenței incluse în repository. Prin trimiterea unei contribuții, confirmi că ai dreptul să distribui materialul respectiv și că acesta nu încalcă drepturile altor persoane.",
      },
      {
        title: "Utilizare permisă",
        text: "Poți utiliza platforma în scop personal, educațional și necomercial. Nu folosi aplicația pentru a redistribui conținut cu titlu oficial, pentru a induce confuzie asupra autorității materialelor sau pentru a afecta securitatea și disponibilitatea serviciului.",
      },
      {
        title: "Limitarea răspunderii",
        text: "Serviciul este furnizat „așa cum este” și „în funcție de disponibilitate”. Nu garantăm lipsa întreruperilor, funcționarea offline completă, compatibilitatea cu toate dispozitivele sau rezultatele specifice obținute în urma utilizării platformei.",
      },
      {
        title: "Servicii externe",
        text: "Linkurile către GitHub, Instagram, LinkedIn, YouTube, Stack Overflow sau alte platforme sunt oferite pentru informare și navigare. Disponibilitatea și conținutul acestor servicii sunt în responsabilitatea operatorilor lor.",
      },
      {
        title: "Modificarea și suspendarea",
        text: "Ne rezervăm dreptul de a modifica conținutul, de a elimina funcționalități, de a suspenda temporar accesul sau de a continua dezvoltarea proiectului în orice direcție considerată necesară.",
      },
      {
        title: "Confidențialitate",
        text: "Prelucrarea informațiilor utilizate de platformă este descrisă în Politica de confidențialitate. Prin utilizarea serviciului, ai confirmat că ai citit și acea informație.",
      },
      {
        title: "Contact",
        text: "Întrebările despre platformă, conținut sau licență pot fi trimise prin paginile publice de probleme ale repository-ului de pe GitHub.",
      },
      {
        title: "Aplicarea termenilor",
        text: "Acești termeni intră în vigoare la publicare și pot fi modificați periodic. Continuarea utilizării platformei după publicarea unei versiuni revizuite reprezintă acceptarea modificărilor aplicabile.",
      },
    ],
  },
};

export default function LegalPage({ document }: LegalPageProps) {
  const content = legalDocuments[document];

  return (
    <MainLayout>
      <div>
        <section className="mx-auto max-w-[860px] py-20 pb-[38px] text-center max-[560px]:py-12">
          <div className="mx-auto max-w-[720px]">
            <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#2d4bf0] uppercase">Informații</p>
            <h1 className="mx-auto my-[10px] max-w-[760px] text-[clamp(2.2rem,6vw,4rem)] leading-[1.05] tracking-[-0.045em]">{content.title}</h1>
            <p className="mx-auto max-w-[680px] leading-[1.7] text-[#586884]">{content.introduction}</p>
            <p className="mt-3 text-[0.78rem] font-bold tracking-[0.04em] text-[#7a879f] uppercase">Ultima actualizare: 9 decembrie 2026</p>
          </div>
        </section>

        <section className="mx-auto mb-7 grid max-w-[860px] gap-4" aria-label={content.title}>
          {content.sections.map((section) => (
            <article className="rounded-[20px] border border-[rgba(146,157,181,0.28)] bg-white/75 p-6 shadow-[0_16px_38px_rgba(16,32,58,0.06)]" key={section.title}>
              <h2 className="mb-2.5 text-[1.15rem] font-bold tracking-[-0.04em]">{section.title}</h2>
              <p className="m-0 leading-[1.7] text-[#586884]">{section.text}</p>
              {section.items && (
                <ul className="mt-3.5 mb-0 list-disc space-y-1.5 pl-5 leading-[1.7] text-[#586884]">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      </div>
    </MainLayout>
  );
}
