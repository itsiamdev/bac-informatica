# BAC Informatică

Repository pentru pregătirea examenului de Bacalaureat la informatică. Proiectul include materiale Markdown organizate pe profil, resurse comune și o aplicație web construită cu React, TypeScript și Vite.

Materialele sunt în curs de completare. Conținutul din această etapă trebuie verificat înainte de utilizare ca sursă oficială sau pentru pregătirea unor simulări.

## Profiluri

### Mate-Info

Secțiunea [Mate-Info](./mate-info/README.md) este organizată pentru profilul matematică-informatică și matematică-informatică intensiv informatică, pentru sesiunea 2027.

Conținutul acoperă algoritmi și pseudocod, limbajul C++, subprograme, tablouri, șiruri de caractere, înregistrări, fișiere text, recursivitate, backtracking, grafuri și arbori.

### Științe ale naturii

Secțiunea [Științe ale naturii](./stiinte-ale-naturii/README.md) conține teme fundamentale pentru informatică: algoritmi și pseudocod, C++, subprograme, tipuri structurate de date, fișiere text, probleme și simulări.

## Website

Aplicația din directorul [website/](./website/) oferă o interfață web pentru recapitulare. Funcțiile disponibile în prezent includ:

- navigare separată pentru cele două profiluri;
- teme și descrieri pentru conceptele importante;
- exemple de cod C++;
- prezentarea competențelor și a conținuturilor oficiale;
- planuri orientative de studiu;
- testări scurte și liste de resurse;
- un buton de instalare pentru browserele care suportă aplicații web progresive.

## Cerințe

Pentru rularea website-ului este necesar:

- Node.js **20.19+** sau **22.12+**;
- npm inclus cu Node.js;
- un browser modern.

Versiunile Node.js sunt impuse de versiunile actuale de Vite folosite în proiect.

## Pornire rapidă

Din directorul rădăcină al repository-ului:

```bash
cd website
npm install
npm run dev
```

După pornire, deschide adresa afișată de Vite în terminal. În mod obișnuit este `http://localhost:5173`.

Pentru a opri serverul de dezvoltare, apasă `Ctrl+C` în terminal.

## Comenzi npm

Rulează comenzile din directorul `website/`:

| Comandă | Funcție |
| --- | --- |
| `npm install` | Instalează dependențele definite în `package.json` și `package-lock.json`. |
| `npm run dev` | Pornește serverul local de dezvoltare cu actualizare automată. |
| `npm run build` | Verifică proiectul TypeScript și generează versiunea optimizată în `website/dist/`. |
| `npm run preview` | Servește local versiunea construită pentru verificare. |

Exemplu de verificare completă:

```bash
cd website
npm run build
npm run preview
```

## Structura repository-ului

```text
.
├── mate-info/             Materiale pentru profilul Mate-Info
├── stiinte-ale-naturii/   Materiale pentru profilul Științe ale naturii
├── resources/             Bibliografie, linkuri și șabloane comune
├── docs/                  Structura proiectului, contribuții și roadmap
└── website/               Aplicația React + TypeScript + Vite
    ├── public/            Resurse publice și fișiere PWA
    ├── src/
    │   ├── components/    Componente reutilizabile
    │   ├── data/          Datele profilurilor și conținutului
    │   ├── layouts/       Structura generală a paginii
    │   ├── pages/         Paginile aplicației
    │   └── styles/        Stiluri globale
    ├── package.json
    └── vite.config.ts
```

Documentația suplimentară este disponibilă în:

- [Structura proiectului](./docs/project-structure.md)
- [Ghid de contribuție](./docs/contribution.md)
- [Planurile viitoare](./docs/roadmap.md)
- [Bibliografie](./resources/bibliografie.md)
- [Linkuri utile](./resources/linkuri-utile.md)
- [Formule și șabloane](./resources/formule-si-sabloane.md)

## Conținut și contribuții

Contribuțiile sunt binevenite pentru completarea capitolelor, corectarea explicațiilor, adăugarea exemplelor C++ și crearea unor exerciții verificabile.

Înainte de trimiterea unei modificări:

1. verifică dacă conținutul respectă programa profilului țintă;
2. păstrează numele și organizarea directorului existent;
3. verifică codul C++ cu exemple de intrare și ieșire relevante;
4. pornește website-ul și verifică modificările vizuale;
5. rulează `npm run build` înaintea unei modificări pentru aplicația web.

## Instalarea pe Android

Website-ul poate fi instalat în browsere compatibile ca aplicație web progresivă (PWA), nu ca fișier APK.

Pentru instalare:

1. publică website-ul prin HTTPS;
2. deschide adresa în Chrome pe Android;
3. folosește butonul **Instalează pe Android** sau opțiunea din meniul browserului;
4. confirmă instalarea în dialogul afișat.

După prima vizită, resursele PWA disponibile pot permite utilizarea parțială și offline; utilizarea tuturor paginilor depinde de starea caching-ului și de implementarea serviciului PWA.

## Licență

Proiectul este distribuit sub [licența MIT](./LICENSE).


---add